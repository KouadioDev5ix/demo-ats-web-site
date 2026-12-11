import type { Metadata } from "next";
import { Star } from "lucide-react";
import { testimonials, waLink } from "@/lib/site";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import TestimonialCard from "@/components/TestimonialCard";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Témoignages",
  description: "Ce que nos clients disent d’Agri-Topo Services SARL.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Témoignages"
        subtitle="Propriétaires, planteurs, promoteurs et entreprises partagent leur expérience avec ATS."
        image="/images/services/agriculture.jpg"
        crumbs={[{ label: "Témoignages" }]}
      />

      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div data-reveal className="mx-auto flex max-w-md flex-col items-center text-center">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-7 w-7 fill-gold-500 text-gold-500" />
              ))}
            </div>
            <p className="mt-3 font-display text-2xl font-semibold">Des clients satisfaits partout en Côte d’Ivoire</p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} t={t} index={i} featured={i === 1 || i === 3} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <SectionHeading
            eyebrow="Votre avis compte"
            title="Vous avez travaillé avec nous ?"
            text="Partagez votre expérience : vos retours nous aident à nous améliorer et guident les futurs clients."
          />
          <a
            data-reveal
            href={waLink("Bonjour Agri-Topo Services, je souhaite laisser un avis sur votre prestation : ")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-forest-700 px-7 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-forest-600"
          >
            <WhatsAppIcon className="h-5 w-5" /> Laisser un avis sur WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
