"use client";

import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { CheckIcon, CopyIcon, DownloadIcon, MailIcon } from "lucide-react";
import { useRef, useState } from "react";

export function ContactActions({ className, center = false }: { className?: string; center?: boolean }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copyEmail(e: React.MouseEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const origin = { x: r.left + r.width / 2, y: r.top };
    const email = DATA.contact.email;
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }
    if (ok) {
      import("@/lib/confetti").then((m) => m.confettiBurst(origin)).catch(() => {});
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    }
  }

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center",
        center && "sm:justify-center",
        className
      )}
    >
      <a
        href={DATA.contact.mailto}
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-12 w-full gap-2 rounded-xl bg-brand text-base font-semibold text-brand-foreground hover:bg-brand/90 sm:w-fit sm:px-8"
        )}
      >
        <MailIcon className="size-5 shrink-0" aria-hidden />
        Email me
      </a>
      <p
        className={cn(
          "order-2 break-all font-mono text-sm text-muted-foreground sm:order-3 sm:basis-full sm:break-normal",
          center && "text-center"
        )}
      >
        {DATA.contact.email}
      </p>
      <div className="order-3 grid grid-cols-2 gap-3 sm:order-2 sm:flex">
        <button
          type="button"
          onClick={copyEmail}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-11 min-w-0 cursor-pointer gap-2 rounded-xl"
          )}
        >
          {copied ? (
            <CheckIcon className="size-4 shrink-0 text-green-600 dark:text-green-400" aria-hidden />
          ) : (
            <CopyIcon className="size-4 shrink-0" aria-hidden />
          )}
          {copied ? "Copied" : "Copy email"}
        </button>
        <a
          href="/contact.vcf"
          download
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-11 gap-2 rounded-xl"
          )}
        >
          <DownloadIcon className="size-4 shrink-0" aria-hidden />
          Save contact
        </a>
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        {copied ? "Email address copied" : ""}
      </p>
    </div>
  );
}
