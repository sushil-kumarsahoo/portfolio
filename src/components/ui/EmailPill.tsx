"use client";

import { useSyncExternalStore } from "react";
import { Mail } from "lucide-react";
import { getGmailComposeUrl, isMobileDevice } from "@/data/portfolio";
import { ExternalLinkPill } from "@/components/ui/ExternalLinkPill";

const emptySubscribe = () => () => {};

/**
 * Opens the native email app (`mailto:`) on phones/tablets and Gmail web on desktop.
 */
export function EmailPill({ email }: { email: string }) {
  const isMobile = useSyncExternalStore(
    emptySubscribe,
    isMobileDevice,
    () => false
  );

  return (
    <ExternalLinkPill
      href={isMobile ? `mailto:${email}` : getGmailComposeUrl(email)}
      label="Email"
      ariaLabel={`Email ${email}`}
      size="sm"
      icon={<Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />}
    />
  );
}
