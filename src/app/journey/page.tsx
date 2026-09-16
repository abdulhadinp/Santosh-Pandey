import type { Metadata } from "next";
import { Journey } from "@/components/Journey";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "From co-founding Change Bhaktapur at 16 to becoming Country Manager at Yango Nepal. Trace Santosh Pandey's entrepreneurial and civic leadership journey.",
};

export default function JourneyPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <Journey />
      </div>
    </PageTransition>
  );
}
