import type { Metadata } from "next";
import { Architecture } from "@/components/healsole/architecture";
import { Credits, Limitations } from "@/components/healsole/closing";
import { Hardware } from "@/components/healsole/hardware";
import { Header } from "@/components/healsole/header";
import { Mechanism } from "@/components/healsole/mechanism";
import { Phases } from "@/components/healsole/phases";
import { Results } from "@/components/healsole/results";
import { SessionFlow } from "@/components/healsole/session";

const TITLE = "Heal Sole: a smart insole platform, explained | Muhammad Sabih";
const DESC =
  "An interactive walk through the IEEE MWSCAS 2026 paper on Heal Sole, a prototype smart insole with heart rate, SpO2 and skin temperature sensing, a motor-assisted ankle mechanism and a live web dashboard. 5 participants, 15 sessions, 6,880 readings.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/research/heal-sole/" },
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "article",
    url: "/research/heal-sole/",
    images: [{ url: "/og-1.png", width: 1200, height: 630, alt: "Muhammad Sabih portfolio" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og-1.png"] },
};

export default function HealSolePage() {
  return (
    <main className="flex flex-col gap-14 sm:gap-16">
      <Header />

      <section aria-labelledby="idea-h" className="flex flex-col gap-3">
        <h2 id="idea-h" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          The idea
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          Watches, chest straps and patches can track the body all day, but people may find them uncomfortable or
          skip them. An insole fits inside a shoe and stays out of the way. Heal Sole&trade; adds sensors for heart
          rate, blood oxygen (SpO2) and skin temperature to that form, and pairs them with a motor that moves the
          ankle for rehabilitation exercise.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          The goal is not clinical use or medical-grade accuracy. It is to show that a low-cost, open design can run
          end to end: from sensing on the foot, to a cloud backend, to a live web view. Measuring before, during and
          after the exercise lets the system compare the two states of the same person.
        </p>
      </section>

      <Architecture />
      <Hardware />
      <Mechanism />
      <SessionFlow />
      <Results />
      <Phases />
      <Limitations />
      <Credits />
    </main>
  );
}
