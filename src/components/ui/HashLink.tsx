"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { handleHashClick } from "@/lib/scrollToHash";
import { resolveHomeHash } from "@/lib/homeHash";

/**
 * A plain internal "#anchor" link (nav items, footer links) that
 * always scrolls on click, see scrollToHash.ts for why this is
 * needed over a bare <a href="#...">.
 */
export default function HashLink({
  href,
  onClick,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const target = resolveHomeHash(href, usePathname());

  function onAnchorClick(e: MouseEvent<HTMLAnchorElement>) {
    if (target.startsWith("#")) handleHashClick(e, target);
    onClick?.(e);
  }

  return <a href={target} onClick={onAnchorClick} {...rest} />;
}
