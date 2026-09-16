import type { Metadata } from "next";
import { Work } from "@/components/Work";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Work & Ventures",
  description:
    "Yango Nepal, Oho Cake, Nepal Center for Political Leadership, Offering Happiness. Explore the ventures Santosh Pandey has built and scaled.",
};

export default function WorkPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <Work />
      </div>
    </PageTransition>
  );
}
