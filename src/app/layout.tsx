import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Nav } from "@/components/Nav";
import { ProgressBar } from "@/components/ProgressBar";
import { BackToTop } from "@/components/BackToTop";
import { JsonLd } from "@/components/JsonLd";
import { SplashScreen } from "@/components/SplashScreen";
import { LenisProvider } from "@/components/LenisProvider";
import { CommandPalette } from "@/components/CommandPalette";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Santosh Pandey | Forbes 30 Under 30 Asia 2022 | Entrepreneur | Yango Nepal",
    template: "%s | Santosh Pandey",
  },
  description:
    "Santosh Pandey is an award-winning entrepreneur and business leader. Country Manager at Yango Nepal, co-founder of Offering Happiness and Oho Cake, Forbes 30 Under 30 Asia 2022 honoree, and co-founder of the Nepal Center for Political Leadership.",
  openGraph: {
    title:
      "Santosh Pandey | Forbes 30 Under 30 Asia 2022 | Entrepreneur | Yango Nepal",
    description:
      "Santosh Pandey is an award-winning entrepreneur and business leader. Country Manager at Yango Nepal, co-founder of Offering Happiness and Oho Cake, Forbes 30 Under 30 Asia 2022 honoree, and co-founder of the Nepal Center for Political Leadership.",
    type: "website",
    locale: "en_US",
    // [TODO: client to supply OG image, replace with real URL]
  },
  twitter: {
    card: "summary_large_image",
    creator: "@santoshpandey__",
  },
  icons: {
    icon: "/favicon-32.png",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full antialiased">
        <JsonLd />
        <ThemeProvider>
          <LenisProvider>
            <SplashScreen />
            <CommandPalette />
            <ProgressBar />
            <Nav />
            <main>{children}</main>
            <BackToTop />
          </LenisProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
