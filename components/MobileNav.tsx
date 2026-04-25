"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-emeraldDeep/15 text-emeraldInk"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open ? (
        <div className="absolute left-0 right-0 top-full border-t border-emeraldDeep/10 bg-cream px-5 py-5 shadow-soft">
          <div className="mb-4 text-sm font-semibold text-emeraldInk">{site.shortName}</div>
          <div className="grid gap-2">
            {navigation.main.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="focus-ring rounded-md px-3 py-3 text-sm font-medium text-charcoal hover:bg-white hover:text-emeraldDeep"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
