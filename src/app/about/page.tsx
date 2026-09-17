import type { Metadata } from "next";
import { AboutFull } from "@/components/AboutFull";
import { Journey } from "@/components/Journey";
import { Media } from "@/components/Media";
import { Teaching } from "@/components/Teaching";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "About Santosh Pandey | Bio, Journey & Career Timeline",
  description:
    "Learn about Santosh Pandey, Forbes 30 Under 30 Asia 2022 entrepreneur from Kathmandu, Nepal. Country Manager at Yango Nepal, visiting lecturer at Tribhuvan University, Global Shapers Curator, and co-founder of multiple ventures. Full career timeline from 2013 to present.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Santosh Pandey | Forbes 30 Under 30 Entrepreneur from Nepal",
    description:
      "Award-winning entrepreneur, business leader, and civic advocate. Country Manager at Yango Nepal. Full biography and career timeline.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="pt-16">
        <AboutFull />
        <Journey />
        <Media />
        <Teaching />
      </div>
    </PageTransition>
  );
}
