"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { services, waLink } from "@/lib/site";

const field =
  "w-full rounded-xl border border-forest-900/15 bg-cream/60 px-4 py-3 text-forest-950 outline-none transition placeholder:text-forest-900/40 focus:border-forest-600 focus:bg-white focus:ring-4 focus:ring-forest-600/10";
const label = "mb-1.5 block text-sm font-semibold text-forest-900";

export default function QuoteForm() {
  const [form, setForm] = useState({
    nom: "",
    telephone: "",
    service: services[0].title,
    lieu: "",
    superficie: "",
    message: "",
  });

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const lines = [
      "Bonjour Agri-Topo Services,",
      "Je souhaite obtenir un devis.",
      "",
      `• Nom : ${form.nom}`,
      `• Téléphone : ${form.telephone}`,
      `• Service : ${form.service}`,
      `• Localisation du terrain : ${form.lieu}`,
      form.superficie ? `• Superficie : ${form.superficie}` : null,
      form.message ? `• Détails : ${form.message}` : null,
    ].filter((l): l is string => l !== null);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-7 shadow-2xl shadow-black/20 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className={label}>Nom complet</label>
          <input id="nom" required value={form.nom} onChange={set("nom")} placeholder="Ex. Kouassi Jean" className={field} />
        </div>
        <div>
          <label htmlFor="tel" className={label}>Téléphone</label>
          <input id="tel" type="tel" required value={form.telephone} onChange={set("telephone")} placeholder="07 00 00 00 00" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className={label}>Service souhaité</label>
          <select id="service" value={form.service} onChange={set("service")} className={field}>
            {services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
            <option>Autre / plusieurs services</option>
          </select>
        </div>
        <div>
          <label htmlFor="lieu" className={label}>Localisation du terrain</label>
          <input id="lieu" required value={form.lieu} onChange={set("lieu")} placeholder="Ville, quartier…" className={field} />
        </div>
        <div>
          <label htmlFor="sup" className={label}>
            Superficie <span className="font-normal text-forest-900/45">(facultatif)</span>
          </label>
          <input id="sup" value={form.superficie} onChange={set("superficie")} placeholder="Ex. 500 m², 2 ha" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="msg" className={label}>
            Votre projet <span className="font-normal text-forest-900/45">(facultatif)</span>
          </label>
          <textarea id="msg" rows={3} value={form.message} onChange={set("message")} placeholder="Quelques mots sur votre besoin…" className={`${field} resize-none`} />
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 font-bold text-forest-950 transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <Send className="h-5 w-5" />
        Envoyer ma demande sur WhatsApp
      </button>
      <p className="mt-3 text-center text-xs text-forest-900/50">
        WhatsApp s’ouvre avec votre message prérempli.
      </p>
    </form>
  );
}
