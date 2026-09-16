import type { Metadata } from "next";
import { Writing } from "@/components/Writing";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Monthly reflections on leadership, entrepreneurship, travel, and building civic institutions in Nepal. Santosh Pandey's journal on Medium.",
};

export default function WritingPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <Writing />
      </div>
    </PageTransition>
  );
}
