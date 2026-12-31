"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

// Lazy-loaded story image that disappears if it can't be loaded. Decorative:
// the headline or link around it carries the meaning.
export function StoryImage({ src, className }: { src: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    // Images come from any news site, and next/image needs every host listed up front
    // eslint-disable-next-line @next/next/no-img-element
    <img
      // Catches images that failed before React attached onError
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setFailed(true);
      }}
      // Must come before src, or some browsers start loading right away
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      src={src}
      alt=""
      onError={() => setFailed(true)}
      className={cn("rounded-md bg-slate-500 object-cover", className)}
    />
  );
}
