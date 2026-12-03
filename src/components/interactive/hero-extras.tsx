"use client";

import { AnimatePresence, animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

/** "I build" + a rotating phrase. Fixed height, so nothing below it moves. */
export function BuildsLine({ items }: { items: readonly string[] }) {
  const reduce = useReducedMotionSafe();
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);

  useEffect(() => {
    if (reduce || !seen) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 2600);
    return () => clearInterval(t);
  }, [reduce, seen, items.length]);

  const full = `I build ${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}.`;
  return (
    <div ref={ref} className="text-base min-[360px]:text-lg sm:text-xl">
      <p className="sr-only">{full}</p>
      {reduce ? (
        <p aria-hidden className="text-balance text-muted-foreground">
          {full}
        </p>
      ) : (
        <div aria-hidden className="flex h-8 items-start gap-2 overflow-hidden leading-8 sm:h-9 sm:leading-9">
          <span className="shrink-0 text-muted-foreground">I build</span>
          <div className="relative h-full min-w-0 flex-1">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={items[i]}
                initial={{ y: "70%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-70%", opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute inset-x-0 top-0 truncate font-semibold text-brand"
              >
                {items[i]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotionSafe();
  useEffect(() => {
    const el = ref.current;
    if (!el || !seen || reduce) return;
    el.textContent = "0";
    const c = animate(0, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => {
        el.textContent = Math.round(v).toLocaleString("en-US");
      },
    });
    return () => c.stop();
  }, [seen, reduce, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {to.toLocaleString("en-US")}
    </span>
  );
}

export function HeroStats({ stats }: { stats: readonly { value: number; label: string }[] }) {
  return (
    <dl className="grid grid-cols-3 gap-2 sm:gap-3">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col rounded-xl border bg-card px-3 py-2.5">
          <dt className="order-2 text-xs leading-tight text-muted-foreground">{s.label}</dt>
          <dd className="text-2xl font-semibold tracking-tight">
            <CountUp to={s.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Brighter, bigger dots that follow the pointer or finger. One CSS mask,
 * updated once per animation frame. Off for reduced motion and off screen.
 */
export function HeroDots({ children }: { children?: ReactNode }) {
  const reduce = useReducedMotionSafe();
  const host = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = host.current?.parentElement;
    const g = glow.current;
    if (!section || !g || reduce) return;
    let visible = true;
    let raf = 0;
    let px = 0;
    let py = 0;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible) g.style.opacity = "0";
    });
    io.observe(section);
    const paint = () => {
      raf = 0;
      g.style.setProperty("--mx", `${px}px`);
      g.style.setProperty("--my", `${py}px`);
      g.style.opacity = "1";
    };
    const move = (e: PointerEvent) => {
      if (!visible) return;
      const r = g.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const leave = () => {
      g.style.opacity = "0";
    };
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerdown", move, { passive: true });
    section.addEventListener("pointerleave", leave);
    section.addEventListener("pointerup", leave);
    section.addEventListener("pointercancel", leave);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerdown", move);
      section.removeEventListener("pointerleave", leave);
      section.removeEventListener("pointerup", leave);
      section.removeEventListener("pointercancel", leave);
    };
  }, [reduce]);

  return (
    <div ref={host} aria-hidden className="pointer-events-none absolute -top-24 bottom-[-2rem] left-1/2 -z-10 w-screen -translate-x-1/2">
      <div className="hero-dots absolute inset-0" />
      {!reduce ? <div ref={glow} className="hero-dots-glow absolute inset-0 opacity-0" /> : null}
      {children}
    </div>
  );
}
