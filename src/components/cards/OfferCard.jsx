import { CheckCircle2, Info, MessageCircle, XCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/contactLinks';

export function OfferCard({ offer }) {
  const waHref = buildWhatsAppUrl(offer.whatsappMessage);

  return (
    <article className="rounded-[10px] bg-white border border-[#E4E4E7] shadow-xs overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 bg-[#09090B] text-white card-pad flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              {offer.badge && (
                <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-[11px] font-bold uppercase tracking-wider bg-[#4F46E5] text-white">
                  {offer.badge}
                </span>
              )}
              {offer.validity && (
                <span className="text-[11px] text-zinc-300 font-mono">
                  {offer.validity}
                </span>
              )}
            </div>

            <p className="text-xs font-mono uppercase tracking-wider text-[#818CF8] mb-2">
              {offer.title}
            </p>

            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
              {offer.subtitle}
            </h3>

            <p className="text-sm text-zinc-300 leading-relaxed mb-6 max-w-[44ch]">
              {offer.description}
            </p>

            <div className="p-4 sm:p-5 rounded-[10px] bg-white/5 border border-white/10 mb-6">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {offer.priceLabel}
              </div>
              {offer.originalPrice && (
                <div className="text-xs text-zinc-300 mt-1">
                  {offer.originalPrice} &bull; Basic 5-page business site
                </div>
              )}
            </div>
          </div>

          <div>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] px-6 rounded-[10px] bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{offer.buttonText || 'Claim This Offer'}</span>
            </a>
            <p className="text-[11px] text-zinc-400 text-center mt-2.5">
              Opens WhatsApp (+91 9879001603) with your enquiry ready.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 card-pad flex flex-col justify-between gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-[10px] bg-[#FAFAFA] border border-[#E4E4E7]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#09090B] mb-3.5 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4F46E5] shrink-0" />
                <span>Included Under Offer</span>
              </h4>
              <ul className="space-y-2.5">
                {offer.features.map((feat) => (
                  <li
                    key={feat}
                    className="text-xs sm:text-sm text-[#27272A] flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-[10px] bg-rose-50/70 border border-rose-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-900 mb-3.5 flex items-center gap-2">
                <XCircle className="w-4 h-4 text-rose-700 shrink-0" />
                <span>Excluded (Not Included)</span>
              </h4>
              <ul className="space-y-2">
                {offer.exclusions.map((excl) => (
                  <li
                    key={excl}
                    className="text-xs sm:text-sm text-[#27272A] flex items-start gap-2"
                  >
                    <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-1" />
                    <span>{excl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {offer.terms && offer.terms.length > 0 && (
            <div className="p-4 sm:p-5 rounded-[10px] bg-[#F4F4F5] border border-[#E4E4E7]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#09090B] mb-2.5 flex items-center gap-2">
                <Info className="w-4 h-4 text-[#4F46E5] shrink-0" />
                <span>Offer Scope &amp; Eligibility</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-[#52525B]">
                {offer.terms.map((term) => (
                  <li key={term} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] shrink-0 mt-1.5" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
