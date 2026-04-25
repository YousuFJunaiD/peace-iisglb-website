"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { home } from "@/data/home";
import { site } from "@/data/site";

const slides = home.hero.slides;

export function HeroSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  const slide = slides[active];

  return (
    <div className="relative mx-auto max-w-2xl lg:mx-0">
      <div className="absolute -right-4 -top-4 hidden h-full w-full rotate-3 rounded-xl border border-gold/35 bg-white/70 shadow-soft sm:block" />
      <div className="absolute -bottom-5 -left-5 hidden h-40 w-40 rounded-xl border border-emeraldDeep/10 bg-emeraldSoft shadow-soft sm:block" />

      <div className="relative overflow-hidden rounded-xl border border-white bg-white p-2 shadow-[0_30px_80px_rgba(15,81,50,0.22)] ring-1 ring-emeraldDeep/10">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-emeraldInk">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.image}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={active === 0}
                className="object-cover"
                sizes="(min-width: 1024px) 46vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emeraldInk/86 via-emeraldInk/14 to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="absolute left-4 top-4 rounded-full border border-white/35 bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-emeraldDeep shadow-sm">
            Real School Photos
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
            <p className="text-sm font-semibold text-gold">{slide.label}</p>
            <p className="mt-1 max-w-md font-serif text-3xl font-bold leading-tight sm:text-4xl">
              Excellence in Education and Piety
            </p>
            <p className="mt-3 text-sm text-white/75">{site.location}</p>
          </div>

          <div className="absolute right-4 top-1/2 flex -translate-y-1/2 flex-col gap-2">
            <button
              type="button"
              onClick={goToPrevious}
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/90 text-emeraldInk shadow-sm transition hover:bg-white"
              aria-label="Show previous photo"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/90 text-emeraldInk shadow-sm transition hover:bg-white"
              aria-label="Show next photo"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 px-2 py-3">
          <div className="flex gap-2">
            {slides.map((item, index) => (
              <button
                key={item.image}
                type="button"
                onClick={() => setActive(index)}
                className={`h-2.5 rounded-full transition ${
                  active === index ? "w-8 bg-emeraldDeep" : "w-2.5 bg-emeraldDeep/20"
                }`}
                aria-label={`Show slide ${index + 1}`}
                aria-current={active === index}
              />
            ))}
          </div>
          <p className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/45 sm:block">
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </p>
        </div>
      </div>
    </div>
  );
}
