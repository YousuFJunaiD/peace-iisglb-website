import { BookMarked } from "lucide-react";

export function CurriculumCard({
  title,
  description,
  points
}: {
  title: string;
  description: string;
  points: string[];
}) {
  return (
    <article className="rounded-lg border border-emeraldDeep/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <BookMarked className="mb-5 h-8 w-8 text-gold" aria-hidden="true" />
      <h3 className="font-serif text-2xl font-bold text-emeraldInk">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-charcoal/70">{description}</p>
      <ul className="mt-5 grid gap-2 text-sm font-medium text-emeraldInk">
        {points.map((point) => (
          <li key={point} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}
