import { Briefcase, CheckCircle2, Clock, Layers, MessageCircle, RefreshCw } from 'lucide-react';
import { buildPackageWhatsAppUrl } from '../../utils/contactLinks';

export function PricingCard({ plan, layout = 'vertical', className = '' }) {
  const waUrl = buildPackageWhatsAppUrl({
    packageName: `${plan.categoryLabel} – ${plan.name}`,
    startingPrice: plan.price,
    category: plan.categoryLabel,
  });

  if (layout === 'horizontal') {
    return (
      <article
        className={`rounded-[10px] card-pad bg-white border transition-all grid grid-cols-1 lg:grid-cols-12 gap-6 items-start ${
          plan.popular
            ? 'border-[#0070F3] ring-1 ring-[#0070F3]/20 shadow-sm'
            : 'border-[#DFDDD6] hover:border-[#0070F3]'
        } ${className}`}
      >
        <div className="lg:col-span-4">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#64646C]">
              {plan.categoryLabel}
            </span>
            {plan.badge && (
              <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-[10px] bg-[#EFF6FF] text-[#0070F3] border border-[#BFDBFE]">
                {plan.badge}
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold text-[#0A0A0C] mb-1">{plan.name}</h3>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0C] mb-2">
            {plan.price}
          </div>
          <p className="text-xs sm:text-sm text-[#64646C] leading-relaxed">{plan.tagline}</p>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className="px-3 py-2 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6]">
              <span className="text-[#64646C] block">Intended For</span>
              <strong className="text-[#0A0A0C]">{plan.idealFor}</strong>
            </div>
            <div className="px-3 py-2 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6]">
              <span className="text-[#64646C] block">Scope &amp; Revisions</span>
              <strong className="text-[#0A0A0C]">{plan.scopeSummary} &bull; {plan.revisions}</strong>
            </div>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {plan.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-xs text-[#3F3F46]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-0.5" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 flex flex-col justify-between gap-3 h-full">
          <div className="text-xs text-[#64646C] bg-[#F4F3EF] border border-[#DFDDD6] rounded-[10px] p-3">
            <strong className="text-[#0A0A0C] block mb-0.5">Exclusions:</strong>
            <span>{plan.excludedNote}</span>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full min-h-[44px] px-4 rounded-[10px] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors ${
              plan.popular
                ? 'bg-[#0070F3] hover:bg-[#0A0A0C] text-white'
                : 'bg-[#F4F3EF] hover:bg-[#0A0A0C] text-[#0A0A0C] hover:text-white border border-[#DFDDD6]'
            }`}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Get This Package</span>
          </a>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`min-w-0 rounded-[10px] card-pad flex flex-col justify-between bg-white border transition-all ${
        plan.popular
          ? 'border-[#0070F3] ring-1 ring-[#0070F3]/20 shadow-md'
          : 'border-[#DFDDD6] hover:border-[#0070F3] hover:shadow-md'
      } ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3 min-h-[24px]">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#64646C]">
            {plan.categoryLabel}
          </span>
          {plan.badge && (
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-[10px] bg-[#EFF6FF] text-[#0070F3] border border-[#BFDBFE]">
              {plan.badge}
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold text-[#0A0A0C] mb-1.5">{plan.name}</h3>
        <p className="text-xs sm:text-sm text-[#64646C] leading-relaxed mb-5">
          {plan.tagline}
        </p>

        <div className="pb-5 mb-5 border-b border-[#DFDDD6]">
          <div className="text-xs font-medium text-[#64646C] mb-0.5">{plan.period}</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0C] tracking-tight">
            {plan.price}
          </div>
        </div>

        <div className="space-y-2 mb-5 text-xs">
          {plan.idealFor && (
            <div className="flex items-start gap-2 px-3 py-2 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6] text-[#3F3F46]">
              <Briefcase className="w-3.5 h-3.5 text-[#0A0A0C] shrink-0 mt-0.5" />
              <span>
                Customer: <strong className="text-[#0A0A0C]">{plan.idealFor}</strong>
              </span>
            </div>
          )}
          {plan.scopeSummary && (
            <div className="flex items-start gap-2 px-3 py-2 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6] text-[#3F3F46]">
              <Layers className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-0.5" />
              <span>
                Scope: <strong className="text-[#0A0A0C]">{plan.scopeSummary}</strong>
              </span>
            </div>
          )}
          {plan.revisions && (
            <div className="flex items-start gap-2 px-3 py-2 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6] text-[#3F3F46]">
              <RefreshCw className="w-3.5 h-3.5 text-[#0A0A0C] shrink-0 mt-0.5" />
              <span>
                Revisions: <strong className="text-[#0A0A0C]">{plan.revisions}</strong>
              </span>
            </div>
          )}
          {plan.deliveryExpectation && (
            <div className="flex items-start gap-2 px-3 py-2 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6] text-[#3F3F46]">
              <Clock className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-0.5" />
              <span>
                Timeline: <strong className="text-[#0A0A0C]">{plan.deliveryExpectation}</strong>
              </span>
            </div>
          )}
        </div>

        <div className="mb-6">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#64646C] block mb-3">
            Included Features
          </span>
          <ul className="space-y-2.5">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3F3F46]">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-4 mt-auto border-t border-[#DFDDD6] flex flex-col gap-2.5">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get ${plan.name} package via WhatsApp`}
          className={`w-full min-h-[44px] px-4 rounded-[10px] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors ${
            plan.popular
              ? 'bg-[#0070F3] hover:bg-[#0A0A0C] text-white'
              : 'bg-[#F4F3EF] hover:bg-[#0A0A0C] text-[#0A0A0C] hover:text-white border border-[#DFDDD6]'
          }`}
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Get This Package</span>
        </a>

        <p className="text-[11px] text-[#64646C] text-center">{plan.excludedNote}</p>
      </div>
    </article>
  );
}
