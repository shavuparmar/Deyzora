import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { RevealBlock } from '../common/MotionPrimitives';

const expertiseChapters = [
  {
    id: 'development',
    code: '01',
    title: 'Digital Development',
    shortNote: 'Custom Web, React, WordPress & Shopify',
    headline: 'Performant Websites & Commerce Stores Engineered Mobile-First.',
    description:
      'From bespoke React experiences and crisp business landing pages to easy-to-edit WordPress websites and Shopify e-commerce stores.',
    subServices: [
      'Custom website development',
      'Business websites & Landing pages',
      'React-based websites',
      'WordPress & Shopify stores',
      'E-commerce & Website redesign',
      'Performance & speed tuning',
    ],
    visualImage: '/images/studio/brand-sculpture.jpg',
    visualCaption: 'Custom Architecture / 320px–4K Responsive',
    link: '/services/website-development',
  },
  {
    id: 'marketing',
    code: '02',
    title: 'Digital Marketing',
    shortNote: 'SEO, Meta Ads, Google Ads & Lead Growth',
    headline: 'Search Visibility & Targeted Paid Acquisition Aligned to Revenue.',
    description:
      'We connect technical SEO hygiene, high-intent Google Search ads, Facebook & Instagram campaigns, and strategic messaging into one measurable funnel.',
    subServices: [
      'SEO & search visibility',
      'Social media marketing & management',
      'Google Ads & Meta Ads',
      'Content marketing & strategy',
      'Lead generation campaigns',
      'Brand awareness growth',
    ],
    visualImage: '/images/studio/tech-headphones.jpg',
    visualCaption: 'Performance Campaigns / Search & Paid Social',
    link: '/services/social-media-marketing',
  },
  {
    id: 'ai-studio',
    code: '03',
    title: 'AI Creative Studio',
    shortNote: 'Product Staging, Ads, Video & Brand Visuals',
    headline: 'Commercial Studio Aesthetics At Modern Production Speed.',
    description:
      'Art-directed AI product photography, campaign visuals, launch posters, and short-form reel concepts curated by real human designers.',
    subServices: [
      'AI image creation & product photography',
      'AI advertising creatives & posters',
      'AI social media content',
      'AI video concepts & storytelling',
      'AI-assisted content production',
      'AI-powered brand campaigns',
    ],
    visualImage: '/images/studio/product-serum.jpg',
    visualCaption: 'Studio Direction / Commercial Visual Production',
    link: '/ai-creative-studio',
  },
  {
    id: 'branding',
    code: '04',
    title: 'Design & Branding',
    shortNote: 'Logos, Identities, Banners & Collateral',
    headline: 'Cohesive Visual Languages Built For Instant Recognition.',
    description:
      'Clean geometric logo marks, scalable color and typography tokens, promotional brochures, social visuals, and print/digital design systems.',
    subServices: [
      'Logo design & geometric marks',
      'Full visual brand identity',
      'Graphic design & brochures',
      'Social media creatives',
      'Marketing banners & flyers',
      'Visual communication kits',
    ],
    visualImage: '/images/studio/fashion-editorial.jpg',
    visualCaption: 'Editorial Direction / Visual Identity Systems',
    link: '/services/logo-and-branding',
  },
  {
    id: 'support',
    code: '05',
    title: 'Digital Support & Optimization',
    shortNote: 'Maintenance, Audits, Speed & Consulting',
    headline: 'Keep Live Websites Healthy, Fast, Secure & Continuously Improving.',
    description:
      'Routine updates, Core Web Vitals optimization, UI/UX refinements, technical SEO audits, and practical consulting for growing companies.',
    subServices: [
      'Website maintenance & content edits',
      'Comprehensive website & SEO audits',
      'Website speed optimization',
      'UI/UX conversion improvements',
      'Technical consulting & troubleshooting',
      'Backup & uptime hygiene',
    ],
    visualImage: '/images/studio/tech-headphones.jpg',
    visualCaption: 'Continuity Desk / Speed & Technical Care',
    link: '/services/website-maintenance',
  },
];

export default function ExpertiseShowcase() {
  const [activeId, setActiveId] = useState('development');
  const current =
    expertiseChapters.find((item) => item.id === activeId) || expertiseChapters[0];

  return (
    <section
      id="our-expertise"
      className="section-space bg-[#F4F3EF] border-b border-[#DFDDD6] scroll-mt-20"
    >
      <div className="site-container">
        <RevealBlock>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#0070F3] block mb-3">
                03 &mdash; Our Expertise
              </span>
              <h2 className="text-fluid-h1 font-bold text-[#0A0A0C]">
                Interactive Capabilities Explorer.
              </h2>
            </div>

            <Link
              to="/services"
              className="text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold text-[#0A0A0C] hover:text-[#0070F3] inline-flex items-center gap-2 transition-colors"
            >
              <span>Full 5-Pillar Service Directory</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Interactive Open Typographic Selector */}
          <div className="lg:col-span-6 divide-y divide-[#DFDDD6] border-y border-[#DFDDD6]">
            {expertiseChapters.map((chap) => {
              const active = chap.id === activeId;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setActiveId(chap.id)}
                  className="w-full py-5 sm:py-6 text-left flex items-center justify-between gap-4 group cursor-pointer transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span
                        className={`text-xs font-mono font-bold ${
                          active ? 'text-[#0070F3]' : 'text-[#787882]'
                        }`}
                      >
                        {chap.code}
                      </span>
                      <h3
                        className={`text-xl sm:text-2xl lg:text-3xl font-bold transition-colors truncate ${
                          active
                            ? 'text-[#0A0A0C]'
                            : 'text-[#787882] group-hover:text-[#0A0A0C]'
                        }`}
                      >
                        {chap.title}
                      </h3>
                    </div>
                    <p
                      className={`text-xs sm:text-sm pl-7 ${
                        active ? 'text-[#0070F3] font-medium' : 'text-[#787882]'
                      }`}
                    >
                      {chap.shortNote}
                    </p>
                  </div>

                  <span
                    className={`w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0 transition-all ${
                      active
                        ? 'bg-[#0070F3] text-white'
                        : 'bg-white border border-[#DFDDD6] text-[#55555E] group-hover:border-[#0A0A0C]'
                    }`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Live Composition Stage */}
          <div className="lg:col-span-6 bg-[#0A0A0C] text-white rounded-[10px] overflow-hidden border border-[#1E1E22]">
            <div className="aspect-[16/9] relative overflow-hidden bg-[#141417]">
              <img
                src={current.visualImage}
                alt={current.visualCaption}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono text-zinc-300">
                <span className="text-[#50E3C2]">{current.visualCaption}</span>
                <span>{current.code} / 05</span>
              </div>
            </div>

            <div className="card-pad space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {current.headline}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {current.subServices.map((srv) => (
                  <div
                    key={srv}
                    className="flex items-start gap-2 text-xs text-zinc-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#50E3C2] shrink-0 mt-0.5" />
                    <span>{srv}</span>
                  </div>
                ))}
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={current.link}
                  className="min-h-[44px] px-5 rounded-[10px] bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <span>Explore {current.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#contact-enquiry"
                  className="text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-[#50E3C2]"
                >
                  Request Quotation &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
