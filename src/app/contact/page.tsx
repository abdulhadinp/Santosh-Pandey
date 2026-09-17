import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { ContactForm } from "@/components/ContactForm";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Contact Santosh Pandey | Partnerships, Speaking & Press",
  description:
    "Get in touch with Santosh Pandey for business partnerships, speaking engagements, press inquiries, or civic leadership collaborations. Based in Kathmandu, Nepal.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Santosh Pandey",
    description:
      "Reach out for partnerships, speaking engagements, or press inquiries. Country Manager at Yango Nepal, Forbes 30 Under 30 Asia 2022.",
    url: "/contact",
  },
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
