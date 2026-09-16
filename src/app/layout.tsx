import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Nav } from "@/components/Nav";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Santosh Pandey — Entrepreneur, Country Manager at Yango Nepal, Forbes 30 Under 30",
  description:
    "Santosh Pandey is a Kathmandu-based entrepreneur, political strategist and educator — Country Manager at Yango Nepal, co-founder of Offering Happiness and Oho Cake, and a Forbes 30 Under 30 Asia honoree building Nepal's next generation of leaders.",
  openGraph: {
    title:
      "Santosh Pandey — Entrepreneur, Country Manager at Yango Nepal, Forbes 30 Under 30",
    description:
      "Santosh Pandey is a Kathmandu-based entrepreneur, political strategist and educator — Country Manager at Yango Nepal, co-founder of Offering Happiness and Oho Cake, and a Forbes 30 Under 30 Asia honoree building Nepal's next generation of leaders.",
    type: "website",
    locale: "en_US",
    // [TODO: client to supply OG image — replace with real URL]
  },
  twitter: {
    card: "summary_large_image",
    creator: "@santoshpandey__",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full antialiased">
        <ThemeProvider>
          <Nav />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
