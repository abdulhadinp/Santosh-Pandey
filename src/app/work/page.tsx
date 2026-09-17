import type { Metadata } from "next";
import { Work } from "@/components/Work";
import { Recognition } from "@/components/Recognition";
import { PressQuotes } from "@/components/PressQuotes";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Work, Ventures & Recognition | Yango Nepal, Oho Cake, Offering Happiness",
  description:
    "Explore Santosh Pandey's ventures: Yango Nepal (Country Manager), Oho Cake (CEO & Co-Founder), Nepal Center for Political Leadership (Co-Founder), and Offering Happiness (Co-Founder). Forbes 30 Under 30, GSEA Winner, Seedstars Best Startup, and National Geographic documentary feature.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Santosh Pandey's Ventures & Recognition",
    description:
      "Yango Nepal, Oho Cake, NCPL, Offering Happiness. Forbes 30 Under 30 Asia 2022, GSEA Nepal 2018, Seedstars Kathmandu 2019.",
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <Work />
        <Recognition />
        <section className="py-20 sm:py-28 section-padding">
          <PressQuotes />
        </section>
      </div>
    </PageTransition>
  );
}
