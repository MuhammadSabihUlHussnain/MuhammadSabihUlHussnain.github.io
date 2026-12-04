"use client";

export { Card, Section, Tag, chip, chipOff, chipOn, btn, useInView } from "@/components/healsole/shared";

export { fmtMs, fmtB } from "./fmt";

/** 44 px tap target button (the Heal Sole btn is 40 px). */
export const btn44 =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border bg-card px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50";

/** 44 px selectable chip. */
export const chip44 =
  "min-h-11 rounded-lg border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export const amberBox = "rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm";
