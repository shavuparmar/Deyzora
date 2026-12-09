import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Cpu,
  Globe,
  Image as ImageIcon,
  LayoutTemplate,
  MessageCircle,
  Palette,
  PenTool,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
} from 'lucide-react';
import { buildPackageWhatsAppUrl } from '../../utils/contactLinks';

const iconMap = {
  LayoutTemplate,
  Building2,
  Sparkles,
  Globe,
  ShoppingBag,
  Store,
  RefreshCw,
  Palette,
  PenTool,
  Image: ImageIcon,
  ShieldCheck,
  Search,
  Cpu,
};

export function ServiceCard({
  service,
  index = 0,
  titleOverride,
  dark = false,
  className = '',
  showPricing = false,
}) {
  const IconComp = iconMap[service.icon] || LayoutTemplate;
  const num = String(index + 1).padStart(2, '0');
  const displayTitle = titleOverride || service.title;
  const waUrl = buildPackageWhatsAppUrl({
    packageName: displayTitle,
    startingPrice: showPricing ? service.pricing : undefined,
    category: service.category,
  });

  return (
    <article
      className={`rounded-[10px] border card-pad flex flex-col justify-between transition-all ${
        dark
          ? 'bg-[#111827] text-white border-[#191919] hover:border-[#7766E8]'
          : 'bg-white border-[#DCDCD6] hover:border-[#7766E8] hover:shadow-md'
      } ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span
              className={`text-xs font-mono font-bold px-2.5 py-1 rounded-[10px] ${
                dark
                  ? 'bg-[#7766E8] text-white'
                  : 'bg-[#F7F6F2] border border-[#DCDCD6] text-[#111827]'
              }`}
            >
              {num}
            </span>
            <span
              className={`text-[11px] font-semibold uppercase tracking-wider ${
                dark ? 'text-slate-300' : 'text-[#737373]'
              }`}
            >
              {service.category}
            </span>
          </div>

          <div
            className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 ${
              dark
                ? 'bg-white/10 text-[#DDA8B5]'
                : 'bg-[#EFEEFC] border border-[#7766E8]/25 text-[#7766E8]'
            }`}
          >
            <IconComp className="w-5 h-5" />
          </div>
        </div>

        <h3
          className={`text-lg sm:text-xl font-bold mb-2.5 ${
            dark ? 'text-white' : 'text-[#0F1E36]'
          }`}
        >
          {displayTitle}
        </h3>

        <p
          className={`text-xs sm:text-sm leading-relaxed ${
            dark ? 'text-slate-300' : 'text-[#475569]'
          }`}
        >
          {service.shortDescription}
        </p>

        {showPricing && service.pricing && (
          <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
            <span className="text-[#64748B]">Estimate</span>
            <span className="font-bold text-[#0F1E36]">{service.pricing}</span>
          </div>
        )}
      </div>

      <div
        className={`pt-4 mt-6 border-t flex flex-wrap items-center justify-between gap-3 ${
          dark ? 'border-white/15' : 'border-[#E2E8F0]'
        }`}
      >
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
            dark
              ? 'text-white hover:text-[#F3C6D6]'
              : 'text-[#0F1E36] hover:text-[#C44572]'
          }`}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Discuss This Service</span>
        </a>

        <Link
          to={`/services/${service.slug}`}
          className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
            dark
              ? 'text-slate-300 hover:text-white'
              : 'text-[#64748B] hover:text-[#0F1E36]'
          }`}
        >
          <span>Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
