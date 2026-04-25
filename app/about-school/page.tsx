import type { Metadata } from "next";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTASection } from "@/components/CTASection";
import { FeatureCard } from "@/components/FeatureCard";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About School",
  description: "About Peace Islamic International School, Gulbarga and its Islamic academic foundation."
};

export default function AboutSchoolPage() {
  return (
    <>
      <PageHero
        title="About School"
        description="A sanctuary for learning, worship, play, growth, and strong Islamic values."
        image="/images/hero/slide-2.jpg"
      />
      <section className="section-pad bg-cream">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Who We Are"
              title="Established to bring out the best in every child."
              description="Peace Islamic International School is established with a vision to provide the highest degree of qualitative education in both Islamic and contemporary studies."
            />
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <p className="text-lg leading-9 text-charcoal/75">
              The school is shaped as a peaceful learning environment where children can learn,
              worship, play, and grow. Its academic culture is built around discipline, care,
              parental trust, and a firm foundation of Islamic values from an early age.
            </p>
            <p className="mt-5 text-lg leading-9 text-charcoal/75">
              Peace IIS gives equal attention to academic excellence and Islamic identity, helping
              students build confidence in modern subjects while remaining connected to Allah,
              good manners, and purposeful living.
            </p>
          </AnimatedSection>
        </div>
        <div className="container-wide mt-12 grid gap-5 md:grid-cols-3">
          <FeatureCard title="Islamic Foundation" text="Faith, worship, manners, Qur'an connection, and Allah-conscious character remain central to the school culture." />
          <FeatureCard title="Academic Excellence" text="Contemporary subjects are taught with structure, clarity, and modern education techniques." />
          <FeatureCard title="Parent-Friendly" text="Clear communication, admission support, and a warm environment help parents feel at ease." />
        </div>
      </section>
      <CTASection />
    </>
  );
}
