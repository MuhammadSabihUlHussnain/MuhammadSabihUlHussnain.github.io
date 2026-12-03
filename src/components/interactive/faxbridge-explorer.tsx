"use client";

import { CheckCircle2Icon, CircleAlertIcon, HandIcon, OctagonXIcon, PlayIcon, SearchCheckIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { FaxbridgeEntry, type EntryPlan } from "@/components/interactive/faxbridge-entry";
import { cn } from "@/lib/utils";

type Field = { key: string; label: string; value: string; box: [number, number, number, number] };
type Fax = {
  id: string;
  adv: string | null;
  type: string;
  conf: string;
  reason: string;
  state: "stop" | "check" | "ready" | null;
  stateWhy: string[];
  fields: Field[];
  patient: string | null;
  drug: string | null;
  img: string;
};
type EntryData = { faxes: Record<string, EntryPlan> };
type Data = { eval: { right: number; total: number; confidentlyWrong: number }; faxes: Fax[] };

const IMG_W = 850;
const IMG_H = 1100;

const OUTCOME = {
  stop: {
    label: "Stop",
    Icon: OctagonXIcon,
    cls: "border-red-600/50 bg-red-600/10 text-red-800 dark:border-red-400/50 dark:bg-red-400/15 dark:text-red-200",
  },
  check: {
    label: "Check",
    Icon: CircleAlertIcon,
    cls: "border-amber-600/50 bg-amber-500/15 text-amber-900 dark:border-amber-400/50 dark:bg-amber-400/15 dark:text-amber-100",
  },
  ready: {
    label: "Ready",
    Icon: CheckCircle2Icon,
    cls: "border-emerald-600/50 bg-emerald-600/10 text-emerald-900 dark:border-emerald-400/50 dark:bg-emerald-400/15 dark:text-emerald-100",
  },
  flag: {
    label: "Flagged",
    Icon: SearchCheckIcon,
    cls: "border-amber-600/50 bg-amber-500/15 text-amber-900 dark:border-amber-400/50 dark:bg-amber-400/15 dark:text-amber-100",
  },
  review: {
    label: "For review",
    Icon: SearchCheckIcon,
    cls: "bg-muted text-foreground",
  },
} as const;

function outcomeOf(f: Fax) {
  if (f.state) return OUTCOME[f.state];
  return f.adv ? OUTCOME.flag : OUTCOME.review;
}

/** A zoomed crop of the fax around one field. */
function Crop({ src, box }: { src: string; box: Field["box"] }) {
  const pad = 0.012;
  const x0 = Math.max(0, box[0] - pad);
  const y0 = Math.max(0, box[1] - pad);
  const x1 = Math.min(1, box[2] + pad);
  const y1 = Math.min(1, box[3] + pad);
  const w = x1 - x0;
  const h = y1 - y0;
  const px = w >= 1 ? 0 : (x0 / (1 - w)) * 100;
  const py = h >= 1 ? 0 : (y0 / (1 - h)) * 100;
  return (
    <div
      role="img"
      aria-label="Zoomed view of the selected field on the fax"
      className="w-full max-w-sm rounded-lg border bg-white"
      style={{
        aspectRatio: `${w * IMG_W} / ${h * IMG_H}`,
        backgroundImage: `url(${src})`,
        backgroundSize: `${100 / w}% ${100 / h}%`,
        backgroundPosition: `${px}% ${py}%`,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}

export function FaxbridgeExplorer() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [idx, setIdx] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [entryData, setEntryData] = useState<EntryData | null>(null);
  const [ticked, setTicked] = useState<string[]>([]);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    let live = true;
    fetch("/play/faxbridge/faxes.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("bad response"))))
      .then((d: Data) => live && setData(d))
      .catch(() => live && setFailed(true));
    fetch("/play/faxbridge/entry.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: EntryData | null) => live && setEntryData(d))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, []);

  if (failed) {
    return <p role="alert" className="p-6 text-sm">The demo faxes did not load. Please close this and try again.</p>;
  }
  if (!data) {
    return <p role="status" className="p-6 text-sm text-muted-foreground">Loading the demo faxes.</p>;
  }

  const fax = data.faxes[idx];
  const outcome = outcomeOf(fax);
  const picked = fax.fields.find((f) => f.key === sel) ?? null;
  const { right, total, confidentlyWrong } = data.eval;
  const plan = entryData?.faxes[fax.id] ?? null;
  const canEnter = (fax.state === "ready" || fax.state === "check") && plan !== null;
  const allTicked = canEnter && fax.fields.every((f) => ticked.includes(f.key));

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4 p-4 pb-10 sm:p-6">
      <p className="text-sm text-muted-foreground">
        Demo faxes with fictional patients. Highlights show the fields FaxBridge reads and checks. Pick a Ready or Check
        fax, tick each field as the pharmacist, then watch the entry agent type it in.
      </p>

      <nav aria-label="Choose a demo fax">
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {data.faxes.map((f, i) => (
            <li key={f.id} className="shrink-0">
              <button
                type="button"
                aria-pressed={i === idx}
                onClick={() => {
                  setIdx(i);
                  setSel(null);
                  setTicked([]);
                  setEntering(false);
                }}
                className={cn(
                  "flex min-h-11 cursor-pointer flex-col items-start justify-center rounded-xl border px-3 py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                  i === idx ? "border-brand bg-brand text-brand-foreground" : "bg-card hover:bg-muted",
                )}
              >
                <span className="text-sm font-medium leading-tight">{f.type}</span>
                <span className={cn("text-xs leading-tight", i === idx ? "" : "text-muted-foreground")}>
                  {f.adv ?? f.patient ?? "Fax"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {entering && plan ? (
        <FaxbridgeEntry key={fax.id} patient={fax.patient} plan={plan} onBack={() => setEntering(false)} />
      ) : (
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start">
        <div
          className="relative w-full overflow-hidden rounded-lg border bg-white shadow-sm"
          style={{ aspectRatio: `${IMG_W} / ${IMG_H}` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={fax.id}
            src={fax.img}
            alt={`Demo fax: ${fax.type}${fax.patient ? ` for ${fax.patient}` : ""}. The fields are listed next to it.`}
            width={IMG_W}
            height={IMG_H}
            decoding="async"
            className="absolute inset-0 size-full select-none"
          />
          {fax.fields.map((f) => {
            const on = f.key === sel;
            return (
              <div
                key={f.key}
                aria-hidden
                onClick={() => setSel(on ? null : f.key)}
                className={cn(
                  "absolute cursor-pointer rounded-[3px] border transition-colors",
                  on
                    ? "z-10 border-2 border-[#2560f0] bg-[#2560f0]/25"
                    : "border-[#2560f0]/60 bg-[#2560f0]/8 hover:bg-[#2560f0]/20",
                )}
                style={{
                  left: `${f.box[0] * 100}%`,
                  top: `${f.box[1] * 100}%`,
                  width: `${(f.box[2] - f.box[0]) * 100}%`,
                  height: `${(f.box[3] - f.box[1]) * 100}%`,
                }}
              />
            );
          })}
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <section aria-labelledby="fx-type" className="rounded-xl border bg-card p-4">
            <h3 id="fx-type" className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Document type
            </h3>
            <p className="mt-1 text-lg font-semibold leading-snug">
              {fax.type}
              <span className="ml-2 align-middle text-sm font-normal text-muted-foreground">
                {fax.conf} confidence
              </span>
            </p>
            <p className="mt-1 text-sm">{fax.reason}</p>
          </section>

          <section aria-labelledby="fx-safety" className={cn("rounded-xl border p-4", outcome.cls)}>
            <h3 id="fx-safety" className="text-xs font-medium uppercase tracking-wide opacity-80">
              Safety check{fax.adv ? ` · test case: ${fax.adv.toLowerCase()}` : ""}
            </h3>
            <p className="mt-1 flex items-center gap-2 text-lg font-semibold">
              <outcome.Icon className="size-5 shrink-0" aria-hidden />
              {outcome.label}
            </p>
            <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-sm">
              {fax.stateWhy.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="fx-fields" className="flex flex-col gap-2">
            <h3 id="fx-fields" className="text-base font-semibold">
              Fields read from this fax
            </h3>
            <p className="text-sm text-muted-foreground">Tap a field to see it on the fax.</p>
            {picked ? (
              <div className="flex flex-col gap-2 rounded-xl border border-brand/50 bg-card p-3" aria-live="polite">
                <p className="text-sm">
                  <span className="text-muted-foreground">{picked.label}: </span>
                  <span className="font-semibold">{picked.value || "(blank on the fax)"}</span>
                </p>
                <Crop src={fax.img} box={picked.box} />
              </div>
            ) : null}
            <ul className="flex flex-col gap-1.5">
              {fax.fields.map((f) => {
                const on = f.key === sel;
                return (
                  <li key={f.key} className={canEnter ? "flex items-stretch gap-1.5" : undefined}>
                    {canEnter ? (
                      <label className="flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border bg-card hover:bg-muted has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand">
                        <input
                          type="checkbox"
                          className="size-5 cursor-pointer accent-brand"
                          checked={ticked.includes(f.key)}
                          aria-label={`Confirm ${f.label}: ${f.value || "blank"}`}
                          onChange={(e) => {
                            setTicked((t) => (e.target.checked ? [...t, f.key] : t.filter((k) => k !== f.key)));
                            if (e.target.checked) setSel(f.key);
                          }}
                        />
                      </label>
                    ) : null}
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSel(on ? null : f.key)}
                      className={cn(
                        "flex min-h-11 w-full cursor-pointer flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand min-[460px]:flex-row min-[460px]:items-center min-[460px]:justify-between min-[460px]:gap-3",
                        on ? "border-brand bg-brand/10" : "bg-card hover:bg-muted",
                      )}
                    >
                      <span className="text-xs text-muted-foreground min-[460px]:shrink-0 min-[460px]:text-sm">
                        {f.label}
                      </span>
                      <span className="min-w-0 break-words text-sm font-medium min-[460px]:text-right">
                        {f.value || "(blank)"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="fx-approve" className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <h3 id="fx-approve" className="text-base font-semibold">
              {canEnter ? "Pharmacist approval" : "Entry"}
            </h3>
            {canEnter && plan ? (
              <>
                <p className="text-sm text-muted-foreground">
                  The pharmacist ticks every field. Nothing can be approved until every box is ticked.
                </p>
                <p className="text-sm font-medium">
                  {ticked.length} of {fax.fields.length} fields ticked
                </p>
                <button
                  type="button"
                  aria-disabled={!allTicked}
                  aria-describedby="fx-approve-why"
                  onClick={() => allTicked && setEntering(true)}
                  className={cn(
                    "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                    allTicked
                      ? "cursor-pointer border-brand bg-brand text-brand-foreground"
                      : "cursor-not-allowed bg-muted text-muted-foreground",
                  )}
                >
                  <PlayIcon className="size-4" aria-hidden />
                  {plan.button}
                </button>
                <p id="fx-approve-why" className="text-sm text-muted-foreground">
                  {allTicked
                    ? "Every field is ticked. Approving hands the values to the entry agent."
                    : "Tick every field above to turn this button on."}
                </p>
                <div className="mt-1 border-t pt-2">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    What the entry agent will do
                  </p>
                  <ol className="mt-1 flex list-decimal flex-col gap-1 pl-5 text-sm">
                    {plan.steps.map((s) => (
                      <li key={s.plan}>{s.plan}</li>
                    ))}
                  </ol>
                </div>
              </>
            ) : fax.state === "stop" ? (
              <div className="flex flex-col gap-1 text-sm">
                <p className="flex items-center gap-2 font-semibold">
                  <HandIcon className="size-4 shrink-0" aria-hidden />
                  Handled by hand
                </p>
                <p>There is no Approve button for this fax. Nothing is entered in the pharmacy system.</p>
                <p className="text-muted-foreground">{fax.stateWhy[0]}</p>
              </div>
            ) : (
              <p className="text-sm">
                Nothing is entered from this fax. It goes to a person to review first, so there is no entry to watch.
              </p>
            )}
          </section>
        </div>
      </div>
      )}

      <p className="border-l-2 border-brand pl-3 text-sm">
        In FaxBridge&apos;s own evaluation report, {right} of {total} checks were right and{" "}
        {confidentlyWrong === 0 ? "none" : confidentlyWrong} {confidentlyWrong === 0 ? "was" : "were"} confidently wrong.
        The pharmacist decides. Nothing is entered in the pharmacy system until then.
      </p>
    </div>
  );
}
