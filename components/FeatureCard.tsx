import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function FeatureCard({
  title,
  text,
  href
}: {
  title: string;
  text: string;
  href?: string;
}) {
  return (
    <article className="group rounded-lg border border-emeraldDeep/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <CheckCircle2 className="mb-5 h-8 w-8 text-gold" aria-hidden="true" />
      <h3 className="font-serif text-2xl font-bold text-emeraldInk">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-charcoal/70">{text}</p>
      {href ? (
        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emeraldDeep"
        >
          View details
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      ) : null}
    </article>
  );
}
