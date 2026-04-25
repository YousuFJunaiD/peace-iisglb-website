import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-emeraldInk text-white">
      <div className="container-wide grid gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:px-8">
        <div>
          <Image
            src={site.logo}
            alt={`${site.name} logo`}
            width={220}
            height={74}
            className="mb-5 rounded bg-white p-2"
          />
          <p className="max-w-md text-sm leading-7 text-white/75">
            A peaceful Islamic school environment helping children learn, worship, play,
            grow, and build a firm foundation of Islamic values with academic excellence.
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-gold">Pages</h2>
          <div className="grid gap-2">
            {navigation.main.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/75 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-gold">
            Head Office
          </h2>
          <div className="grid gap-4 text-sm text-white/75">
            <p className="flex gap-3 leading-7">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {site.contact.address}
            </p>
            <p className="flex gap-3">
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              {site.contact.phones.join(" / ")}
            </p>
            <p className="flex gap-3">
              <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
              {site.contact.email}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
