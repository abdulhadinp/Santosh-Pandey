import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Nav } from "@/components/Nav";
import { ProgressBar } from "@/components/ProgressBar";
import { BackToTop } from "@/components/BackToTop";
import { JsonLd } from "@/components/JsonLd";
import { CommandPalette } from "@/components/CommandPalette";
import { Footer } from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const BASE_URL = "https://santoshpandey.com.np";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:
      "Santosh Pandey | Forbes 30 Under 30 Asia | Country Manager Yango Nepal | Entrepreneur",
    template: "%s | Santosh Pandey",
  },
  description:
    "Santosh Pandey is a Forbes 30 Under 30 Asia 2022 entrepreneur and Country Manager at Yango Nepal. Co-founder of Offering Happiness, Oho Cake, and Nepal Center for Political Leadership. Based in Kathmandu, Nepal.",
  keywords: [
    "Santosh Pandey",
    "Santosh Pandey Nepal",
    "Forbes 30 Under 30 Asia",
    "Forbes 30 Under 30 Nepal",
    "Yango Nepal",
    "Yango Nepal Country Manager",
    "Offering Happiness Nepal",
    "Oho Cake Nepal",
    "Nepal Center for Political Leadership",
    "Nepali entrepreneur",
    "Nepal startup founder",
    "young entrepreneur Nepal",
    "Kathmandu entrepreneur",
    "Global Shapers Kathmandu",
    "World Economic Forum Nepal",
    "Seedstars Nepal",
    "ride hailing Nepal",
    "Nepal business leader",
  ],
  authors: [{ name: "Santosh Pandey", url: BASE_URL }],
  creator: "Santosh Pandey",
  openGraph: {
    title:
      "Santosh Pandey | Forbes 30 Under 30 Asia | Entrepreneur & Business Leader",
    description:
      "Forbes 30 Under 30 Asia 2022 entrepreneur. Country Manager at Yango Nepal. Co-founder of Offering Happiness, Oho Cake, and Nepal Center for Political Leadership.",
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Santosh Pandey",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@santoshpandey__",
    site: "@santoshpandey__",
    title: "Santosh Pandey | Forbes 30 Under 30 Asia | Entrepreneur",
    description:
      "Forbes 30 Under 30 Asia 2022. Country Manager at Yango Nepal. Building businesses and leaders that will define Nepal's next decade.",
  },
  icons: {
    icon: "/favicon-32.png",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: BASE_URL,
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // [TODO: Add Google Search Console verification code]
    // google: "your-verification-code",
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
      <head>
        <link rel="me" href="https://www.linkedin.com/in/santoshpandeynepal/" />
        <link rel="me" href="https://x.com/santoshpandey__" />
        <link rel="me" href="https://santoshpandeynepal.medium.com/" />
        <meta name="theme-color" content="#B5231D" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="min-h-full antialiased">
        <JsonLd />
        <ThemeProvider>
          <CommandPalette />
          <ProgressBar />
          <Nav />
          <main>{children}</main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
