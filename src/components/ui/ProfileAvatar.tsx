import Image from "next/image";
import { PROFILE } from "@/data/portfolio";

type AvatarSize = "sm" | "lg";

interface ProfileAvatarProps {
  /** Override the default DP URL from PROFILE.avatarUrl when needed */
  src?: string;
  /** Accessible alt text (defaults to PROFILE.name) */
  alt?: string;
  /** "sm" renders the compact navbar thumbnail; "lg" renders the hero portrait */
  size?: AvatarSize;
  priority?: boolean;
  className?: string;
}

const SIZE_STYLES: Record<AvatarSize, { frame: string; sizes: string }> = {
  sm: {
    frame: "h-7 w-7 rounded-lg",
    sizes: "28px",
  },
  lg: {
    frame: "h-24 w-24 rounded-2xl sm:h-28 sm:w-28",
    sizes: "(max-width: 640px) 96px, 112px",
  },
};

/**
 * Reusable rounded-square profile picture (DP).
 * To change your photo project-wide, update `PROFILE.avatarUrl` in `src/data/portfolio.ts`.
 */
export function ProfileAvatar({
  src = PROFILE.avatarUrl,
  alt = PROFILE.name,
  size = "lg",
  priority = false,
  className = "",
}: ProfileAvatarProps) {
  const { frame, sizes } = SIZE_STYLES[size];

  return (
    <div
      className={`profile-avatar-frame relative shrink-0 overflow-hidden border border-border bg-surface shadow-xs ${frame} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="profile-avatar-image scale-[1.15] object-cover object-[50%_13%]"
      />
    </div>
  );
}
