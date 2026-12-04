import type { Metadata } from "next";
import { Credits, Limitations } from "@/components/dwc-paper/closing";
import { Header } from "@/components/dwc-paper/header";
import { KeySchedule } from "@/components/dwc-paper/keys";
import { MyPart } from "@/components/dwc-paper/mypart";
import { Problem } from "@/components/dwc-paper/problem";
import { Protocol } from "@/components/dwc-paper/protocol";
import { Results } from "@/components/dwc-paper/results";
import { Security } from "@/components/dwc-paper/security";

const TITLE = "DWC-FastAuth: authentication for dynamic EV charging, explained | Muhammad Sabih";
const DESC =
  "An interactive walk through DWC-FastAuth, a ticket-based mutual authentication scheme for dynamic wireless EV charging. Manuscript in preparation. Protocol steps, key schedule, preliminary desktop and Raspberry Pi benchmarks, and what a Tamarin model does and does not check.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/research/dwc/" },
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "article",
    url: "/research/dwc/",
    images: [{ url: "/og-1.png", width: 1200, height: 630, alt: "Muhammad Sabih portfolio" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og-1.png"] },
};

export default function DwcPage() {
  return (
    <main className="flex flex-col gap-14 sm:gap-16">
      <Header />
      <Problem />
      <Protocol />
      <KeySchedule />
      <Results />
      <Security />
      <MyPart />
      <Limitations />
      <Credits />
    </main>
  );
}
