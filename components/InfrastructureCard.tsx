import Image from "next/image";

export function InfrastructureCard({
  title,
  description,
  image
}: {
  title: string;
  description: string;
  image: string;
}) {
  return (
    <article className="overflow-hidden rounded-lg border border-emeraldDeep/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-[4/3] bg-emeraldSoft">
        <Image src={image} alt={title} fill className="object-cover" sizes="(min-width: 1024px) 25vw, 100vw" />
      </div>
      <div className="p-6">
        <h3 className="font-serif text-2xl font-bold text-emeraldInk">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-charcoal/70">{description}</p>
      </div>
    </article>
  );
}
