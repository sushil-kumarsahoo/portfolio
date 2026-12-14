import Image from "next/image";
import { PROFILE } from "@/data/portfolio";

type AvatarSize = "sm" | "lg";

interface ProfileAvatarProps {
  /** Override the default DP URL from PROFILE.avatarUrl when needed */
  src?: string;
  /** Accessible alt text (defaults to PROFILE.name) */
  alt?: string;
  /** "sm" renders the compact thumbnail; "lg" renders the hero portrait */
  size?: AvatarSize;
  priority?: boolean;
  className?: string;
}

const SIZE_STYLES: Record<
  AvatarSize,
  { outer: string; inner: string; sizes: string }
> = {
  sm: {
    outer: "h-7 w-7 rounded-lg p-[2px]",
    inner: "rounded-[6px]",
    sizes: "24px",
  },
  lg: {
    outer: "h-20 w-20 rounded-2xl p-[3px] sm:h-24 sm:w-24",
    inner: "rounded-[13px]",
    sizes: "(max-width: 640px) 74px, 90px",
  },
};

/**
 * Reusable double-bordered rounded-square profile picture with hover interactivity.
 * To change your photo project-wide, update `PROFILE.avatarUrl` in `src/data/portfolio.ts`.
 */
export function ProfileAvatar({
  src = PROFILE.avatarUrl,
  alt = PROFILE.name,
  size = "lg",
  priority = false,
  className = "",
}: ProfileAvatarProps) {
  const { outer, inner, sizes } = SIZE_STYLES[size];

  return (
    <div
      className={`profile-avatar-frame group relative shrink-0 cursor-pointer border border-border-strong/75 bg-bg shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-fg/45 hover:bg-surface-subtle hover:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.18)] active:translate-y-0 active:scale-[0.97] dark:hover:shadow-[0_10px_26px_-10px_rgba(0,0,0,0.75)] ${outer} ${className}`}
    >
      <div
        className={`relative h-full w-full overflow-hidden border border-border bg-surface transition-colors duration-300 group-hover:border-fg/25 ${inner}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="profile-avatar-image object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.07]"
        />
      </div>
    </div>
  );
}
