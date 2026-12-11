import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, Phone, Users } from "lucide-react";
import { services, site, waLink } from "@/lib/site";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import CtaBand from "@/components/CtaBand";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.excerpt } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = service.icon;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        title={service.title}
        subtitle={service.excerpt}
        image={service.image}
        crumbs={[{ href: "/services", label: "Services" }, { label: service.title }]}
      />

      <section className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1fr_360px]">
          <div>
            <div data-reveal className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-forest-700 text-gold-300">
                <Icon className="h-8 w-8" strokeWidth={1.75} />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-600">Pôle {service.number}</p>
                {service.badge && <p className="font-semibold text-forest-700">{service.badge}</p>}
              </div>
            </div>
            <p data-reveal className="mt-8 text-xl leading-relaxed text-forest-900/75">
              {service.intro}
            </p>

            <h2 data-reveal className="mt-14 font-display text-3xl font-semibold">Nos prestations</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.prestations.map((p, i) => (
                <li
                  key={p}
                  data-reveal
                  style={{ "--d": `${(i % 2) * 100}ms` } as React.CSSProperties}
                  className="flex gap-3 rounded-2xl border border-forest-900/10 bg-white p-5"
                >
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest-600" />
                  <span className="font-medium">{p}</span>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-14 rounded-3xl bg-forest-50 p-8">
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6 text-forest-700" />
                <h2 className="font-display text-2xl font-semibold">Pour qui ?</h2>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.forWho.map((w) => (
                  <span key={w} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-forest-800 shadow-sm">
                    {w}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Encadré devis */}
          <aside className="lg:sticky lg:top-36 lg:self-start">
            <div data-reveal="right" className="overflow-hidden rounded-3xl bg-forest-900 text-white shadow-2xl shadow-forest-900/20">
              <div className="relative h-36">
                <Image src={service.image} alt="" fill sizes="360px" className="object-cover opacity-60" />
                <div className="absolute inset-0 bg-linear-to-t from-forest-900 to-transparent" />
              </div>
              <div className="p-7 pt-2">
                <p className="font-display text-2xl font-semibold">Un projet en {service.title.toLowerCase()} ?</p>
                <p className="mt-2 text-sm text-white/70">Devis gratuit et réponse rapide de notre équipe.</p>
                <a
                  href={waLink(`Bonjour Agri-Topo Services, je souhaite un devis pour : ${service.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3.5 font-bold text-forest-950 transition hover:brightness-105"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Devis sur WhatsApp
                </a>
                <Link
                  href="/devis"
                  className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3.5 font-semibold transition hover:bg-white/10"
                >
                  Formulaire de devis
                </Link>
                <div className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm">
                  {site.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-2 text-white/80 hover:text-gold-300">
                      <Phone className="h-4 w-4 text-gold-400" /> {p.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Autres services */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading eyebrow="Découvrir aussi" title="Nos autres services" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o, i) => {
              const OIcon = o.icon;
              return (
                <Link
                  key={o.slug}
                  href={`/services/${o.slug}`}
                  data-reveal
                  style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
                  className="group flex flex-col rounded-2xl border border-forest-900/10 bg-cream p-5 transition hover:-translate-y-1 hover:border-gold-400/60 hover:bg-white hover:shadow-lg"
                >
                  <OIcon className="h-7 w-7 text-forest-700" strokeWidth={1.75} />
                  <span className="mt-4 flex-1 font-semibold leading-snug">{o.title}</span>
                  <ArrowRight className="mt-4 h-4 w-4 text-gold-600 transition group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
