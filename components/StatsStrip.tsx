import { home } from "@/data/home";

export function StatsStrip() {
  return (
    <section className="bg-emeraldInk px-5 py-8 text-white sm:px-6 lg:px-8">
      <div className="container-wide grid gap-6 sm:grid-cols-3">
        {home.stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-serif text-4xl font-bold text-gold">{stat.value}</p>
            <p className="mt-1 text-sm text-white/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
