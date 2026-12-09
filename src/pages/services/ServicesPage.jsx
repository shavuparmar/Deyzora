import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, CheckCircle2 } from 'lucide-react';
import SeoHead from '../../components/common/SeoHead';
import { services as allServices, servicePillars } from '../../data/services';
import { ServiceCard } from '../../components/cards/ServiceCard';
import ContactCTA from '../../components/sections/ContactCTA';

const serviceCategories = [
  { id: 'all', label: `All Services (${allServices.length})` },
  { id: 'Website Development', label: 'Website Development' },
  { id: 'Digital Marketing', label: 'Digital Marketing' },
  { id: 'AI Creative Studio', label: 'AI Creative Studio' },
  { id: 'Graphic Design & Branding', label: 'Graphic Design & Branding' },
  { id: 'Business & Technology Solutions', label: 'Business & Tech Solutions' },
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    return allServices.filter((s) => {
      const matchesCat = activeCategory === 'all' || s.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="bg-white text-[#27272A] min-h-screen">
      <SeoHead
        title="Website Development, Digital Marketing & AI Creative Services | Deyzora Infotech"
        description="Full agency service catalog: custom website development, WordPress, Shopify stores, SEO, Facebook/Instagram & Google Ads, AI Creative Studio, branding, and maintenance."
        path="/services"
        keywords="Website Development Services, WordPress Development Services, Shopify Website Development, Digital Marketing Agency in India, SEO Services, Social Media Marketing, Graphic Design Services"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
      />

      {/* Services Hero */}
      <section className="section-space studio-obsidian text-white border-b border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-widest bg-[#0070F3] text-white mb-4">
                5 Core Service Pillars
              </span>
              <h1 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-5">
                DIGITAL{' '}
                <span className="font-editorial lowercase font-normal text-[#50E3C2]">
                  services
                </span>
                .
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 max-w-[62ch] leading-relaxed">
                Digital Development, Digital Marketing, AI Creative Studio, Design &amp; Branding, and Ongoing Technical Support designed to grow ambitious businesses.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                to="/ai-creative-studio"
                className="min-h-[46px] px-5 rounded-[10px] bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center transition-colors"
              >
                AI Creative Studio
              </Link>
              <Link
                to="/pricing"
                className="min-h-[46px] px-5 rounded-[10px] bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>View Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 5-Pillar Capabilities Breakdown */}
      <section className="section-space bg-white border-b border-[#DFDDD6]">
        <div className="site-container">
          <div className="max-w-2xl mb-10">
            <h2 className="text-fluid-h2 font-bold text-[#0A0A0C] mb-2">
              Service Disciplines Breakdown
            </h2>
            <p className="text-sm sm:text-base text-[#64646C]">
              Every capability inside our five core service pillars, organized cleanly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicePillars.map((pillar) => (
              <div
                key={pillar.id}
                className="p-6 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6] flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-[#0070F3] block mb-2">
                    {pillar.code}
                  </span>
                  <h3 className="text-xl font-bold text-[#0A0A0C] mb-2">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-[#64646C] mb-5 leading-relaxed">
                    {pillar.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {pillar.items.map((item) => (
                      <li key={item} className="text-xs sm:text-sm text-[#3F3F46] flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCategory(pillar.title)}
                  className="text-xs font-semibold text-[#0070F3] hover:text-[#0A0A0C] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Filter {pillar.title} cards below</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters & Detailed Individual Services Grid */}
      <section className="section-space bg-[#F4F3EF]">
        <div className="site-container">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
            <div className="flex items-center flex-wrap gap-2">
              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#0A0A0C] text-white'
                      : 'bg-white text-[#64646C] hover:text-[#0A0A0C] border border-[#DFDDD6]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[#64646C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search services"
                className="w-full min-h-[42px] pl-10 pr-4 rounded-[10px] bg-white border border-[#DFDDD6] text-sm text-[#0A0A0C] placeholder-[#64646C] focus:outline-none focus:border-[#0070F3]"
              />
            </div>
          </div>

          {filteredServices.length === 0 ? (
            <div className="text-center py-14 p-6 rounded-[10px] bg-white border border-[#DFDDD6] max-w-md mx-auto">
              <p className="text-[#64646C] text-sm mb-3">No services match your search filter.</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-[#0070F3] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
              {filteredServices.map((service, idx) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={idx}
                  showPricing
                  className="bg-white"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
