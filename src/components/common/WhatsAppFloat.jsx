import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "919103554208";
const DEFAULT_MESSAGE =
  "Hi Webhead Technologies, I would like to enquire about your AI Research, Training Programs, or Enterprise Solutions.";

const WhatsAppFloat = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    DEFAULT_MESSAGE
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Webhead Technologies on WhatsApp"
      className="group fixed bottom-5 left-5 z-[120] inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D] hover:shadow-[0_14px_32px_rgba(37,211,102,0.48)]"
    >
      <FaWhatsapp className="text-xl shrink-0" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
};

export default WhatsAppFloat;