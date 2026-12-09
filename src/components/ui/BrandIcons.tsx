import type { SVGProps } from "react";
import Github from "@thesvg/react/github";
import Linkedin from "@thesvg/react/linkedin";

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return <Github variant="mono" aria-hidden="true" {...props} />;
}

export function LinkedInIcon({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <Linkedin
      aria-hidden="true"
      className={`[&_path]:fill-current ${className}`}
      {...props}
    />
  );
}
