import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { nav, services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-white/70">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="" width={56} height={56} className="h-14 w-14 rounded-full bg-white" />
            <div>
              <p className="font-display text-xl font-semibold text-white">{site.name}</p>
              <p className="font-display italic text-gold-400">{site.tagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            {site.baseline}. Topographie, foncier, agriculture, BTP et traitement phytosanitaire.
          </p>
          <p className="mt-5 text-xs leading-relaxed text-white/45">
            RCCM : {site.legal.rccm}
            <br />
            NCC : {site.legal.ncc}
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-white">Navigation</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[...nav, { href: "/devis", label: "Demander un devis" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold-300">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-white">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-gold-300">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-white">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <span>
                Siège : {site.headOffice}
                <br />
                Agence : {site.agency.address}, {site.agency.city}
              </span>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <span>
                {site.phones.map((p, i) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-gold-300">
                    {p.label}
                    {i < site.phones.length - 1 && " · "}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <a href={`mailto:${site.email}`} className="hover:text-gold-300">{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Tous droits réservés.</p>
          <p>{site.values.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
