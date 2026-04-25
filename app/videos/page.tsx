import type { Metadata } from "next";
import { AnimatedSection } from "@/components/AnimatedSection";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { VideoCard } from "@/components/VideoCard";

export const metadata: Metadata = {
  title: "Videos",
  description: "Video gallery layout for school events, learning, admissions, and campus videos."
};

const videos = [
  ["Campus Introduction", "A YouTube-ready place for a school introduction or admission walkthrough video."],
  ["Learning & Activities", "Feature classroom learning, Qur'an recitation, student activities, and school celebrations."],
  ["Parent Information", "Use this area for admission guidance, school values, and office announcements."]
];

export default function VideosPage() {
  return (
    <>
      <PageHero
        title="Videos"
        description="A polished video section ready for school updates, admissions, and event highlights."
        image="/images/hero/slide-1.jpg"
      />
      <section className="section-pad bg-cream">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Video Gallery"
            title="Add YouTube links as school videos become available."
            description="These cards are structured placeholders so the school can easily replace them with embedded videos later."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {videos.map(([title, description], index) => (
              <AnimatedSection key={title} delay={index * 0.05}>
                <VideoCard title={title} description={description} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
