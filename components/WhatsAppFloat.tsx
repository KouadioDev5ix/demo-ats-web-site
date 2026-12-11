import { defaultWaMessage, waLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink(defaultWaMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nous écrire sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-15 w-15 place-items-center rounded-full bg-whatsapp text-white shadow-xl shadow-black/20 transition hover:scale-105"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-30" />
      <WhatsAppIcon className="relative h-8 w-8" />
    </a>
  );
}
