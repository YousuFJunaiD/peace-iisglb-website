import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { MobileNav } from "@/components/MobileNav";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-emeraldDeep/10 bg-cream/95 backdrop-blur">
      <div className="container-wide flex min-h-20 items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-md">
          <Image src={site.logo} alt={`${site.name} logo`} width={210} height={70} priority />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navigation.main.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-md px-3 py-2 text-sm font-semibold text-charcoal/75 transition hover:bg-white hover:text-emeraldDeep"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.contact.phones[0]}`}
            className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md bg-emeraldDeep px-4 text-sm font-semibold text-white transition hover:bg-emeraldInk"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Admissions
          </a>
        </div>
        <MobileNav />
      </div>
    </header>
  );
}
