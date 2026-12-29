"use client";

import { allows, choice, subscribe } from "@/lib/consent";
import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { trackRedditPageVisit } from "@/lib/reddit-pixel";

export default function RedditPixel() {
  const pathname = usePathname();

  const enabled = allows("reddit", useSyncExternalStore(subscribe, choice, () => null));
  useEffect(() => {
    if (!enabled) return;
    if (pathname) trackRedditPageVisit(pathname);
  }, [pathname, enabled]);

  return null;
}
