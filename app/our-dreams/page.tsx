import type { Metadata } from "next";
import { AnimatedSection } from "@/components/AnimatedSection";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Our Dreams",
  description: "Vision, mission, values, and learning goals of Peace Islamic International School."
};

const dreams = [
  ["Realization of Allah", "Help children understand and realize Allah in the true sense through knowledge, worship, and daily conduct."],
  ["Character Building", "Nurture truthfulness, respect, responsibility, discipline, and compassion."],
  ["Academic Growth", "Equip children with excellent academic learning and strong study habits."],
  ["Islamic Learning", "Build confidence in Islamic Studies, Arabic, Qur'an learning, and Islamic manners."],
  ["Confident Childhood", "Create a school experience where children can learn, play, explore, and grow with dignity."]
];

export default function OurDreamsPage() {
  return (
    <>
      <PageHero
        title="Our Dreams"
        description="A vision for children who grow in knowledge, piety, confidence, and service."
        image="/images/hero/slide-3.jpg"
      />
      <section className="section-pad bg-cream">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Vision & Mission"
            title="To combine excellent education with Allah-conscious purpose."
            description="Peace IIS dreams of students who understand their Creator, respect their parents and teachers, contribute positively, and carry both Islamic values and academic capability into the future."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dreams.map(([title, text], index) => (
              <AnimatedSection key={title} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-emeraldDeep/10 bg-white p-6 shadow-sm">
                  <p className="mb-4 text-sm font-bold text-gold">0{index + 1}</p>
                  <h2 className="font-serif text-2xl font-bold text-emeraldInk">{title}</h2>
                  <p className="mt-3 text-sm leading-7 text-charcoal/70">{text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
