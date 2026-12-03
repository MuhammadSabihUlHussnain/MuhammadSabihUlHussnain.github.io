import { ContactActions } from "@/components/section/contact-actions";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <div className="relative rounded-2xl border bg-card p-6 sm:p-10">
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-xl border bg-primary px-4 py-1">
        <span className="text-sm font-medium text-background">Contact</span>
      </div>
      <div className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          Get in touch
        </h2>
        <p className="max-w-md text-balance text-muted-foreground">
          Email me about summer internships, full-time roles or Infalytics.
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
      </div>
    </div>
  );
}
