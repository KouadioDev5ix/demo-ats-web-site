import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/site";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Nos services",
  description:
    "Topographie & géomatique, foncier, agriculture, BTP, formation et traitement phytosanitaire : découvrez toutes nos prestations.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Nos services"
        subtitle="Expertise technique, accompagnement foncier, aménagement agricole et travaux de génie civil : six pôles complémentaires."
        image="/images/fond-cultures.jpg"
        crumbs={[{ label: "Services" }]}
      />

      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-6xl space-y-24 px-5 sm:space-y-32">
          {services.map((s, i) => {
            const Icon = s.icon;
            const reversed = i % 2 === 1;
            return (
              <article key={s.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div
                  data-reveal={reversed ? "right" : "left"}
                  className={`relative ${reversed ? "lg:order-2" : ""}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-forest-900/15">
                    <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                  </div>
                  <span
                    className={`absolute -top-6 font-display text-8xl font-semibold text-forest-900/10 ${
                      reversed ? "-right-2" : "-left-2"
                    }`}
                  >
                    {s.number}
                  </span>
                </div>

                <div data-reveal style={{ "--d": "150ms" } as React.CSSProperties}>
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-700 text-gold-300">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    {s.badge && (
                      <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-forest-950">
                        {s.badge}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight">{s.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-forest-900/65">{s.excerpt}</p>
                  <ul className="mt-6 space-y-2.5">
                    {s.prestations.slice(0, 4).map((p) => (
                      <li key={p} className="flex gap-3">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-forest-600" />
                        <span className="text-forest-900/80">{p}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${s.slug}`}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest-700 px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-forest-600"
                  >
                    Voir le détail <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand title="Besoin de plusieurs services ?" text="Un seul interlocuteur pour coordonner topographie, foncier, agriculture et travaux." />
    </>
  );
}
