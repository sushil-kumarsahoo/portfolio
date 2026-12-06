"use client";

import { useEffect, useRef, useState } from "react";
import { SPIDER_SPRITES } from "@/data/portfolio";

const STORAGE_KEY = "spider-follower-enabled";

export function toggleSpiderFollower(): boolean {
  let next = true;
  try {
    const current = localStorage.getItem(STORAGE_KEY);
    next = current === "false";
    localStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    // Ignore storage issues
  }
  window.dispatchEvent(
    new CustomEvent("spider-follower-change", { detail: next }),
  );
  return next;
}

type SpiderPose = keyof typeof SPIDER_SPRITES;

// Native facing directions of the 4 pixel-art sprites
const POSE_NATIVELY_FACES_RIGHT: Record<SpiderPose, boolean> = {
  idle: true,
  shoot: false,
  swing: false,
  leap: false,
};

interface SwingMovePlan {
  kind: "direct" | "wall-jump";
  phase: "windup-shoot" | "to-wall" | "clinging" | "shoot-cross" | "swinging";
  wallSide: "left" | "right";
  wallX: number;
  wallY: number;
  phaseUntil: number;
  startX: number;
  startY: number;
  progress: number;
}

const SPIDER_BOX = 38;
const STOP_WAIT_MS = 450;

/**
 * 4-pose animated pixel-art Spider-Man cursor companion:
 * - `idle` while waiting or resting beside your pointer
 * - `shoot` (~160ms thwip windup) after your cursor stops for 450ms
 * - `swing` & `leap` along parabolic web arcs (including wall-to-wall jumps)
 */
