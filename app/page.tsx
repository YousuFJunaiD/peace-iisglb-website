import Image from "next/image";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTASection } from "@/components/CTASection";
import { CurriculumCard } from "@/components/CurriculumCard";
import { FeatureCard } from "@/components/FeatureCard";
import { GalleryGrid } from "@/components/GalleryGrid";
import { HeroSection } from "@/components/HeroSection";
import { InfrastructureCard } from "@/components/InfrastructureCard";
import { QuranQuoteSection } from "@/components/QuranQuoteSection";
import { SectionHeading } from "@/components/SectionHeading";
import { StatsStrip } from "@/components/StatsStrip";
import { ButtonLink } from "@/components/ButtonLink";
import { ContactInfoCard } from "@/components/ContactInfoCard";
import { curriculum } from "@/data/curriculum";
import { home } from "@/data/home";
import { infrastructure } from "@/data/infrastructure";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuranQuoteSection />
      <StatsStrip />

      <section className="section-pad bg-cream">
        <div className="container-wide">
          <SectionHeading
            eyebrow="School Foundation"
            title="A school built for knowledge, worship, character, and confident growth."
            description="Peace IIS brings Islamic values and contemporary education together in a caring environment where parents can feel confident about both learning and upbringing."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {home.introCards.map((card, index) => (
              <AnimatedSection key={card.title} delay={index * 0.06}>
                <FeatureCard {...card} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <AnimatedSection>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-soft">
              <Image
                src="/images/hero/commitment.jpg"
                alt="Peace Islamic International School commitment to education and piety"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 44vw, 100vw"
              />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <SectionHeading
              eyebrow="Vision & Mission"
              title="Excellent academic and Islamic education with Allah-conscious character."
              description="The school’s mission is to help children understand and realize Allah in the true sense while equipping them with excellent academic and Islamic education."
            />
            <div className="mt-7 grid gap-3 text-sm font-medium text-charcoal/75 sm:grid-cols-2">
              {["Faith with understanding", "Disciplined study habits", "Respectful manners", "Confident communication"].map((item) => (
                <p key={item} className="rounded-md bg-emeraldSoft px-4 py-3 text-emeraldInk">
                  {item}
                </p>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-pad bg-cream">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Curriculum"
            title="A balanced syllabus for deen, academics, language, and life."
            description="The curriculum includes Islamic Studies, Arabic language priority, languages, academic subjects, and extracurricular activities."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {curriculum.map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.04}>
                <CurriculumCard {...item} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Salient Features"
            title="Calm, capable schooling with the details parents look for."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {home.features.map((feature) => (
              <div key={feature} className="rounded-md border border-emeraldDeep/10 bg-cream p-5 text-sm font-semibold leading-6 text-emeraldInk">
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream">
        <div className="container-wide">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Infrastructure"
              title="Learning spaces prepared for focus, safety, and values."
            />
            <ButtonLink href="/our-infrastructure" variant="secondary">View Infrastructure</ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {infrastructure.slice(0, 4).map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.05}>
                <InfrastructureCard {...item} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Gallery" title="Glimpses from school life." />
            <ButtonLink href="/gallery" variant="secondary">Open Gallery</ButtonLink>
          </div>
          <div className="mt-10">
            <GalleryGrid limit={3} />
          </div>
        </div>
      </section>

      <CTASection />

      <section className="section-pad bg-cream">
        <div className="container-wide grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <ContactInfoCard />
          <div className="min-h-80 rounded-lg border border-emeraldDeep/10 bg-white p-4 shadow-sm">
            <iframe
              title="Peace Islamic International School location map"
              src="https://maps.google.com/maps?q=Near%20Tipu%20Chowk%20Omar%20Colony%20Azadpur%20Road%20Gulbarga%20Karnataka&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-full min-h-80 w-full rounded-md border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
