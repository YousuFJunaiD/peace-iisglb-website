import { BookOpen, GraduationCap, ShieldCheck } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ButtonLink } from "@/components/ButtonLink";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { home } from "@/data/home";
import { site } from "@/data/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="absolute inset-0 pattern-soft opacity-70" aria-hidden="true" />
      <div className="container-wide relative grid min-h-[calc(100vh-5rem)] items-center gap-10 px-5 py-12 sm:px-6 lg:grid-cols-[1fr_0.88fr] lg:px-8">
        <AnimatedSection immediate>
          <p className="mb-4 inline-flex rounded-full border border-gold/40 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-emeraldDeep">
            {home.hero.eyebrow}
          </p>
          <h1 className="max-w-3xl font-serif text-5xl font-bold leading-[1.02] text-emeraldInk sm:text-6xl lg:text-7xl">
            {home.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/75 sm:text-xl">
            {home.hero.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact-us">Enquire for Admission</ButtonLink>
            <ButtonLink href={`tel:${site.contact.phones[0]}`} variant="secondary">
              Call School Office
            </ButtonLink>
          </div>
          <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              ["Islamic Foundation", BookOpen],
              ["Academic Excellence", GraduationCap],
              ["Parent Trust", ShieldCheck]
            ].map(([label, Icon]) => (
              <div key={label as string} className="rounded-md border border-emeraldDeep/10 bg-white/75 p-4">
                <Icon className="mb-3 h-5 w-5 text-gold" aria-hidden="true" />
                <p className="text-sm font-semibold text-emeraldInk">{label as string}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
        <AnimatedSection immediate delay={0.1} className="relative">
          <HeroSlideshow />
        </AnimatedSection>
      </div>
    </section>
  );
}
