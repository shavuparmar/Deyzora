import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LegalLayout from '../../components/layout/LegalLayout';
import { services } from '../../data/services';

export default function Sitemap() {
  const mainPages = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/services', label: 'Services' },
    { to: '/pricing', label: 'Pricing & Custom Budget' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/careers', label: 'Careers & BDE Guide' },
    { to: '/contact', label: 'Contact & Get a Quote' },
  ];

  const legalPages = [
    { to: '/privacy-policy', label: 'Privacy Policy' },
    { to: '/terms-and-conditions', label: 'Terms & Conditions' },
    { to: '/refund-policy', label: 'Refund Policy' },
    { to: '/cookie-policy', label: 'Cookie Policy' },
  ];

  return (
    <LegalLayout
      title="HTML Sitemap"
      description="Complete public page directory for Deyzora Infotech."
      canonicalPath="/sitemap"
      lastUpdated="December 2026"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-[10px] bg-[#FAFAFC] border border-[#E2E8F0] p-6">
          <h2 className="text-base font-bold text-[#0F1E36] mb-4 pb-2 border-b border-[#E2E8F0]">
            Main Pages
          </h2>
          <ul className="space-y-2.5 text-sm">
            {mainPages.map((page) => (
              <li key={page.to}>
                <Link
                  to={page.to}
                  className="text-[#475569] hover:text-[#C44572] inline-flex items-center gap-1.5 transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#0F1E36]" />
                  <span>{page.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[10px] bg-[#FAFAFC] border border-[#E2E8F0] p-6">
          <h2 className="text-base font-bold text-[#0F1E36] mb-4 pb-2 border-b border-[#E2E8F0]">
            Services ({services.length})
          </h2>
          <ul className="space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  to={`/services/${s.slug}`}
                  className="text-[#475569] hover:text-[#C44572] inline-flex items-center gap-1.5 transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#0F1E36]" />
                  <span>{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[10px] bg-[#FAFAFC] border border-[#E2E8F0] p-6">
          <h2 className="text-base font-bold text-[#0F1E36] mb-4 pb-2 border-b border-[#E2E8F0]">
            Legal &amp; Policies
          </h2>
          <ul className="space-y-2.5 text-sm">
            {legalPages.map((page) => (
              <li key={page.to}>
                <Link
                  to={page.to}
                  className="text-[#475569] hover:text-[#C44572] inline-flex items-center gap-1.5 transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#0F1E36]" />
                  <span>{page.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </LegalLayout>
  );
}
