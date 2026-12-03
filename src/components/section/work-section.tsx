import { LinkRow } from "@/components/section/links";
import { DATA } from "@/data/resume";

export default function WorkSection() {
  return (
    <ol className="relative flex flex-col gap-7 border-l pl-6">
      {DATA.work.map((w) => (
        <li key={w.company + w.title} className="relative">
          <span
            aria-hidden
            className="absolute -left-[31px] top-1.5 size-2.5 rounded-full border-2 border-brand bg-background"
          />
          <p className="font-mono text-xs text-muted-foreground">{w.dates}</p>
          <h3 className="mt-0.5 font-semibold leading-snug">{w.title}</h3>
          <p className="text-sm text-foreground/80">
            {w.company}
            {w.org ? <span className="text-muted-foreground"> · {w.org}</span> : null}
          </p>
          <div className="mt-2 flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
            {w.description.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </div>
          {"links" in w && w.links ? <LinkRow links={w.links} className="mt-2" /> : null}
        </li>
      ))}
    </ol>
  );
}
