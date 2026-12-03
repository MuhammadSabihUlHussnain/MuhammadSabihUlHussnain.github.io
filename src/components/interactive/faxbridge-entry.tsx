"use client";

import { ArrowLeftIcon, CheckIcon, CheckCircle2Icon, CircleIcon, Loader2Icon, RotateCcwIcon, SkipForwardIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type EntryField = { key: string; label: string; value: string; from?: string; pre?: boolean };
export type EntryStep = {
  kind: string;
  screen: string;
  fields: EntryField[];
  plan: string;
  doing: string;
  done: string;
};
export type EntryPlan = { button: string; steps: EntryStep[] };

type Prog = { step: number; field: number; chars: number; phase: "typing" | "check" | "stepdone" | "done" };

const START: Prog = { step: 0, field: 0, chars: 0, phase: "typing" };

function prefersReduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * The Entering view. After approval, the entry agent works through each step
 * in a simulated pharmacy screen: it types a field, then reads it back.
 * A step is done only when all of its fields read back.
 */
export function FaxbridgeEntry({
  patient,
  plan,
  onBack,
}: {
  patient: string | null;
  plan: EntryPlan;
  onBack: () => void;
}) {
  const steps = plan.steps;
  const last = steps.length - 1;
  const [prog, setProg] = useState<Prog>(() => (prefersReduced() ? { step: steps.length, field: 0, chars: 0, phase: "done" } : START));
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  useEffect(() => {
    if (prog.phase === "done") return;
    const st = steps[prog.step];
    const f = st.fields[prog.field];
    let delay = 30;
    let next: Prog;
    if (prog.phase === "typing") {
      if (f.pre || prog.chars >= f.value.length) {
        delay = f.pre ? 250 : 120;
        next = { ...prog, phase: "check", chars: f.value.length };
      } else {
        const perTick = Math.max(1, Math.ceil(f.value.length / 22));
        next = { ...prog, chars: Math.min(f.value.length, prog.chars + perTick) };
        delay = prog.chars === 0 && f.from ? 350 : 30;
      }
    } else if (prog.phase === "check") {
      delay = 260;
      next =
        prog.field < st.fields.length - 1
          ? { step: prog.step, field: prog.field + 1, chars: 0, phase: "typing" }
          : { ...prog, phase: "stepdone" };
    } else {
      delay = 500;
      next = prog.step < last ? { step: prog.step + 1, field: 0, chars: 0, phase: "typing" } : { step: steps.length, field: 0, chars: 0, phase: "done" };
    }
    const t = window.setTimeout(() => setProg(next), delay);
    return () => window.clearTimeout(t);
  }, [prog, steps, last]);

  const finished = prog.phase === "done";
  const shownIdx = Math.min(prog.step, last);
  const shown = steps[shownIdx];
  const totalFields = steps.reduce((n, s) => n + s.fields.length, 0);

  const stepState = (i: number): "done" | "now" | "waiting" =>
    finished || i < prog.step || (i === prog.step && prog.phase === "stepdone") ? "done" : i === prog.step ? "now" : "waiting";

  const fieldChecked = (i: number, j: number) =>
    finished || i < prog.step || (i === prog.step && (j < prog.field || prog.phase === "stepdone"));

  const announce = finished
    ? "Entered. Every field read back matches."
    : stepState(shownIdx) === "done"
      ? `${shown.done}. ${shown.fields.length} of ${shown.fields.length} fields match.`
      : `Step ${shownIdx + 1} of ${steps.length}: ${shown.doing}.`;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 ref={heading} tabIndex={-1} className="text-lg font-semibold outline-none">
          Entering{patient ? `: ${patient}` : ""}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          The pharmacist approved this fax. The entry agent now types it in, one field at a time, and reads every field back.
        </p>
      </div>

      <p role="status" className="sr-only" aria-live="polite">
        {announce}
      </p>

      {finished ? (
        <div className="rounded-xl border border-emerald-600/50 bg-emerald-600/10 p-4 text-emerald-900 dark:border-emerald-400/50 dark:bg-emerald-400/15 dark:text-emerald-100">
          <p className="flex items-center gap-2 text-lg font-semibold">
            <CheckCircle2Icon className="size-5 shrink-0" aria-hidden />
            Entered. Every field read back matches.
          </p>
          <p className="mt-1 text-sm">
            {totalFields} of {totalFields} fields matched across {steps.length} steps. FaxBridge says entered only when every read-back
            matches.
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-start">
        <section aria-labelledby="fx-steps" className="rounded-xl border bg-card p-4 max-md:order-2">
          <h4 id="fx-steps" className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Steps
          </h4>
          <ol className="mt-2 flex flex-col gap-3">
            {steps.map((s, i) => {
              const state = stepState(i);
              return (
                <li key={s.kind + i} className="flex gap-2.5" aria-current={state === "now" ? "step" : undefined}>
                  <span className="mt-0.5 shrink-0">
                    {state === "done" ? (
                      <CheckCircle2Icon className="size-5 text-emerald-700 dark:text-emerald-300" aria-hidden />
                    ) : state === "now" ? (
                      <Loader2Icon className="size-5 text-brand motion-safe:animate-spin" aria-hidden />
                    ) : (
                      <CircleIcon className="size-5 text-muted-foreground" aria-hidden />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className={cn("block text-sm font-medium break-words", state === "waiting" && "text-muted-foreground")}>
                      {state === "done" ? s.done : state === "now" ? s.doing : s.plan}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {state === "done"
                        ? `${s.fields.length} of ${s.fields.length} fields match`
                        : state === "now"
                          ? `Typing, then reading back ${s.fields.length} fields`
                          : "Waiting"}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="mt-3 border-t pt-3 text-xs text-muted-foreground">
            A step starts only after the one before it read back.
          </p>
        </section>

        <section aria-labelledby="fx-screen" className="min-w-0 overflow-hidden rounded-xl border bg-card max-md:order-1">
          <div className="border-b bg-muted px-4 py-2">
            <p className="text-sm font-semibold">Simulated pharmacy system. Fictional patients.</p>
          </div>
          <div className="p-4">
            <p className="text-xs text-muted-foreground" aria-hidden>
              {finished ? `All ${steps.length} steps done` : `Step ${shownIdx + 1} of ${steps.length}: ${stepState(shownIdx) === "done" ? shown.done : shown.doing}`}
            </p>
            <h4 id="fx-screen" className="mt-1 text-base font-semibold">
              {shown.screen}
            </h4>
            <dl className="mt-3 flex flex-col gap-3">
              {shown.fields.map((f, j) => {
                const checked = fieldChecked(shownIdx, j);
                const active = !finished && shownIdx === prog.step && j === prog.field && prog.phase !== "stepdone";
                const typed = checked || (active && prog.phase === "check") ? f.value : active ? f.value.slice(0, prog.chars) : "";
                const text = f.pre ? f.value : typed || (!finished && f.from && !checked ? f.from : "");
                const reading = active && prog.phase === "check";
                return (
                  <div key={f.key}>
                    <dt className="text-xs text-muted-foreground">{f.label}</dt>
                    <dd
                      className={cn(
                        "mt-1 flex min-h-10 items-start justify-between gap-2 rounded-lg border bg-background px-3 py-2 font-mono text-sm",
                        active && "border-brand ring-2 ring-brand/40",
                        checked && "border-emerald-600/50",
                      )}
                    >
                      <span className="min-w-0 break-words">
                        {text}
                        {active && prog.phase === "typing" && !f.pre ? (
                          <span aria-hidden className="ml-px inline-block w-px bg-foreground align-middle motion-safe:animate-pulse">
                            &nbsp;
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-0.5 flex shrink-0 items-center gap-1 text-xs font-sans">
                        {checked ? (
                          <>
                            <CheckIcon className="size-4 text-emerald-700 dark:text-emerald-300" aria-hidden />
                            <span className="text-emerald-800 dark:text-emerald-200">Read back</span>
                          </>
                        ) : reading ? (
                          <span className="text-muted-foreground">Reading back</span>
                        ) : null}
                      </span>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>
      </div>


      <div className="flex flex-wrap gap-2">
        {finished ? (
          <button
            type="button"
            onClick={() => setProg(prefersReduced() ? { step: steps.length, field: 0, chars: 0, phase: "done" } : START)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-brand bg-brand px-4 text-sm font-medium text-brand-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <RotateCcwIcon className="size-4" aria-hidden />
            Watch it again
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setProg({ step: steps.length, field: 0, chars: 0, phase: "done" })}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border bg-card px-4 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <SkipForwardIcon className="size-4" aria-hidden />
            Skip to the end
          </button>
        )}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border bg-card px-4 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <ArrowLeftIcon className="size-4" aria-hidden />
          Back to the fax
        </button>
      </div>
    </div>
  );
}
