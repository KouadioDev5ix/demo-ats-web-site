import type { Metadata } from "next";
import { CircleCheck, Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Demander un devis",
  description: "Demandez votre devis gratuit à Agri-Topo Services SARL, directement sur WhatsApp.",
};

const points = [
  "Formulaire rempli en moins de 2 minutes",
  "Message envoyé directement sur notre WhatsApp",
  "Devis gratuit et sans engagement",
  "Réponse rapide de notre équipe",
];

export default function DevisPage() {
  return (
    <>
      <PageHero
        title="Demander un devis"
        subtitle="Décrivez votre projet : votre message WhatsApp est prêt, il ne reste qu’à l’envoyer."
        image="/images/services/topographie.jpg"
        position="center 40%"
        crumbs={[{ label: "Devis" }]}
      />

      <section className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p data-reveal className="text-xs font-bold uppercase tracking-[0.25em] text-gold-600">Devis gratuit</p>
            <h2 data-reveal className="mt-3 font-display text-4xl font-semibold tracking-tight">
              Votre projet, notre expertise
            </h2>
            <ul className="mt-8 space-y-4">
              {points.map((p, i) => (
                <li
                  key={p}
                  data-reveal="left"
                  style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
                  className="flex items-center gap-3"
                >
                  <CircleCheck className="h-5 w-5 shrink-0 text-forest-600" />
                  {p}
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-10 rounded-3xl bg-forest-900 p-7 text-white">
              <p className="font-display text-xl font-semibold">Vous préférez nous appeler ?</p>
              <div className="mt-4 space-y-2">
                {site.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-3 font-semibold hover:text-gold-300">
                    <Phone className="h-4 w-4 text-gold-400" /> {p.label}
                  </a>
                ))}
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 pt-2 text-white/75 hover:text-gold-300">
                  <Mail className="h-4 w-4 text-gold-400" /> {site.email}
                </a>
              </div>
            </div>
          </div>

          <div data-reveal="right" style={{ "--d": "150ms" } as React.CSSProperties}>
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
