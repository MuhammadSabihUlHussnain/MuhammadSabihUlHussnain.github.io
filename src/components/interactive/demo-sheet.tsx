"use client";

import { ArrowUpRightIcon, PlayIcon, XIcon } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";

/**
 * "Try it here": opens the same-origin demo in a native modal <dialog>.
 * The browser handles the focus trap, Esc, the inert page behind it and
 * focus return. The content is created only while the dialog is open: an
 * iframe when `href` is given, or the React `children` (for example a
 * lazy-loaded explorer) otherwise.
 */
export function DemoSheet({
  href,
  title,
  download,
  projectTitle,
  label = "Try it here",
  children,
  variant = "primary",
  note,
}: {
  href?: string;
  title: string;
  download?: string;
  projectTitle: string;
  label?: string;
  children?: ReactNode;
  variant?: "primary" | "secondary";
  note?: string;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (!open && d.open) d.close();
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    setLoaded(false);
    document.documentElement.style.overflow = "";
    opener.current?.focus();
  }, []);

  return (
    <>
      <button
        ref={opener}
        type="button"
        onClick={() => setOpen(true)}
        className={
          variant === "primary"
            ? "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl bg-brand px-4 text-left text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            : "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-brand px-4 text-left text-sm font-semibold text-brand transition-colors hover:bg-brand/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        }
      >
        <PlayIcon className="size-4 shrink-0" aria-hidden />
        <span>
          {label}
          {download ? <span className="font-normal"> (downloads {download})</span> : null}
          <span className="sr-only"> for {projectTitle}</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-background p-0 text-foreground backdrop:bg-black/60 md:m-auto md:h-[min(86vh,820px)] md:w-[min(94vw,1100px)] md:rounded-2xl md:border"
      >
        {open ? (
          <div className="flex h-full flex-col pt-[env(safe-area-inset-top)]">
            <div className="flex min-h-14 shrink-0 items-center gap-2 border-b bg-card px-3">
              <button
                type="button"
                onClick={close}
                autoFocus
                aria-label={children ? "Close" : "Close demo"}
                className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border bg-background transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-brand"
              >
                <XIcon className="size-5" aria-hidden />
              </button>
              <h2
                id={titleId}
                className="min-w-0 flex-1 truncate text-sm font-semibold"
              >
                {title}
              </h2>
              {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-xl px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-brand"
              >
                <span className="hidden min-[380px]:inline">New tab</span>
                <ArrowUpRightIcon className="size-4" aria-hidden />
                <span className="sr-only min-[380px]:hidden">Open in a new tab</span>
              </a>
              ) : null}
            </div>
            {note ? (
              <p className="shrink-0 border-b bg-muted px-4 py-2 text-center text-xs font-medium">{note}</p>
            ) : null}
            {href ? (
              <div className="relative min-h-0 flex-1 bg-muted/40">
                {!loaded ? (
                  <p
                    role="status"
                    className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-muted-foreground"
                  >
                    Loading the demo{download ? `. It downloads ${download}.` : "."}
                  </p>
                ) : null}
                <iframe
                  src={href}
                  title={title}
                  onLoad={() => setLoaded(true)}
                  className="absolute inset-0 size-full border-0 bg-background"
                />
              </div>
            ) : (
              <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain bg-background">
                {children}
              </div>
            )}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
