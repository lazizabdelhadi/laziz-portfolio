import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { PERSONAL_INFO } from "@/data/portfolio";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Laziz Abdelhadi — The Playing Cards Identity | Developer & Electronics Engineer",
  description:
    "Interactive playing-card portfolio of Laziz Abdelhadi: Electronics Engineering Student, Flutter & Mobile App Developer, and Python Developer passionate about AI, Automation, Embedded Systems, and Cybersecurity.",
  keywords: [
    "Laziz Abdelhadi",
    "Electronics Engineering",
    "Flutter Developer",
    "Python Developer",
    "Embedded Systems",
    "PCB Design",
    "Cybersecurity",
    "Portfolio",
  ],
  authors: [{ name: PERSONAL_INFO.name }],
  openGraph: {
    title: "Laziz Abdelhadi — The Playing Cards Identity",
    description:
      "Explore an interactive deck of luxury playing cards representing Laziz Abdelhadi's work across Flutter mobile apps, Python automation, and Electronics Engineering.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Laziz Abdelhadi — The Playing Cards Identity",
    description:
      "Developer | Electronics Engineering Student — Interactive playing-card digital identity.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL_INFO.name,
    jobTitle: PERSONAL_INFO.subtitle,
    description: PERSONAL_INFO.tagline,
    email: `mailto:${PERSONAL_INFO.email}`,
    sameAs: [PERSONAL_INFO.github, PERSONAL_INFO.linkedin],
    knowsAbout: [
      "Flutter",
      "Dart",
      "Python",
      "C",
      "Embedded Systems",
      "PCB Design",
      "Artificial Intelligence",
      "Cybersecurity",
    ],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cinzel.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="bg-obsidian text-ivory antialiased selection:bg-gold/30 selection:text-ivory">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
