import type { Metadata } from "next";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Gallery | Photos from Events, Speaking & Ventures",
  description:
    "Photos from Santosh Pandey's entrepreneurial journey: Yango Nepal events, JCI conferences, NYEF panels, FNCCI meetings, speaking engagements at universities, and leadership forums in Nepal.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Santosh Pandey Photo Gallery",
    description:
      "Moments from speaking engagements, Yango Nepal events, civic leadership, and entrepreneurship across Nepal.",
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <PageTransition>
      <div className="pt-16">
        <section className="pt-12 sm:pt-16 pb-20 sm:pb-28 section-padding">
          <SectionHeading>Gallery</SectionHeading>
          <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mb-10">
            Moments from the journey: speaking engagements, Yango Nepal events,
            civic leadership, and everything in between.
          </p>
          <Gallery />
          <div className="mt-10 p-4 bg-bg-alt border border-border rounded-lg">
            <p className="text-sm text-text-muted">
              More photos coming soon. Have event photos to share? Get in touch
              via the{" "}
              <a href="/contact" className="text-accent hover:underline">
                contact page
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
