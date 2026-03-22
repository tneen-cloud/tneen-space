import type { ReactNode } from "react";
import { parseSafeExternalUrl } from "@/lib/security/external-url";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

/**
 * External link hardened for production: https only, noopener noreferrer,
 * invalid / dangerous hrefs are not rendered as navigable links.
 */
export default function SafeExternalLink({ href, children, className, ...rest }: Props) {
  const safe = parseSafeExternalUrl(href);
  if (!safe) {
    return (
      <span className={className} {...rest}>
        {children}
      </span>
    );
  }
  return (
    <a
      href={safe}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}
