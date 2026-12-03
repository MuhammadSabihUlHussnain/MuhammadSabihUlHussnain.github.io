"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

/** Round headshot. The initials sit underneath and show only if the photo fails. */
export function HeroAvatar({
  name,
  initials,
  className,
}: {
  name: string;
  initials: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  // Catches an error that fired before React attached onError (static HTML).
  const check = (img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  };

  return (
    <span
      className={cn(
        "relative flex size-24 shrink-0 overflow-hidden rounded-full border border-border bg-brand text-brand-foreground shadow-lg ring-4 ring-brand/20 sm:size-28",
        className
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center text-3xl font-semibold tracking-tight"
      >
        {initials}
      </span>
      {failed ? null : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={check}
          src="/headshot.jpg"
          alt={name}
          width={320}
          height={320}
          decoding="async"
          onError={() => setFailed(true)}
          className="relative size-full object-cover"
        />
      )}
    </span>
  );
}
