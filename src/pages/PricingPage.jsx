import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import {
  CheckCircle2,
  XCircle,
  PlusCircle,
  MessageCircle,
  ArrowRight,
  Info,
  Layers,
} from 'lucide-react';
import {
  pricingCategories,
  pricingPlans,
  designBrandingPricing,
  maintenanceSupportPricing,
  pricingProfitabilityRules,
  packageComparisonRows,
} from '../data/pricing';
import { buildPackageWhatsAppUrl } from '../utils/contactLinks';
import { PricingCard } from '../components/cards/PricingCard';
import CustomBudgetSection from '../components/sections/CustomBudgetSection';

export default function PricingPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [mobileCompareTab, setMobileCompareTab] = useState('business');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [location.hash]);

  const websitePlans = pricingPlans.filter((p) => p.category === 'website');
  const wordpressPlans = pricingPlans.filter((p) => p.category === 'wordpress');
  const shopifyPlans = pricingPlans.filter((p) => p.category === 'shopify');

  const showCategory = (cat) => activeCategory === 'all' || activeCategory === cat;

  const mobileCompareColumns = [
    { id: 'starter', label: 'Starter (₹1,499)' },
    { id: 'business', label: 'Business (₹2,499)' },
    { id: 'professional', label: 'Professional (₹4,999)' },
    { id: 'wordpress', label: 'WordPress' },
    { id: 'shopify', label: 'Shopify' },
  ];

  const filterTabs = [{ id: 'all', name: 'All Categories' }, ...pricingCategories];

  return (
    <div className="bg-[#F4F3EF] text-[#0A0A0C] min-h-screen">
      <SeoHead
        title="Pricing & Packages | Websites, WordPress & Shopify | Deyzora Infotech"
        description="Transparent starting packages in INR for Website Development, WordPress, Shopify stores, Graphic Design, Maintenance & Budget Solutions by Deyzora Infotech."
        path="/pricing"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing' },
        ]}
      />

      {/* Page Header */}
      <section className="section-space studio-obsidian text-white border-b border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-widest bg-[#0070F3] text-white mb-4">
                Standard Pricing
              </span>
              <h1 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-5">
                TRANSPARENT{' '}
                <span className="font-editorial lowercase font-normal text-[#50E3C2]">
                  pricing
                </span>
                .
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 max-w-[60ch] leading-relaxed">
                Simple Pricing. Clear Deliverables. Choose a starting package tailored to your project goals, or request a tailored custom quotation.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-start gap-2.5 px-4 py-3.5 rounded-[10px] bg-white/10 border border-white/15 text-xs sm:text-sm text-zinc-200">
                <Info className="w-4 h-4 text-[#50E3C2] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Starting Price Policy:</strong> All listed prices are starting prices in INR. Domain, hosting, Shopify subscriptions, and paid plugins are separate.
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2 mt-8 pt-6 border-t border-white/10">
            {filterTabs.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[40px] px-4 py-2 rounded-[10px] text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#0070F3] text-white'
                    : 'bg-white/10 text-zinc-200 hover:bg-white/20 border border-white/15'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Packages Sections */}
      <div className="site-container section-space space-y-16">
        {showCategory('website') && (
          <section id="website" className="scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0070F3]">
                  Category A
                </span>
                <h2 className="text-fluid-h2 font-bold text-[#0A0A0C] mt-1">
                  Website Development
                </h2>
              </div>
              <a
                href="#budget-solutions"
                className="text-xs sm:text-sm font-semibold text-[#0A0A0C] hover:text-[#0070F3] inline-flex items-center gap-1 shrink-0"
              >
                <span>Need a smaller budget?</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {websitePlans.map((plan) => (
                <PricingCard key={plan.id} plan={plan} />
              ))}
            </div>
          </section>
        )}

        {showCategory('wordpress') && (
          <section id="wordpress" className="scroll-mt-24 pt-8 border-t border-[#DFDDD6]">
            <div className="mb-8">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0070F3]">
                Category B
              </span>
              <h2 className="text-fluid-h2 font-bold text-[#0A0A0C] mt-1">
                WordPress Development
              </h2>
            </div>

            <div className="space-y-4">
              {wordpressPlans.map((plan) => (
                <PricingCard key={plan.id} plan={plan} layout="horizontal" />
              ))}
            </div>
          </section>
        )}

        {showCategory('shopify') && (
          <section id="shopify" className="scroll-mt-24 pt-8 border-t border-[#DFDDD6]">
            <div className="mb-6">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0070F3]">
                Category C
              </span>
              <h2 className="text-fluid-h2 font-bold text-[#0A0A0C] mt-1">
                Shopify Development
              </h2>
            </div>

            <div className="p-4 rounded-[10px] bg-white border border-[#DFDDD6] text-xs sm:text-sm text-[#0A0A0C] flex items-start gap-2.5 mb-8">
              <Info className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
              <span>
                <strong>Important:</strong> Shopify monthly subscription fees, paid themes, third-party apps, and transaction charges are NOT included in development pricing.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {shopifyPlans.map((plan) => (
                <PricingCard key={plan.id} plan={plan} />
              ))}
            </div>
          </section>
        )}

        {showCategory('design') && (
          <section id="design" className="scroll-mt-24 pt-8 border-t border-[#DFDDD6]">
            <div className="mb-8">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0070F3]">
                Category D
              </span>
              <h2 className="text-fluid-h2 font-bold text-[#0A0A0C] mt-1">
                Graphic Design &amp; Branding
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {designBrandingPricing.map((service) => {
                const waUrl = buildPackageWhatsAppUrl({
                  packageName: service.name,
                  startingPrice: service.price,
                  category: 'Graphic Design & Branding',
                });

                return (
                  <div
                    key={service.id}
                    className="studio-card card-pad bg-white border border-[#DFDDD6] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3 className="text-lg font-bold text-[#0A0A0C]">{service.name}</h3>
                        <span className="text-xs font-mono font-bold text-[#0070F3] bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-1 rounded-[10px] shrink-0">
                          {service.price}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#64646C] leading-relaxed mb-4">
                        {service.description}
                      </p>
                      <ul className="space-y-1.5 mb-5">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="text-xs text-[#3F3F46] flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[42px] px-4 rounded-[10px] bg-[#F4F3EF] hover:bg-[#0A0A0C] text-[#0A0A0C] hover:text-white border border-[#DFDDD6] font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{service.price === 'Request a Quote' ? 'Request a Quote' : 'Get This Package'}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {showCategory('maintenance') && (
          <section id="maintenance" className="scroll-mt-24 pt-8 border-t border-[#DFDDD6]">
            <div className="mb-8">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0070F3]">
                Category E
              </span>
              <h2 className="text-fluid-h2 font-bold text-[#0A0A0C] mt-1">
                Maintenance, SEO &amp; Custom Applications
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {maintenanceSupportPricing.map((service) => {
                const waUrl = buildPackageWhatsAppUrl({
                  packageName: service.name,
                  startingPrice: service.price,
                  category: 'Maintenance & Support',
                });

                return (
                  <div
                    key={service.id}
                    className="studio-card card-pad bg-white border border-[#DFDDD6] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="text-base font-bold text-[#0A0A0C]">{service.name}</h3>
                        <span className="text-[11px] font-mono font-bold text-[#0070F3] bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-1 rounded-[10px] shrink-0">
                          {service.price}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#64646C] leading-relaxed mb-4">
                        {service.description}
                      </p>
                      <ul className="space-y-1.5 mb-5">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="text-xs text-[#3F3F46] flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[42px] px-4 rounded-[10px] bg-[#F4F3EF] hover:bg-[#0A0A0C] text-[#0A0A0C] hover:text-white border border-[#DFDDD6] font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{service.price === 'Request a Quote' ? 'Request a Quote' : 'Get This Package'}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Scope, Exclusions & Paid Add-ons */}
        <section className="pt-8 border-t border-[#DFDDD6]">
          <div className="max-w-3xl mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0A0A0C] mb-2">
              Scope, Exclusions &amp; Paid Add-ons
            </h2>
            <p className="text-sm text-[#64646C]">
              Every package keeps one-time development pricing separate from recurring hosting, domain, and optional add-on costs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-[10px] card-pad bg-white border border-[#DFDDD6]">
              <h3 className="text-base font-bold text-[#0A0A0C] mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Included in the Package</span>
              </h3>
              <ul className="space-y-3">
                {pricingProfitabilityRules.included.map((item, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[#3F3F46] flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[10px] card-pad bg-white border border-[#DFDDD6]">
              <h3 className="text-base font-bold text-[#0A0A0C] mb-4 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>Not Included (Separate Costs)</span>
              </h3>
              <ul className="space-y-3">
                {pricingProfitabilityRules.notIncluded.map((item, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[#3F3F46] flex items-start gap-2.5 leading-relaxed">
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[10px] card-pad bg-white border border-[#DFDDD6]">
              <h3 className="text-base font-bold text-[#0A0A0C] mb-4 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-[#0070F3] shrink-0" />
                <span>Additional Paid Services</span>
              </h3>
              <ul className="space-y-3">
                {pricingProfitabilityRules.additionalServices.map((item, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[#3F3F46] flex items-start gap-2.5 leading-relaxed">
                    <PlusCircle className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Responsive Package Comparison Table */}
        <section className="pt-8 border-t border-[#DFDDD6]">
          <div className="mb-6">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0070F3] inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" /> Side-by-Side Overview
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0A0A0C] mt-1">
              Quick Package Comparison
            </h2>
          </div>

          <div className="hidden md:block overflow-x-auto rounded-[10px] border border-[#DFDDD6] bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0A0A0C] border-b border-white/10 text-xs font-bold text-white uppercase tracking-wider">
                  <th className="py-4 px-5">Feature</th>
                  <th className="py-4 px-5">Starter</th>
                  <th className="py-4 px-5">Business</th>
                  <th className="py-4 px-5">Professional</th>
                  <th className="py-4 px-5">WordPress</th>
                  <th className="py-4 px-5">Shopify</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFDDD6] text-xs lg:text-sm">
                {packageComparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F4F3EF] transition-colors">
                    <td className="py-4 px-5 font-semibold text-[#0A0A0C]">{row.feature}</td>
                    <td className="py-4 px-5 text-[#64646C]">{row.starter}</td>
                    <td className="py-4 px-5 text-[#64646C]">{row.business}</td>
                    <td className="py-4 px-5 text-[#64646C]">{row.professional}</td>
                    <td className="py-4 px-5 text-[#64646C]">{row.wordpress}</td>
                    <td className="py-4 px-5 text-[#64646C]">{row.shopify}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-4">
            <div className="flex flex-wrap gap-2">
              {mobileCompareColumns.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setMobileCompareTab(col.id)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-[10px] text-xs font-semibold border transition-colors cursor-pointer ${
                    mobileCompareTab === col.id
                      ? 'bg-[#0A0A0C] text-white border-[#0A0A0C]'
                      : 'bg-white text-[#64646C] border-[#DFDDD6]'
                  }`}
                >
                  {col.label}
                </button>
              ))}
            </div>

            <div className="rounded-[10px] border border-[#DFDDD6] bg-white divide-y divide-[#DFDDD6]">
              {packageComparisonRows.map((row) => (
                <div key={row.feature} className="p-3.5 flex items-center justify-between gap-4 text-xs">
                  <span className="font-semibold text-[#0A0A0C]">{row.feature}</span>
                  <span className="text-[#64646C] text-right font-medium">
                    {row[mobileCompareTab]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <CustomBudgetSection />
    </div>
  );
}
