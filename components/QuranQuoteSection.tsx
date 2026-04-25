import { AnimatedSection } from "@/components/AnimatedSection";
import { home } from "@/data/home";

export function QuranQuoteSection() {
  return (
    <section className="section-pad bg-white">
      <AnimatedSection className="container-wide">
        <div className="mx-auto max-w-4xl border-y border-gold/40 py-12 text-center">
          <p className="font-serif text-3xl font-bold leading-tight text-emeraldInk sm:text-5xl">
            “{home.quote.text}”
          </p>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            {home.quote.reference}
          </p>
        </div>
      </AnimatedSection>
    </section>
  );
}
