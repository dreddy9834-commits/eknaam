import { SiWhatsapp } from "react-icons/si";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919999999999"
      target="_blank"
      rel="noopener noreferrer"
      data-testid="button-whatsapp-sticky"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full px-4 py-3 text-white font-medium text-sm shadow-lg transition-transform md:rounded-full"
      style={{ backgroundColor: "#25D366", boxShadow: "0 4px 14px rgba(37,211,102,0.35)" }}
      aria-label="Contact on WhatsApp"
    >
      <SiWhatsapp className="w-5 h-5" />
      <span className="hidden md:inline">WhatsApp</span>
    </a>
  );
}
