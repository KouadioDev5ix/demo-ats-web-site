"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50">
      {/* Barre d'infos */}
      <div className="hidden bg-forest-950 text-xs text-white/70 md:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-5">
          <p>
            Siège : {site.headOffice} · Agence : {site.agency.city}
          </p>
          <div className="flex items-center gap-5">
            <a href={`tel:${site.phones[0].tel}`} className="flex items-center gap-1.5 hover:text-gold-300">
              <Phone className="h-3.5 w-3.5" /> {site.phones[0].label}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-gold-300">
              <Mail className="h-3.5 w-3.5" /> {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-b border-forest-900/10 bg-cream/90 backdrop-blur-md">
        <span
          aria-hidden="true"
          className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-forest-600 to-gold-500"
        />
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Logo Agri-Topo Services"
              width={48}
              height={48}
              priority
              className="h-12 w-12 rounded-full"
            />
            <div className="leading-tight">
              <p className="font-display text-lg font-semibold text-forest-900">Agri-Topo Services</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">SARL · ATS</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive(item.href)
                    ? "bg-forest-700 text-white"
                    : "text-forest-900/75 hover:bg-forest-50 hover:text-forest-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/devis"
            className="hidden items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-forest-950 transition hover:bg-gold-400 lg:inline-flex"
          >
            Demander un devis
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            className="rounded-lg p-2 text-forest-900 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-forest-900/10 bg-cream lg:hidden">
            <nav className="mx-auto flex max-w-6xl flex-col px-5 py-4">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-3 font-medium ${
                    isActive(item.href) ? "bg-forest-700 text-white" : "text-forest-900 hover:bg-forest-50"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/devis"
                className="mt-3 inline-flex items-center justify-center rounded-full bg-gold-500 px-5 py-3 font-bold text-forest-950"
              >
                Demander un devis
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
