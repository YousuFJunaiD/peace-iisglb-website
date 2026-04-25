import { PlayCircle } from "lucide-react";

export function VideoCard({ title, description }: { title: string; description: string }) {
  return (
    <article className="rounded-lg border border-emeraldDeep/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="flex aspect-video items-center justify-center rounded-md bg-emeraldSoft text-emeraldDeep">
        <PlayCircle className="h-14 w-14" aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-serif text-2xl font-bold text-emeraldInk">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-charcoal/70">{description}</p>
    </article>
  );
}
