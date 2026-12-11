import type { Metadata } from "next";
import Image from "next/image";
import { Award, ClipboardCheck, FileText, HeartHandshake, MapPin, MapPinned, MessageCircle, Target } from "lucide-react";
import { site, strengths } from "@/lib/site";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "À propos",
  description: "Découvrez Agri-Topo Services SARL : notre mission, nos valeurs, notre méthode et nos zones d’intervention.",
};

const values = [
  { icon: Award, title: "Professionnalisme", text: "Rigueur technique, respect des délais et des normes à chaque intervention." },
  { icon: Target, title: "Expertise", text: "Des compétences complémentaires en topographie, foncier, agriculture et BTP." },
  { icon: HeartHandshake, title: "Engagement", text: "Contribuer au développement durable de notre pays et de ses territoires." },
];

const steps = [
  { icon: MessageCircle, title: "Prise de contact", text: "Vous décrivez votre projet par téléphone, WhatsApp ou e-mail." },
  { icon: MapPinned, title: "Visite de terrain", text: "Nous évaluons le site et vos besoins réels sur place." },
  { icon: FileText, title: "Devis détaillé", text: "Vous recevez une offre claire, adaptée à votre budget." },
  { icon: ClipboardCheck, title: "Réalisation & livraison", text: "Travaux exécutés, plans et rapports remis et expliqués." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="À propos d’Agri-Topo Services"
        subtitle={`${site.baseline}. Nous lisons la terre pour mieux semer l’avenir.`}
        image="/images/realisations/tournee-4.jpg"
        position="center 35%"
        crumbs={[{ label: "À propos" }]}
      />

      {/* Mission */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
          <div>
            <SectionHeading
              center={false}
              eyebrow="Notre mission"
              title="Sécuriser, aménager et valoriser les terres ivoiriennes"
            />
            <div data-reveal className="mt-6 space-y-4 text-lg leading-relaxed text-forest-900/70">
              <p>
                Agri-Topo Services SARL (ATS) est une entreprise ivoirienne spécialisée en topographie, en
                accompagnement foncier, en aménagement agricole et en travaux de génie civil.
              </p>
              <p>
                Basés à Abidjan avec une agence à Yamoussoukro, nous intervenons auprès des particuliers, des
                producteurs, des entreprises et des collectivités, notamment sur de grands projets
                d’aménagement hydro-agricole.
              </p>
            </div>
            <dl data-reveal className="mt-8 grid grid-cols-3 gap-4 border-t border-forest-900/10 pt-8">
              <div>
                <dt className="text-xs uppercase tracking-wider text-forest-900/50">Siège</dt>
                <dd className="mt-1 font-semibold">Abidjan</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-forest-900/50">Agence</dt>
                <dd className="mt-1 font-semibold">Yamoussoukro</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-forest-900/50">Interventions</dt>
                <dd className="mt-1 font-semibold">{site.zones.length} villes</dd>
              </div>
            </dl>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div data-reveal="left" className="relative mt-12 aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src="/images/realisations/tournee-3.jpg" alt="Levé topographique sur le terrain" fill sizes="(min-width: 1024px) 260px, 50vw" className="object-cover" />
            </div>
            <div data-reveal="right" className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src="/images/realisations/tournee-6.jpg" alt="Visite d’un projet agricole" fill sizes="(min-width: 1024px) 260px, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading eyebrow="Nos valeurs" title="Ce qui nous guide" />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                data-reveal
                style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
                className="rounded-3xl bg-cream p-8 text-center"
              >
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-forest-700 text-gold-300">
                  <Icon className="h-8 w-8" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-forest-900/65">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((s, i) => (
              <div
                key={s.title}
                data-reveal
                style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
                className="border-l-4 border-gold-500 pl-5"
              >
                <p className="font-bold">{s.title}</p>
                <p className="mt-1 text-sm text-forest-900/65">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Méthode */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading eyebrow="Notre méthode" title="Simple, transparent, efficace" />
          <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-8 hidden border-t-2 border-dashed border-gold-400/50 lg:block" />
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                data-reveal
                style={{ "--d": `${i * 140}ms` } as React.CSSProperties}
                className="relative text-center"
              >
                <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest-700 text-white ring-8 ring-cream">
                  <Icon className="h-7 w-7" strokeWidth={1.75} />
                  <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-gold-500 text-xs font-bold text-forest-950">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-forest-900/65">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Zones + brochures */}
      <section className="bg-forest-950 py-24 text-white sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-16 px-5 lg:grid-cols-2">
          <div>
            <SectionHeading
              light
              center={false}
              eyebrow="Zones d’intervention"
              title="Présents dans tout le pays"
              text="Depuis notre siège d’Abidjan et notre agence de Yamoussoukro, nous intervenons notamment à :"
            />
            <ul className="mt-8 flex flex-wrap gap-3">
              {site.zones.map((z, i) => (
                <li
                  key={z}
                  data-reveal
                  style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm"
                >
                  <MapPin className="h-4 w-4 text-gold-400" /> {z}
                </li>
              ))}
            </ul>
            <dl data-reveal className="mt-12 space-y-2 rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
              <p className="mb-3 font-bold uppercase tracking-widest text-white">Informations légales</p>
              <div className="flex justify-between gap-4"><dt>RCCM</dt><dd className="text-white">{site.legal.rccm}</dd></div>
              <div className="flex justify-between gap-4"><dt>NCC</dt><dd className="text-white">{site.legal.ncc}</dd></div>
              <div className="flex justify-between gap-4"><dt>Siège social</dt><dd className="text-right text-white">{site.headOffice}</dd></div>
            </dl>
          </div>

          <div>
            <SectionHeading light center={false} eyebrow="Nos brochures" title="Découvrez nos supports" />
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { src: "/images/brochures/brochure-domaines.jpg", alt: "Brochure : nos domaines d’activités" },
                { src: "/images/brochures/brochure-services.jpg", alt: "Brochure : nos services" },
              ].map((b, i) => (
                <a
                  key={b.src}
                  href={b.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-reveal
                  style={{ "--d": `${i * 140}ms` } as React.CSSProperties}
                  className="group relative block aspect-[2/3] overflow-hidden rounded-2xl ring-1 ring-white/10"
                >
                  <Image src={b.src} alt={b.alt} fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-x-3 bottom-3 rounded-full bg-forest-950/80 py-2 text-center text-xs font-semibold opacity-0 backdrop-blur transition group-hover:opacity-100">
                    Agrandir
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
