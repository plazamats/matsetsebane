import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

// ─── Font optimisation ────────────────────────────────────────────────────────
// next/font automatically self-hosts and subset the font, eliminating the
// external Google Fonts request entirely (removes a render-blocking resource).
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  preload: true,
  // Narrow the weight range to what the design actually uses
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://matsetsebane.dev"),
  title: {
    default: "Matsetsebane Mojapelo | Software Developer",
    template: "%s | Matsetsebane Mojapelo",
  },
  description:
    "Portfolio for Matsetsebane Mojapelo, a second-year ICT: Applications Development student at CPUT and software developer building web platforms, APIs, and cloud-powered products.",
  keywords: [
    "Matsetsebane Mojapelo",
    "Software Developer",
    "Cape Peninsula University of Technology",
    "ICT Applications Development",
    "Java",
    "JavaScript",
    "HTML",
    "CSS",
    "SQL",
    "Python",
    "Web Platforms",
    "Portfolio",
  ],
  authors: [{ name: "Matsetsebane Mojapelo" }],
  openGraph: {
    title: "Matsetsebane Mojapelo | Product-minded Software Developer",
    description:
      "A portfolio showcasing thoughtful full-stack web platforms, robust APIs, and cloud-powered software systems.",
    type: "website",
    url: "https://matsetsebane.dev",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Matsetsebane Mojapelo portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matsetsebane Mojapelo",
    description: "Software Developer crafting scalable web platforms, mobile apps, and APIs.",
  },
};

export const viewport: Viewport = {
  themeColor: "#030509",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Matsetsebane Mojapelo",
    jobTitle: "Software Developer",
    url: "https://matsetsebane.dev",
    sameAs: [
      "https://github.com/",
      "https://www.linkedin.com/in/matsetsebane-plaza-mojapelo-96a520344",
    ],
    knowsAbout: ["Java", "JavaScript", "HTML", "CSS", "SQL"],
  };

  return (
    <html lang="en" className={`dark scroll-smooth ${inter.variable}`}>
      <head>
        {/* Preconnect hints for any remaining external resources */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="bg-abyss text-white antialiased font-sans">{children}</body>
    </html>
  );
}
