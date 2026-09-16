import type { Metadata } from "next";
import { Recognition } from "@/components/Recognition";
import { PressQuotes } from "@/components/PressQuotes";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Recognition & Press",
  description:
    "Forbes 30 Under 30 Asia 2022, GSEA Nepal Winner, Seedstars Best Startup, National Geographic feature, World Economic Forum Global Shaper. Awards and press coverage for Santosh Pandey.",
};

export default function RecognitionPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <Recognition />
        <section className="pb-20 sm:pb-28 section-padding">
          <PressQuotes />
        </section>
      </div>
    </PageTransition>
  );
}
