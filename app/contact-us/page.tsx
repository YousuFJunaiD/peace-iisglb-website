import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ContactInfoCard } from "@/components/ContactInfoCard";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Peace Islamic International School, Gulbarga for admissions and enquiries."
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        description="Reach the school office for admissions, campus enquiries, and parent guidance."
        image="/images/infrastructure/building.jpg"
      />
      <section className="section-pad bg-cream">
        <div className="container-wide grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <ContactInfoCard />
          <div>
            <SectionHeading eyebrow="Enquiry Form" title="Send an admission enquiry." />
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
        <div className="container-wide mt-10">
          <div className="min-h-96 rounded-lg border border-emeraldDeep/10 bg-white p-4 shadow-sm">
            <iframe
              title="Peace Islamic International School location map"
              src="https://maps.google.com/maps?q=Near%20Tipu%20Chowk%20Omar%20Colony%20Azadpur%20Road%20Gulbarga%20Karnataka&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-full min-h-96 w-full rounded-md border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
