import { Quote, Star } from "lucide-react";
import type { testimonials } from "@/lib/site";

type T = (typeof testimonials)[number];

export default function TestimonialCard({ t, index, featured = false }: { t: T; index: number; featured?: boolean }) {
  return (
    <div data-reveal style={{ "--d": `${(index % 3) * 130}ms` } as React.CSSProperties} className="flex">
      <figure
        className={`relative flex w-full flex-col rounded-3xl p-8 ${
          featured
            ? "bg-forest-800 text-white shadow-xl shadow-forest-900/20"
            : "border border-forest-900/10 bg-white"
        }`}
      >
        <div className="flex items-center justify-between">
          <Quote className={`h-9 w-9 ${featured ? "text-gold-400" : "text-gold-500"}`} />
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              featured ? "bg-white/10 text-gold-300" : "bg-forest-50 text-forest-700"
            }`}
          >
            {t.service}
          </span>
        </div>
        <div className="mt-5 flex gap-1">
          {Array.from({ length: 5 }).map((_, k) => (
            <Star key={k} className="h-4 w-4 fill-gold-500 text-gold-500" />
          ))}
        </div>
        <blockquote className={`mt-4 flex-1 leading-relaxed ${featured ? "text-white/85" : "text-forest-900/75"}`}>
          « {t.text} »
        </blockquote>
        <figcaption className="mt-7 flex items-center gap-3">
          <span
            className={`grid h-11 w-11 place-items-center rounded-full font-display font-semibold ${
              featured ? "bg-gold-500 text-forest-950" : "bg-forest-100 text-forest-800"
            }`}
          >
            {t.name.charAt(0)}
          </span>
          <span>
            <span className="block font-bold">{t.name}</span>
            <span className={`block text-sm ${featured ? "text-white/60" : "text-forest-900/55"}`}>{t.role}</span>
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
