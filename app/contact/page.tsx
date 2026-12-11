import type { Metadata } from "next";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { defaultWaMessage, site, waLink } from "@/lib/site";
import PageHero from "@/components/PageHero";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez Agri-Topo Services SARL : siège à Abidjan, agence à Yamoussoukro.",
};

export default function ContactPage() {
  const cards = [
    {
      icon: Building2,
      title: "Siège social",
      lines: [site.headOffice],
    },
    {
      icon: MapPin,
      title: `Agence de ${site.agency.city}`,
      lines: [site.agency.address],
    },
    {
      icon: Phone,
      title: "Téléphone",
      lines: site.phones.map((p) => p.label),
      links: site.phones.map((p) => `tel:${p.tel}`),
    },
    {
      icon: Mail,
      title: "E-mail",
      lines: [site.email],
      links: [`mailto:${site.email}`],
    },
  ];

  return (
    <>
      <PageHero
        title="Contactez-nous"
        subtitle="Une question, un projet ? Notre équipe vous répond rapidement."
        image="/images/services/foncier.jpg"
        crumbs={[{ label: "Contact" }]}
      />

      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ icon: Icon, title, lines, links }, i) => (
              <div
                key={title}
                data-reveal
                style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
                className="rounded-3xl border border-forest-900/10 bg-white p-7"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-700 text-gold-300">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-5 font-bold">{title}</p>
                <div className="mt-2 space-y-1 text-forest-900/70">
                  {lines.map((l, k) =>
                    links ? (
                      <a key={l} href={links[k]} className="block break-words hover:text-forest-600">{l}</a>
                    ) : (
                      <p key={l}>{l}</p>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            <div data-reveal="left" className="min-h-110 overflow-hidden rounded-3xl border border-forest-900/10 shadow-lg">
              <iframe
                title="Agence Agri-Topo Services à Yamoussoukro"
                src={site.mapEmbed}
                className="h-full min-h-110 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div data-reveal="right" className="flex flex-col justify-between rounded-3xl bg-forest-900 p-8 text-white">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">Le plus rapide</p>
                <p className="mt-3 font-display text-3xl font-semibold">Écrivez-nous sur WhatsApp</p>
                <p className="mt-3 text-white/70">
                  Envoyez-nous une photo ou la localisation de votre terrain : nous vous orientons tout de suite.
                </p>
              </div>
              <a
                href={waLink(defaultWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 font-bold text-forest-950 transition hover:brightness-105"
              >
                <WhatsAppIcon className="h-5 w-5" /> Ouvrir WhatsApp
              </a>
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-sm font-semibold text-white">Zones d’intervention</p>
                <p className="mt-2 text-sm text-white/65">{site.zones.join(" · ")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
