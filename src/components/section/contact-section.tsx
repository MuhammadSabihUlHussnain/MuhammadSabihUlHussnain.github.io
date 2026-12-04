import { ContactActions } from "@/components/section/contact-actions";
import { ReachMeForm } from "@/components/section/reach-me-form";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-brand/40 bg-card p-6 shadow-sm sm:p-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 size-64 -translate-x-1/2 rounded-full bg-brand/15 blur-3xl"
      />
      <div className="relative flex flex-col items-center gap-5 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          Let&apos;s talk
        </h2>
        <p className="max-w-md text-balance leading-relaxed text-muted-foreground">
          I am open to summer internships and full-time roles after I graduate in Spring 2027.
        </p>
        <ContactActions center />
        <ul className="flex gap-6 pt-1 text-sm">
          {[DATA.contact.social.LinkedIn, DATA.contact.social.GitHub].map((s) => (
            <li key={s.name}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                <s.icon className="size-4" aria-hidden />
                {s.name}
              </a>
            </li>
          ))}
        </ul>
        <div aria-hidden className="h-px w-full max-w-md bg-border" />
        <ReachMeForm />
      </div>
    </div>
  );
}
