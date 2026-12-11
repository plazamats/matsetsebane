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
    "Portfolio of Matsetsebane Mojapelo, a Cape Town software developer and second-year ICT Applications Development student at CPUT. Explore mobile apps, Java systems, web projects, and his CV.",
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
    title: "Matsetsebane Mojapelo | Software Developer",
    description:
      "A selection of mobile apps, Java applications, and backend projects by Matsetsebane Mojapelo, an ICT Applications Development student at CPUT.",
    type: "website",
    url: "https://matsetsebane.dev",
  },
  twitter: {
    card: "summary",
    title: "Matsetsebane Mojapelo",
    description: "Cape Town software developer and CPUT ICT Applications Development student. View projects and CV.",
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
      "https://github.com/plazamats",
      "https://www.linkedin.com/in/matsetsebane-plaza-mojapelo-96a520344",
    ],
    knowsAbout: ["Flutter", "Dart", "Java", "JavaScript", "Firebase", "SQL", "Python"],
  };

  return (
    <html lang="en" className={`dark scroll-smooth ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="bg-abyss text-white antialiased">{children}</body>
    </html>
  );
}
