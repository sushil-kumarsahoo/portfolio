import type { SVGProps } from "react";
import Github from "@thesvg/react/github";

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return <Github variant="mono" aria-hidden="true" {...props} />;
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.1 18.88H5.16V9.43H8.1v9.45ZM6.63 8.14a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42ZM18.88 18.88h-2.94v-4.6c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.76 1.2-1.76 2.43v4.68H9.71V9.43h2.82v1.29h.04c.39-.74 1.35-1.53 2.79-1.53 2.98 0 3.52 1.96 3.52 4.51v5.18Z" />
    </svg>
  );
}