export function SpiderFollower() {
  const [mounted, setMounted] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [isTouchOnly, setIsTouchOnly] = useState(false);
  const [pose, setPose] = useState<SpiderPose>("idle");
  const [facingLeft, setFacingLeft] = useState(true);

  const spriteWrapRef = useRef<HTMLDivElement>(null);
  const webLineRef = useRef<SVGLineElement>(null);
  const anchorDotRef = useRef<SVGCircleElement>(null);

  const simRef = useRef({
    posX: 0,
    posY: 108,
    rotateDeg: 0,
    pointerX: 0,
    pointerY: 108,
    goalX: 0,
    goalY: 108,
    lastMoveAt: 0,
    hasMoved: false,
    committedAfterStop: false,
    lastJumpAt: 0,
    plan: null as SwingMovePlan | null,
    facingLeft: true,
    pose: "idle" as SpiderPose,
  });

  useEffect(() => {
    const touchOnly =
      window.matchMedia("(pointer: coarse)").matches &&
      !window.matchMedia("(any-pointer: fine)").matches;

    // Preload all 4 sprite frames so pose swaps are instant
    Object.values(SPIDER_SPRITES).forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const initTimer = setTimeout(() => {
      setIsTouchOnly(touchOnly);
      const startX = Math.max(40, window.innerWidth - 110);
      const startY = 104;
      simRef.current.posX = startX;
      simRef.current.posY = startY;
      simRef.current.goalX = startX;
      simRef.current.goalY = startY;
      simRef.current.pointerX = startX - 36;
      simRef.current.pointerY = startY + 12;

      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === "false") setEnabled(false);
      } catch {
        // Ignore storage errors
      }
      setMounted(true);
    }, 0);

    const onToggle = (e: Event) => {
      const custom = e as CustomEvent<boolean>;
      if (typeof custom.detail === "boolean") {
        setEnabled(custom.detail);
      }
    };

    window.addEventListener("spider-follower-change", onToggle);
    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("spider-follower-change", onToggle);
    };
  }, []);

  useEffect(() => {
    if (!mounted || isTouchOnly || !enabled) return;

    const startSwingSequence = (
      targetX: number,
      targetY: number,
      forceWallJump: boolean,
    ) => {
      const sim = simRef.current;
      const now = performance.now();
      if (sim.plan && now - sim.lastJumpAt < 350) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dist = Math.hypot(targetX - sim.posX, targetY - sim.posY);

      if (dist < 16 && !forceWallJump) return;

      const wallJump = forceWallJump || dist > Math.min(360, vw * 0.42);
      const wallSide: "left" | "right" = sim.posX < vw / 2 ? "left" : "right";
      const wallX = wallSide === "left" ? 10 : vw - SPIDER_BOX - 10;
      const wallY = Math.max(
        72,
        Math.min(vh - SPIDER_BOX - 24, (sim.posY + targetY) / 2),
      );

      sim.lastJumpAt = now;
      sim.facingLeft = (wallJump ? wallX : targetX) < sim.posX;

      sim.plan = {
        kind: wallJump ? "wall-jump" : "direct",
        phase: "windup-shoot",
        wallSide,
        wallX,
        wallY,
        phaseUntil: now + 150,
        startX: sim.posX,
        startY: sim.posY,
        progress: 0,
      };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const sim = simRef.current;
      const movedEnough =
        !sim.hasMoved ||
        Math.hypot(e.clientX - sim.pointerX, e.clientY - sim.pointerY) > 4;

      sim.pointerX = e.clientX;
      sim.pointerY = e.clientY;
      sim.hasMoved = true;

      if (movedEnough) {
        sim.lastMoveAt = performance.now();
        sim.committedAfterStop = false;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const sim = simRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const preferLeft = e.clientX > vw * 0.72;
      const offsetX = preferLeft ? -(SPIDER_BOX + 14) : 22;
      const offsetY = e.clientY < 105 ? 18 : -16;

      sim.goalX = Math.max(
        14,
        Math.min(vw - SPIDER_BOX - 14, e.clientX + offsetX),
      );
      sim.goalY = Math.max(
        64,
        Math.min(vh - SPIDER_BOX - 16, e.clientY + offsetY),
      );
      sim.committedAfterStop = true;

      const nearEdge = e.clientX < 180 || e.clientX > vw - 180;
      const dist = Math.hypot(e.clientX - sim.posX, e.clientY - sim.posY);
      if (nearEdge || dist > 180) {
        startSwingSequence(sim.goalX, sim.goalY, true);
      } else {
        startSwingSequence(sim.goalX, sim.goalY, false);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const sim = simRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const cursorStopped =
        sim.hasMoved && now - sim.lastMoveAt >= STOP_WAIT_MS;

      if (cursorStopped && !sim.committedAfterStop) {
        const preferLeft = sim.pointerX > vw * 0.72;
        const offsetX = preferLeft ? -(SPIDER_BOX + 14) : 22;
        const offsetY = sim.pointerY < 105 ? 18 : -16;

        sim.goalX = Math.max(
          14,
          Math.min(vw - SPIDER_BOX - 14, sim.pointerX + offsetX),
        );
        sim.goalY = Math.max(
          64,
          Math.min(vh - SPIDER_BOX - 16, sim.pointerY + offsetY),
        );
        sim.committedAfterStop = true;

        startSwingSequence(sim.goalX, sim.goalY, false);
      }

      let nextPose: SpiderPose = "idle";
      let targetRotate = 0;
      let showWeb = false;
      let anchorX = sim.posX + SPIDER_BOX / 2;
      let anchorY = 0;

      if (sim.plan) {
        const plan = sim.plan;

        if (plan.phase === "windup-shoot") {
          nextPose = "shoot";
          showWeb = true;
          if (plan.kind === "wall-jump") {
            anchorX = plan.wallSide === "left" ? 0 : vw;
            anchorY = Math.max(12, plan.wallY - 24);
          } else {
            anchorX = sim.goalX + SPIDER_BOX / 2;
            anchorY = sim.goalY + SPIDER_BOX * 0.42;
          }
          targetRotate = sim.facingLeft ? -6 : 6;

          if (now >= plan.phaseUntil) {
            plan.startX = sim.posX;
            plan.startY = sim.posY;
            plan.progress = 0;
            plan.phase = plan.kind === "wall-jump" ? "to-wall" : "swinging";
          }
        } else if (plan.phase === "to-wall") {
          nextPose = "swing";
          showWeb = true;
          const dx = plan.wallX - sim.posX;
          const dy = plan.wallY - sim.posY;
          const dist = Math.hypot(dx, dy);

          if (dist < 12) {
            sim.posX = plan.wallX;
            sim.posY = plan.wallY;
            plan.phase = "clinging";
            plan.phaseUntil = now + 220;
          } else {
            const speed = Math.min(760, Math.max(240, dist * 4.2));
            sim.posX += (dx / dist) * speed * dt;
            sim.posY += (dy / dist) * speed * dt;
            sim.facingLeft = dx < 0;
            targetRotate = sim.facingLeft ? -14 : 14;
          }

          anchorX = plan.wallSide === "left" ? 0 : vw;
          anchorY = Math.max(12, plan.wallY - 24);
        } else if (plan.phase === "clinging") {
          nextPose = "idle";
          showWeb = false;
          sim.posX = plan.wallX;
          sim.posY = plan.wallY;
          sim.facingLeft = plan.wallSide === "right";
          targetRotate = plan.wallSide === "left" ? 86 : -86;

          if (now >= plan.phaseUntil) {
            plan.phase = "shoot-cross";
            plan.phaseUntil = now + 120;
          }
        } else if (plan.phase === "shoot-cross") {
          nextPose = "shoot";
          showWeb = true;
          sim.facingLeft = sim.goalX < sim.posX;
          targetRotate = plan.wallSide === "left" ? 28 : -28;
          anchorX = sim.goalX + SPIDER_BOX / 2;
          anchorY = sim.goalY + SPIDER_BOX * 0.42;

          if (now >= plan.phaseUntil) {
            plan.phase = "swinging";
            plan.startX = sim.posX;
            plan.startY = sim.posY;
            plan.progress = 0;
          }
        } else if (plan.phase === "swinging") {
          const totalDist = Math.hypot(
            sim.goalX - plan.startX,
            sim.goalY - plan.startY,
          );
          const durationScale = Math.max(
            0.75,
            Math.min(1.6, 260 / Math.max(totalDist, 90)),
          );
          plan.progress = Math.min(
            1,
            plan.progress + dt * durationScale * 1.15,
          );

          // Cubic ease-out so Spider-Man slows down gently as he reaches pointer
          const eased = 1 - Math.pow(1 - plan.progress, 3);
          const swingDip =
            plan.kind === "wall-jump"
              ? -Math.sin(plan.progress * Math.PI) * 85
              : Math.sin(plan.progress * Math.PI) *
                Math.min(34, totalDist * 0.16);

          sim.posX = plan.startX + (sim.goalX - plan.startX) * eased;
          sim.posY = Math.max(
            18,
            plan.startY + (sim.goalY - plan.startY) * eased + swingDip,
          );

          sim.facingLeft = sim.goalX < plan.startX;

          // Pose transitions smoothly: leap off -> swing mid-arc -> leap to land
          if (plan.progress < 0.28 || plan.progress > 0.72) {
            nextPose = "leap";
          } else {
            nextPose = "swing";
          }

          showWeb = plan.progress < 0.96;
          targetRotate = (1 - plan.progress) * (sim.facingLeft ? -16 : 16);
          anchorX = sim.goalX + SPIDER_BOX / 2;
          anchorY = sim.goalY + SPIDER_BOX * 0.42;

          if (plan.progress >= 1) {
            sim.plan = null;
          }
        }
      } else {
        // Resting or waiting calmly while cursor moves -> face pointer
        nextPose = "idle";
        if (sim.hasMoved) {
          sim.facingLeft = sim.pointerX < sim.posX + SPIDER_BOX / 2;
        }
        targetRotate = Math.sin(now * 0.0026) * 2.5;
      }

      sim.rotateDeg +=
        (targetRotate - sim.rotateDeg) * (1 - Math.exp(-12 * dt));

      const idleBobY = !sim.plan ? Math.sin(now * 0.004) * 2 : 0;

      if (spriteWrapRef.current) {
        spriteWrapRef.current.style.transform = `translate3d(${sim.posX}px, ${
          sim.posY + idleBobY
        }px, 0) rotate(${sim.rotateDeg}deg)`;
      }

      const centerX = sim.posX + SPIDER_BOX / 2;
      const centerY = sim.posY + idleBobY + SPIDER_BOX * 0.42;

      if (webLineRef.current) {
        if (showWeb) {
          webLineRef.current.setAttribute("x1", String(centerX));
          webLineRef.current.setAttribute("y1", String(centerY));
          webLineRef.current.setAttribute("x2", String(anchorX));
          webLineRef.current.setAttribute("y2", String(anchorY));
          webLineRef.current.style.opacity = "0.55";
        } else {
          webLineRef.current.style.opacity = "0";
        }
      }

      if (anchorDotRef.current) {
        anchorDotRef.current.setAttribute("cx", String(anchorX));
        anchorDotRef.current.setAttribute("cy", String(anchorY));
        anchorDotRef.current.style.opacity = showWeb ? "0.6" : "0";
      }

      if (sim.pose !== nextPose) {
        sim.pose = nextPose;
        setPose(nextPose);
      }
      setFacingLeft((prev) =>
        prev === sim.facingLeft ? prev : sim.facingLeft,
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mounted, isTouchOnly, enabled]);

  if (!mounted || isTouchOnly || !enabled) {
    return null;
  }

  const shouldFlip = POSE_NATIVELY_FACES_RIGHT[pose] ? facingLeft : !facingLeft;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
    >
      <svg className="absolute inset-0 h-full w-full">
        <line
          ref={webLineRef}
          stroke="currentColor"
          className="text-fg-faint"
          strokeWidth="1.1"
          strokeDasharray="4 3"
          style={{ opacity: 0 }}
        />
        <circle
          ref={anchorDotRef}
          r="1.8"
          fill="currentColor"
          className="text-fg-faint"
          style={{ opacity: 0 }}
        />
      </svg>

      <div
        ref={spriteWrapRef}
        style={{ width: SPIDER_BOX, height: SPIDER_BOX }}
        className="absolute top-0 left-0 origin-center will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SPIDER_SPRITES[pose]}
          alt=""
          draggable={false}
          style={{
            imageRendering: "pixelated",
            transform: shouldFlip ? "scaleX(-1)" : "scaleX(1)",
          }}
          className="h-full w-full object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.22)]"
        />
      </div>
    </div>
  );
}
