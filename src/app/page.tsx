import { Hero } from "@/components/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { JourneyPreview } from "@/components/home/JourneyPreview";
import { WorkPreview } from "@/components/home/WorkPreview";
import { RecognitionStrip } from "@/components/home/RecognitionStrip";
import { WritingPreview } from "@/components/home/WritingPreview";
import { ContactCta } from "@/components/home/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <JourneyPreview />
      <WorkPreview />
      <RecognitionStrip />
      <WritingPreview />
      <ContactCta />
    </>
  );
}
