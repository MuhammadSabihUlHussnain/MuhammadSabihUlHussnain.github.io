import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { Tag } from "./shared";

const STATS = [
  { v: "5", l: "participants" },
  { v: "15", l: "sessions" },
  { v: "6,880", l: "readings" },
  { v: "<500 ms", l: "latency" },
];

const AUTHORS = [
  { n: "Zain Chaudhary", a: "1" },
  { n: "Zohaib Chaudhary", a: "1" },
  { n: "Muhammad Sabih", a: "1", me: true },
  { n: "Prabin Bajgai", a: "1" },
  { n: "Ahmed Sherif", a: "1" },
  { n: "Teresa Patton", a: "2" },
];

export function Header() {
  return (
    <header className="flex flex-col gap-5">
      <Link
        href="/#research"
        className="inline-flex w-fit items-center gap-1.5 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <ArrowLeftIcon className="size-4" aria-hidden />
        Back to research
      </Link>

      <div className="flex flex-wrap gap-2">
        <Tag className="border-brand/40 bg-brand/10 text-brand">IEEE MWSCAS 2026, accepted</Tag>
        <Tag className="border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300">
          Prototype, not a medical device
        </Tag>
      </div>

      <h1 className="text-[1.75rem] font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
        Heal Sole: A Smart Insole Platform for Physiological Monitoring and Active Ankle
        Rehabilitation
      </h1>

      <div className="flex flex-col gap-2 text-sm">
        <p className="leading-relaxed">
          {AUTHORS.map((a, i) => (
            <span key={a.n}>
              <span
                className={
                  a.me
                    ? "rounded-md bg-brand/10 px-1.5 py-0.5 font-semibold text-brand ring-1 ring-brand/30"
                    : "text-foreground"
                }
              >
                {a.n}
              </span>
              <sup className="ml-0.5 text-muted-foreground">{a.a}</sup>
              {i < AUTHORS.length - 1 ? <span className="text-muted-foreground">, </span> : null}
            </span>
          ))}
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground">
          <sup>1</sup> School of Computing Sciences and Computer Engineering, University of
          Southern Mississippi, MS, USA
          <br />
          <sup>2</sup> Rehab Services Department, Baptist Health Systems, Montgomery, Alabama, USA
        </p>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Heal Sole&trade; was invented by Teresa Patton, DPT, who is its sole owner. This page explains the paper. It
        does not describe a product I own.
      </p>

      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.l} className="flex flex-col-reverse rounded-xl border bg-card px-3 py-3">
            <dt className="text-xs text-muted-foreground">{s.l}</dt>
            <dd className="font-mono text-xl font-semibold tracking-tight sm:text-2xl">{s.v}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
