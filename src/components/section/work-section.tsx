"use client";

import { Disclosure } from "@/components/section/disclosure";
import { LinkRow, Tags } from "@/components/section/links";
import { DATA } from "@/data/resume";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowRightIcon } from "lucide-react";
import { useRef } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

type Work = {
  id?: string;
  company: string;
  org?: string;
  title: string;
  dates: string;
  summary: string;
  see?: { before: string; label: string; href: string };
  more?: readonly string[];
  tags?: readonly string[];
  links?: readonly { label: string; href: string }[];
};

export default function WorkSection() {
  const work = DATA.work as readonly Work[];
  const reduce = useReducedMotionSafe();
  const ol = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ol,
    offset: ["start 75%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });
  return (
    <ol ref={ol} className="relative flex flex-col gap-8 pl-6">
      {/* Track, and the line that fills as you scroll. */}
      <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-border" />
      <motion.span
        aria-hidden
        style={{ scaleY: reduce ? 1 : fill }}
        className="absolute bottom-0 left-0 top-0 w-0.5 origin-top bg-brand"
      />
      {work.map((w) => (
        <motion.li
          key={w.company + w.title}
          id={w.id}
          initial={reduce ? false : { opacity: 0, x: 14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -60px 0px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative scroll-mt-6"
        >
          <span
            aria-hidden
            className="absolute -left-[29px] top-1.5 size-3 rounded-full border-2 border-brand bg-background"
          />
          <p className="font-mono text-xs text-muted-foreground">{w.dates}</p>
          <h3 className="mt-0.5 font-semibold leading-snug">{w.title}</h3>
          <p className="text-sm text-foreground/80">
            {w.company}
            {w.org ? <span className="text-muted-foreground"> · {w.org}</span> : null}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.summary}</p>
          {w.see ? (
            <a
              href={w.see.href}
              className="group/see -ml-2 mt-1 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm leading-relaxed text-muted-foreground transition-colors hover:bg-brand/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand"
            >
              <span>
                {w.see.before}{" "}
                <span className="font-medium text-brand underline underline-offset-4 group-hover/see:no-underline">
                  {w.see.label}
                </span>
                .
              </span>
              <ArrowRightIcon className="size-4 shrink-0 text-brand" aria-hidden />
            </a>
          ) : null}
          {w.tags ? (
            <div className="mt-3">
              <Tags items={w.tags} />
            </div>
          ) : null}
          {w.more?.length ? (
            <Disclosure label={w.title} className="mt-1">
              {w.more.length > 1 ? (
                <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-brand/60">
                  {w.more.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              ) : (
                <p>{w.more[0]}</p>
              )}
            </Disclosure>
          ) : null}
          {w.links ? <LinkRow links={w.links} className="mt-2" /> : null}
        </motion.li>
      ))}
    </ol>
  );
}
