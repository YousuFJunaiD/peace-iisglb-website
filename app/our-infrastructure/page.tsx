import type { Metadata } from "next";
import { AnimatedSection } from "@/components/AnimatedSection";
import { InfrastructureCard } from "@/components/InfrastructureCard";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { infrastructure } from "@/data/infrastructure";

export const metadata: Metadata = {
  title: "Our Infrastructure",
  description: "Classrooms, learning spaces, campus environment, safety, and infrastructure at Peace IIS."
};

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        title="Our Infrastructure"
        description="A peaceful school environment prepared for focused learning and child-friendly growth."
        image="/images/infrastructure/building.jpg"
      />
      <section className="section-pad bg-cream">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Campus & Facilities"
            title="Spaces that support learning, safety, worship, and activity."
            description="The infrastructure presentation is image-ready and easy to expand with additional campus photographs, classroom details, safety notes, and transport routes."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {infrastructure.map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.05}>
                <InfrastructureCard {...item} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
