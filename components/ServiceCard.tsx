import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/site";

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  return (
    <div data-reveal style={{ "--d": `${(index % 3) * 110}ms` } as React.CSSProperties} className="flex">
      <Link
        href={`/services/${service.slug}`}
        className="group flex w-full flex-col overflow-hidden rounded-3xl border border-forest-900/10 bg-white transition duration-300 hover:-translate-y-1 hover:border-gold-400/60 hover:shadow-2xl hover:shadow-forest-900/10"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-forest-950/70 via-forest-950/10 to-transparent" />
          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 font-display text-sm font-semibold text-forest-800 backdrop-blur">
            {service.number}
          </span>
          {service.badge && (
            <span className="absolute right-5 top-5 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-forest-950">
              {service.badge}
            </span>
          )}
          <span className="absolute -bottom-6 left-6 grid h-14 w-14 place-items-center rounded-2xl bg-forest-700 text-gold-300 shadow-lg ring-4 ring-white transition group-hover:bg-gold-500 group-hover:text-forest-950">
            <Icon className="h-7 w-7" strokeWidth={1.75} />
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6 pt-10">
          <h3 className="font-display text-2xl font-semibold text-forest-950">{service.title}</h3>
          <p className="mt-3 flex-1 leading-relaxed text-forest-900/65">{service.excerpt}</p>
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-forest-700 transition group-hover:text-gold-600">
            Découvrir le service
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </div>
  );
}
