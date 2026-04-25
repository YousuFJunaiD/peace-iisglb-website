import type { Metadata } from "next";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CurriculumCard } from "@/components/CurriculumCard";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { curriculum } from "@/data/curriculum";

export const metadata: Metadata = {
  title: "Syllabus",
  description: "Islamic Studies, Arabic, languages, academic subjects, and extracurricular activities."
};

export default function SyllabusPage() {
  return (
    <>
      <PageHero
        title="Syllabus"
        description="A structured curriculum balancing Islamic learning, Arabic, academics, languages, and activities."
        image="/images/gallery/quran-recitation.jpg"
      />
      <section className="section-pad bg-cream">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Curriculum Areas"
            title="Designed for knowledge, practice, expression, and confidence."
            description="The syllabus can be edited by updating the curriculum data file as the school finalizes class-wise details."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {curriculum.map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.05}>
                <CurriculumCard {...item} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
