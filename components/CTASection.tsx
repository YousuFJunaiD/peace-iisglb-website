import { ButtonLink } from "@/components/ButtonLink";
import { site } from "@/data/site";

export function CTASection() {
  return (
    <section className="section-pad bg-emeraldDeep text-white">
      <div className="container-wide grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-gold">
            Admissions Enquiry
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight sm:text-5xl">
            Give your child a strong Islamic and academic foundation.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/75">
            Speak with the school office for admission details, class availability, and campus
            information.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <ButtonLink href="/contact-us" variant="light">Contact School</ButtonLink>
          <ButtonLink href={`tel:${site.contact.phones[0]}`} variant="secondary">Call Now</ButtonLink>
        </div>
      </div>
    </section>
  );
}
