import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { DATA } from "./data";
import { fmtMs } from "./fmt";
import { Tag } from "./shared";

const STATS = [
  { v: "117 B", l: "compact ticket" },
  { v: fmtMs(DATA.pi.auth.ev_pad_mutual_auth), l: "EV-pad auth, Pi median, preliminary" },
  { v: "15", l: "lemmas verified in a model" },
  { v: "51", l: "tests pass on the Pi" },
];

export function Header() {
  return (
    <header className="flex flex-col gap-5">
      <Link
        href="/#research"
        className="inline-flex min-h-11 w-fit items-center gap-1.5 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <ArrowLeftIcon className="size-4" aria-hidden />
        Back to research
      </Link>

      <div className="flex flex-wrap gap-2">
        <Tag className="border-brand/40 bg-brand/10 text-brand">Manuscript in preparation</Tag>
        <Tag className="border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300">
          Preliminary results
        </Tag>
        <Tag className="border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300">
          Not peer reviewed
        </Tag>
      </div>

      <h1 className="text-[1.75rem] font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
        DWC-FastAuth: Ticket-Based Indexed Mutual Authentication for Dynamic Wireless EV Charging
      </h1>

      <div className="flex flex-col gap-2 text-sm leading-relaxed">
        <p>
          <span className="font-medium">Authors:</span>{" "}
          <span className="text-muted-foreground">
            not final. No draft with this title prints an author list yet. See the credits at the end of this page.
          </span>
        </p>
        <p className="text-muted-foreground">
          Research group: Security and Privacy of Emerging Network (SPEN) lab, University of Southern Mississippi.
        </p>
        <p className="text-muted-foreground">
          This is the working title. This page explains the scheme and my measurements from the research package. It
          does not describe a published paper. No venue is claimed.
        </p>
      </div>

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
