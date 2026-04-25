import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function PageHero({
  title,
  description,
  image = "/images/hero/commitment.jpg"
}: {
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-emeraldInk text-white">
      <Image src={image} alt="" fill priority className="object-cover opacity-28" sizes="100vw" />
      <div className="absolute inset-0 bg-emeraldInk/65" aria-hidden="true" />
      <div className="container-wide relative px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Breadcrumbs current={title} />
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-gold">
          Peace Islamic International School
        </p>
        <h1 className="max-w-4xl font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-white/82">{description}</p>
      </div>
    </section>
  );
}
