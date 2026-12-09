import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/contactLinks';

export default function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Deyzora Infotech! I visited your website and would like to enquire about your services.'
  );

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Deyzora Infotech on WhatsApp"
      title="Chat on WhatsApp (+91 9879001603)"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs sm:text-sm px-3.5 sm:px-4 min-h-[46px] rounded-[10px] shadow-lg hover:shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E36] focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
