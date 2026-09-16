import type { Metadata } from "next";
import { Teaching } from "@/components/Teaching";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Teaching & Speaking",
  description:
    "Visiting lecturer at Tribhuvan University and Kathmandu University, Global Shapers Curator, Summer Davos representative, and Leaders Lounge host.",
};

export default function TeachingPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <Teaching />
      </div>
    </PageTransition>
  );
}
