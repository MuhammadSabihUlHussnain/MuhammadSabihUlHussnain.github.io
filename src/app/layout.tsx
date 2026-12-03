import Navbar from "@/components/navbar";
import { ScrollProgress } from "@/components/interactive/scroll-progress";
import { Providers } from "@/components/providers";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const TITLE = `${DATA.name} | Founder of Infalytics, CS at Southern Miss`;
const OG_DESC =
  "Founder of Infalytics, AI analytics for broadcasters. I also build embedded hardware and AI tools, and work on EV-charging security research. Open to summer internships and full-time roles.";
const OG_ALT = `${DATA.name}. Founder of Infalytics. Computer science at Southern Miss.`;

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: TITLE,
  description: DATA.description,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: TITLE,
    description: OG_DESC,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-1.png", width: 1200, height: 630, alt: OG_ALT, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: OG_DESC,
    images: [{ url: "/og-1.png", alt: OG_ALT }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1c1c" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DATA.name,
  url: DATA.url,
  email: `mailto:${DATA.contact.email}`,
  jobTitle: "Founder, Infalytics",
  worksFor: { "@type": "Organization", name: "Infalytics", url: "https://infalytics.com" },
  affiliation: { "@type": "CollegeOrUniversity", name: "University of Southern Mississippi" },
  sameAs: [DATA.contact.social.LinkedIn.url, DATA.contact.social.GitHub.url],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "relative min-h-screen overflow-x-hidden bg-background font-sans antialiased",
          geist.variable,
          geistMono.variable
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <ScrollProgress />
          <div className="relative z-10 mx-auto max-w-2xl px-5 md:max-w-3xl pb-32 pt-8 sm:px-6 sm:pb-36 sm:pt-20">
            {children}
          </div>
          <Navbar />
        </Providers>
      </body>
    </html>
  );
}
