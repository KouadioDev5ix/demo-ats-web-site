import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { href?: string; label: string };

export default function PageHero({
  title,
  subtitle,
  image,
  crumbs = [],
  position = "center",
}: {
  title: string;
  subtitle?: string;
  image: string;
  crumbs?: Crumb[];
  position?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 text-white">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="ken-burns -z-10 object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-950/95 via-forest-950/75 to-forest-950/30" />
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <nav aria-label="Fil d’Ariane" className="hero-in flex flex-wrap items-center gap-1 text-sm text-white/60">
          <Link href="/" className="hover:text-gold-300">Accueil</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="h-4 w-4" />
              {c.href ? (
                <Link href={c.href} className="hover:text-gold-300">{c.label}</Link>
              ) : (
                <span className="text-gold-300">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1
          style={{ "--d": "120ms" } as React.CSSProperties}
          className="hero-in mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl"
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{ "--d": "240ms" } as React.CSSProperties}
            className="hero-in mt-5 max-w-2xl text-lg leading-relaxed text-white/75"
          >
            {subtitle}
          </p>
        )}
        <div
          style={{ "--d": "360ms" } as React.CSSProperties}
          className="hero-in mt-8 h-1 w-20 rounded-full bg-gold-500"
        />
      </div>
    </section>
  );
}
