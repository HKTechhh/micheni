import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site-config";
import { waLink } from "@/lib/utils";

export default function WhatsAppFloat() {
  const message = `Hi Victor, I saw your website and would like to enquire about your services.`;
  return (
    <a
      href={waLink(site.whatsapp, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-xl shadow-emerald-500/30 transition hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden text-sm font-medium sm:inline">WhatsApp</span>
    </a>
  );
}
