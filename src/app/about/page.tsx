import type { Metadata } from "next";
import { AboutFull } from "@/components/AboutFull";
import { Journey } from "@/components/Journey";
import { Teaching } from "@/components/Teaching";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "About",
  description:
    "Santosh Pandey is an award-winning entrepreneur and business leader with deep experience in e-commerce, retail, and technology-driven platforms in Nepal. Country Manager at Yango Nepal.",
};

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <AboutFull />
        <Journey />
        <Teaching />
      </div>
    </PageTransition>
  );
}
