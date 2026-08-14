import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import KonamiEasterEgg from "@/components/KonamiEasterEgg";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://devil.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DEVIL — Developer Emotional Damage Dashboard",
    template: "%s — DEVIL",
  },
  description:
    "Analyze your GitHub profile and discover how emotionally damaged you are as a developer. DEVIL's totally scientific estimation, roasts included.",
  keywords: [
    "github",
    "developer humor",
    "developer roast",
    "github analyzer",
    "devil dashboard",
    "developer meme",
  ],
  authors: [{ name: "DEVIL" }],
  openGraph: {
    title: "DEVIL — Developer Emotional Damage Dashboard",
    description:
      "Let's see how badly you've been doing. Enter a GitHub username and get roasted, scored, and diagnosed.",
    url: SITE_URL,
    siteName: "DEVIL",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DEVIL — Developer Emotional Damage Dashboard",
    description:
      "Let's see how badly you've been doing. Enter a GitHub username and get roasted, scored, and diagnosed.",
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${mono.variable} ${display.variable}`}>
      <body className="min-h-screen bg-void font-display text-foreground antialiased">
        {children}
        <KonamiEasterEgg />
      </body>
    </html>
  );
}
