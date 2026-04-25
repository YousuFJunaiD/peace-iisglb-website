import Image from "next/image";
import { gallery } from "@/data/gallery";

export function GalleryGrid({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? gallery.slice(0, limit) : gallery;

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <figure
          key={item.image}
          className="group overflow-hidden rounded-lg border border-emeraldDeep/10 bg-white shadow-sm"
        >
          <div className="relative aspect-[4/3]">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
          </div>
          <figcaption className="px-5 py-4 text-sm font-semibold text-emeraldInk">
            {item.title}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
