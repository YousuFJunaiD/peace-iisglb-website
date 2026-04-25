import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Gallery images from Peace Islamic International School, Gulbarga."
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        description="A clean gallery for school life, learning moments, campus glimpses, and activities."
        image="/images/gallery/kids.jpg"
      />
      <section className="section-pad bg-cream">
        <div className="container-wide">
          <SectionHeading
            eyebrow="School Moments"
            title="Real images preserved from the current school website."
          />
          <div className="mt-10">
            <GalleryGrid />
          </div>
        </div>
      </section>
    </>
  );
}
