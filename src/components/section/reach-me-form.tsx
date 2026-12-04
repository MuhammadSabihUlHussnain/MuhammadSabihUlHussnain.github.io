"use client";

import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { CheckCircle2Icon, Loader2Icon, SendIcon } from "lucide-react";
import { useState } from "react";

// FormSubmit sends each entry to the inbox below. It works after the owner
// clicks "Activate" in the first email FormSubmit sends there.
const ENDPOINT = `https://formsubmit.co/ajax/${DATA.contact.email}`;

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "h-12 w-full rounded-xl border bg-background px-3.5 text-base outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/30";

export function ReachMeForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Bots fill the hidden field. People never see it.
    if (data.get("_honey")) return;
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          name: data.get("name") || "(not given)",
          company: data.get("company") || "(not given)",
          _subject: "Someone left their email on your portfolio",
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (res.ok && String(json.success) === "true") {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex w-full max-w-md flex-col items-center gap-2 rounded-2xl border border-brand/40 bg-brand/5 p-5">
        <CheckCircle2Icon className="size-7 text-brand" aria-hidden />
        <p className="font-semibold">Thank you. I will email you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-3 text-left" aria-labelledby="reach-me-title">
      <div className="flex flex-col gap-1 text-center">
        <h3 id="reach-me-title" className="text-lg font-semibold tracking-tight">
          Or leave your email
        </h3>
        <p className="text-sm text-muted-foreground">I will reach out to you.</p>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Your email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          enterKeyHint="send"
          placeholder="you@company.com"
          className={field}
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">
            Name <span className="font-normal text-muted-foreground">(optional)</span>
          </span>
          <input name="name" type="text" autoComplete="name" className={field} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">
            Company <span className="font-normal text-muted-foreground">(optional)</span>
          </span>
          <input name="company" type="text" autoComplete="organization" className={field} />
        </label>
      </div>

      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <button
        type="submit"
        disabled={status === "sending"}
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-12 w-full cursor-pointer gap-2 rounded-xl bg-brand text-base font-semibold text-brand-foreground hover:bg-brand/90 disabled:opacity-70",
        )}
      >
        {status === "sending" ? (
          <Loader2Icon className="size-5 animate-spin motion-reduce:animate-none" aria-hidden />
        ) : (
          <SendIcon className="size-5" aria-hidden />
        )}
        {status === "sending" ? "Sending" : "Send my email"}
      </button>

      <p role="alert" aria-live="assertive" className={cn("text-center text-sm", status === "error" ? "text-red-700 dark:text-red-300" : "sr-only")}>
        {status === "error" ? (
          <>
            That did not go through. Please{" "}
            <a href={DATA.contact.mailto} className="font-medium underline underline-offset-4">
              email me
            </a>{" "}
            instead.
          </>
        ) : null}
      </p>

      <p className="text-center text-xs text-muted-foreground">
        Your email goes to my inbox through FormSubmit. I use it only to contact you.
      </p>
    </form>
  );
}
