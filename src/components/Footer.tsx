import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { siteConfig } from "@/data/site";

const nav = [
  { label: "Home", href: "/" },
  { label: "Smartphones", href: "/#products" },
  { label: "Accessories", href: "/#products" },
  { label: "Deals", href: "/#deals" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr] lg:px-8">
        <div>
          <Link href="/" aria-label="APATA Gadgets home" className="inline-block rounded-xl bg-white p-2.5">
            <Image src="/images/apata-gadgets-logo.jpeg" alt="APATA Gadgets" width={554} height={251} className="h-12 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">{siteConfig.description}</p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            {nav.map((n) => (
              <li key={n.label}>
                <Link href={n.href} className="hover:text-white">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/65">
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{siteConfig.contact.phone}</li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{siteConfig.contact.email}</li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{siteConfig.contact.address}</li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{siteConfig.contact.hours}</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Follow us</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {siteConfig.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition-colors hover:border-accent hover:bg-accent hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-white/40">Social links to be added.</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-white/50 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} APATA Gadgets. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
