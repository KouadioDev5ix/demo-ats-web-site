import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck, MapPin, Phone } from "lucide-react";
import {
  defaultWaMessage,
  realisations,
  services,
  site,
  strengths,
  testimonials,
  waLink,
} from "@/lib/site";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import CtaBand from "@/components/CtaBand";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const stats = [
  { value: "6", label: "pôles d’expertise" },
  { value: String(site.zones.length), label: "zones d’intervention" },
  { value: "RTK", label: "GPS, station totale & drone" },
  { value: "100 %", label: "devis gratuit" },
];

export default function Home() {
  return (
    <>
      {/* ---------- Bannière ---------- */}
      <section className="relative isolate flex min-h-[calc(100svh-7.5rem)] items-center overflow-hidden bg-forest-950 text-white">
        <Image
          src="/images/banner.jpg"
          alt="Vue aérienne de parcelles agricoles"
          fill
          priority
          sizes="100vw"
          className="ken-burns -z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-950/95 via-forest-950/80 to-forest-950/25" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-forest-950/80 to-transparent" />

        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <span className="hero-in inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white/5 px-4 py-1.5 text-sm text-gold-300 backdrop-blur">
            <MapPin className="h-4 w-4" />
            Abidjan · Yamoussoukro · Partout en Côte d’Ivoire
          </span>

          <h1
            style={{ "--d": "120ms" } as React.CSSProperties}
            className="hero-in mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Lire la terre,
            <br />
            <span className="italic text-gold-400">semer l’avenir.</span>
          </h1>

          <p
            style={{ "--d": "260ms" } as React.CSSProperties}
            className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-white/80"
          >
            Topographie, foncier, agriculture, BTP et traitement phytosanitaire
            : une seule équipe pour mesurer, sécuriser, aménager et valoriser
            vos terres.
          </p>

          <div
            style={{ "--d": "400ms" } as React.CSSProperties}
            className="hero-in mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/devis"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-4 font-bold text-forest-950 shadow-lg shadow-gold-500/20 transition hover:-translate-y-0.5 hover:bg-gold-400"
            >
              Demander un devis gratuit
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-4 font-semibold backdrop-blur transition hover:bg-white/15"
            >
              Découvrir nos services
            </Link>
          </div>

          <dl
            style={{ "--d": "560ms" } as React.CSSProperties}
            className="hero-in mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="bg-forest-950/40 px-5 py-4">
                <dt className="font-display text-2xl font-semibold text-gold-400">
                  {s.value}
                </dt>
                <dd className="mt-0.5 text-xs text-white/70">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Présentation ---------- */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
          <div data-reveal="left" className="relative mx-auto w-full max-w-sm">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-forest-950 shadow-2xl shadow-forest-900/20">
              <video
                src="/videos/ats-reel.mp4"
                poster="/images/realisations/tournee-6.jpg"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
                aria-label="Vidéo de présentation d’Agri-Topo Services"
                className="h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-forest-950/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                <span className="h-2 w-2 animate-pulse rounded-full bg-gold-400" />
                ATS en vidéo
              </span>
            </div>
            <div className="absolute -bottom-8 -right-4 w-56 rounded-2xl bg-white p-5 shadow-xl sm:-right-16">
              <p className="font-display text-4xl font-semibold text-forest-700">
                ATS
              </p>
              <p className="mt-1 text-sm text-forest-900/65">{site.baseline}</p>
            </div>
            <div className="absolute -left-4 -top-4 -z-10 h-40 w-40 rounded-[2rem] bg-gold-400/30" />
          </div>

          <div>
            <SectionHeading
              center={false}
              eyebrow="Qui sommes-nous"
              title="Une expertise de terrain au service de vos projets"
              text="Agri-Topo Services SARL réunit topographes, techniciens agricoles et spécialistes du foncier pour accompagner particuliers, entreprises et collectivités, de la mesure du terrain jusqu’à sa mise en valeur."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {strengths.map((s, i) => (
                <li
                  key={s.title}
                  data-reveal
                  style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
                  className="rounded-2xl border border-forest-900/10 bg-white p-5"
                >
                  <CircleCheck className="h-6 w-6 text-forest-600" />
                  <p className="mt-3 font-bold">{s.title}</p>
                  <p className="mt-1 text-sm text-forest-900/65">{s.text}</p>
                </li>
              ))}
            </ul>
            <Link
              href="/a-propos"
              data-reveal
              className="mt-8 inline-flex items-center gap-2 font-bold text-forest-700 hover:text-gold-600"
            >
              En savoir plus sur ATS <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Nos services"
            title="Six pôles d’expertise, une seule équipe"
            text="Du relevé topographique au traitement de vos cultures, nous couvrons l’ensemble de vos besoins."
          />
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Réalisations ---------- */}
      <section className="relative overflow-hidden bg-forest-950 py-24 text-white sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              light
              center={false}
              eyebrow="Sur le terrain"
              title="Nos dernières missions"
              text="Barrages hydro-agricoles, sécurisation foncière, agriculture durable : l’équipe ATS en action."
            />
            <Link
              href="/realisations"
              data-reveal
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-semibold transition hover:bg-white/10"
            >
              Toutes nos réalisations <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {realisations.slice(0, 3).map((r, i) => (
              <figure
                key={r.image}
                data-reveal
                style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
                className="group relative aspect-[4/5] overflow-hidden rounded-3xl"
              >
                <Image
                  src={r.image}
                  alt={r.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-forest-950 via-forest-950/30 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-6">
                  <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-forest-950">
                    {r.tag}
                  </span>
                  <p className="mt-3 font-display text-xl font-semibold">
                    {r.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Témoignages ---------- */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Témoignages"
            title="Ils nous ont confié leur terrain"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <TestimonialCard
                key={t.name}
                t={t}
                index={i}
                featured={i === 1}
              />
            ))}
          </div>
          <div data-reveal className="mt-10 text-center">
            <Link
              href="/temoignages"
              className="inline-flex items-center gap-2 font-bold text-forest-700 hover:text-gold-600"
            >
              Lire tous les témoignages <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Contact rapide ---------- */}
      <section className="bg-white pt-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3">
          {[
            {
              icon: Phone,
              title: "Appelez-nous",
              text: site.phones.map((p) => p.label).join(" · "),
              href: `tel:${site.phones[0].tel}`,
            },
            {
              icon: WhatsAppIcon,
              title: "Écrivez-nous sur WhatsApp",
              text: "Réponse rapide de notre équipe",
              href: waLink(defaultWaMessage),
              external: true,
            },
            {
              icon: MapPin,
              title: "Agence de Yamoussoukro",
              text: site.agency.address,
              href: "/contact",
            },
          ].map(({ icon: Icon, title, text, href, external }, i) => (
            <a
              key={title}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              data-reveal
              style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
              className="group flex items-start gap-4 rounded-3xl bg-cream p-6 transition hover:bg-forest-50"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest-700 text-white transition group-hover:bg-gold-500 group-hover:text-forest-950">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-bold">{title}</span>
                <span className="mt-1 block text-sm text-forest-900/65">
                  {text}
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <div className="bg-white">
        <CtaBand />
      </div>
    </>
  );
}
