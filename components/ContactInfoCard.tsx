import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";

export function ContactInfoCard() {
  return (
    <div className="rounded-lg bg-emeraldInk p-7 text-white shadow-soft">
      <h2 className="font-serif text-3xl font-bold">Head Office</h2>
      <div className="mt-6 grid gap-5 text-sm leading-7 text-white/80">
        <p className="flex gap-3">
          <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
          {site.contact.address}
        </p>
        <p className="flex gap-3">
          <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
          {site.contact.phones.join(" / ")}
        </p>
        <p className="flex gap-3">
          <Mail className="h-5 w-5 text-gold" aria-hidden="true" />
          {site.contact.email}
        </p>
      </div>
    </div>
  );
}
