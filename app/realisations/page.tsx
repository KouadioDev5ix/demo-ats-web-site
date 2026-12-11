import type { Metadata } from "next";
import Image from "next/image";
import { realisations } from "@/lib/site";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "Barrages hydro-agricoles, sécurisation foncière, agriculture durable : découvrez l’équipe ATS sur le terrain.",
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        title="Nos réalisations"
        subtitle="Tournées de terrain, levés topographiques et concertations : l’équipe ATS au cœur des projets."
        image="/images/realisations/tournee-3.jpg"
        position="center 60%"
        crumbs={[{ label: "Réalisations" }]}
      />

      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Tournées de terrain"
            title="Au plus près des projets"
            text="Quelques missions récentes menées par nos équipes en Côte d’Ivoire."
          />

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {realisations.map((r, i) => (
              <figure
                key={r.image}
                data-reveal
                style={{ "--d": `${(i % 3) * 120}ms` } as React.CSSProperties}
                className="group overflow-hidden rounded-3xl border border-forest-900/10 bg-white transition hover:shadow-2xl hover:shadow-forest-900/10"
              >
                <a href={r.image} target="_blank" rel="noopener noreferrer" className="relative block aspect-[4/3] overflow-hidden">
                  <Image
                    src={r.image}
                    alt={r.title}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-forest-950">
                    {r.tag}
                  </span>
                </a>
                <figcaption className="p-6">
                  <p className="font-display text-xl font-semibold">{r.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-forest-900/65">{r.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Vidéo */}
      <section className="bg-forest-950 py-24 text-white sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            light
            eyebrow="En vidéo"
            title="L’équipe ATS en action"
            text="Plongez au cœur de nos interventions sur le terrain, aux côtés des populations et de nos partenaires."
          />

          <div className="mt-14 grid items-center gap-8 lg:grid-cols-[2fr_1fr]">
            <div data-reveal="left" className="w-full overflow-hidden rounded-3xl bg-black shadow-2xl ring-1 ring-white/10">
              <video
                src="/videos/ats-terrain.mp4"
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full bg-black object-contain"
              />
            </div>
            <div
              data-reveal="right"
              style={{ "--d": "150ms" } as React.CSSProperties}
              className="mx-auto w-full max-w-xs overflow-hidden rounded-3xl bg-black shadow-2xl ring-1 ring-white/10"
            >
              <video
                src="/videos/ats-reel.mp4"
                controls
                playsInline
                preload="metadata"
                className="aspect-[9/16] w-full bg-black object-contain"
              />
            </div>
          </div>

          <ul data-reveal className="mt-12 flex flex-wrap justify-center gap-3 text-sm text-white/75">
            {[
              "Barrages hydro-agricoles de Djénédoufla et Zaguiéta",
              "Sécurisation de terres agricoles à Bouaflé",
              "Agriculture durable à Tofla (Bonon)",
            ].map((t) => (
              <li key={t} className="rounded-full border border-white/15 bg-white/5 px-4 py-2">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Votre projet sera peut-être le prochain" />
    </>
  );
}
