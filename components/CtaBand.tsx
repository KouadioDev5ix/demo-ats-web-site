import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { defaultWaMessage, waLink } from "@/lib/site";
import TopoPattern from "./TopoPattern";
import WhatsAppIcon from "./WhatsAppIcon";

export default function CtaBand({
  title = "Un projet sur votre terrain ?",
  text = "Parlez-nous de votre besoin : nous revenons vers vous rapidement avec une proposition claire.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="px-5 py-20">
      <div
        data-reveal="zoom"
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-forest-800 px-8 py-14 text-white sm:px-14"
      >
        <TopoPattern className="topo-drift absolute inset-0 h-full w-full text-gold-400/15" />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
            <p className="mt-3 text-white/75">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/devis"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-4 font-bold text-forest-950 transition hover:-translate-y-0.5 hover:bg-gold-400"
            >
              Demander un devis
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href={waLink(defaultWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-4 font-semibold transition hover:bg-white/10"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
