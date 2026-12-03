import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export function LinkRow({
  links,
  className,
}: {
  links: readonly { label: string; href: string }[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted"
        >
          {l.label}
          <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden />
        </a>
      ))}
    </div>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-md border bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function SectionTitle({
  children,
  id,
  anchor,
}: {
  children: React.ReactNode;
  id?: string;
  /** Section id this heading links to. */
  anchor?: string;
}) {
  return (
    <h2 id={id} className="text-xl font-bold tracking-tight">
      {anchor ? (
        <a
          href={`#${anchor}`}
          className="group/anchor -ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand"
        >
          {children}
          <span
            aria-hidden
            className="text-brand/50 transition-opacity [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/anchor:opacity-100 [@media(hover:hover)]:group-focus-visible/anchor:opacity-100"
          >
            #
          </span>
          <span className="sr-only">(link to this section)</span>
        </a>
      ) : (
        children
      )}
    </h2>
  );
}
