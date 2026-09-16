import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { ContactForm } from "@/components/ContactForm";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Santosh Pandey for partnerships, speaking engagements, or press inquiries.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <Contact />
        <div className="section-padding pb-20">
          <ContactForm />
        </div>
      </div>
    </PageTransition>
  );
}
