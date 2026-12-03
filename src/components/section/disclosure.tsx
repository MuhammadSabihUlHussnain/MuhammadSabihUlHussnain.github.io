import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "lucide-react";

/**
 * Native <details>: closed by default, works with keyboard (Enter and Space),
 * announces its state to screen readers, and keeps the hidden text in the page.
 */
export function Disclosure({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <details className={cn("group/more", className)}>
      <summary
        className={cn(
          "-ml-2 inline-flex min-h-11 cursor-pointer list-none select-none items-center gap-1 rounded-lg px-2",
          "text-sm font-medium text-brand transition-colors hover:bg-brand/10",
          "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand",
          "[&::-webkit-details-marker]:hidden"
        )}
      >
        <span className="group-open/more:hidden">More</span>
        <span className="hidden group-open/more:inline">Less</span>
        <span className="sr-only"> about {label}</span>
        <ChevronDownIcon
          className="size-4 transition-transform group-open/more:rotate-180 motion-reduce:transition-none"
          aria-hidden
        />
      </summary>
      <div className="flex flex-col gap-2 pb-1 pt-1 text-sm leading-relaxed text-muted-foreground">
        {children}
      </div>
    </details>
  );
}
