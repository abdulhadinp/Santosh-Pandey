import type { Metadata } from "next";
import { Work } from "@/components/Work";
import { Recognition } from "@/components/Recognition";
import { PressQuotes } from "@/components/PressQuotes";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Work & Recognition",
  description:
    "Yango Nepal, Oho Cake, Nepal Center for Political Leadership, Offering Happiness. Explore the ventures Santosh Pandey has built, scaled, and been recognized for.",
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
