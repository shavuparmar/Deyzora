import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl } from '../../utils/contactLinks';

export default function ContactCTA() {
  return (
    <section className="section-space bg-white border-t border-[#DFDDD6]">
      <div className="site-container">
        <div className="rounded-[10px] studio-obsidian text-white p-7 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-widest bg-[#0070F3] text-white mb-3">
              Start Your Project
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight mb-2.5">
              We Build Digital Experiences That Move Businesses Forward.
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-[56ch]">
              Discuss your website, digital marketing strategy, or AI creative campaign directly with our studio.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <Link
              to="/#contact-enquiry"
              className="min-h-[48px] px-6 rounded-[10px] bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={buildWhatsAppUrl('Hello Deyzora Infotech! I would like to discuss a project.')}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-5 rounded-[10px] bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
