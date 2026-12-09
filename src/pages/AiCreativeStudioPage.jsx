import { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import { aiStudioCategories, aiStudioWorkflow } from '../data/aiStudio';
import { buildPackageWhatsAppUrl } from '../utils/contactLinks';
import { Container } from '../components/ui/Container';
import ContactCTA from '../components/sections/ContactCTA';
import { RevealBlock } from '../components/common/MotionPrimitives';

export default function AiCreativeStudioPage() {
  const [selectedId, setSelectedId] = useState(aiStudioCategories[0].id);
  const current =
    aiStudioCategories.find((c) => c.id === selectedId) || aiStudioCategories[0];

  return (
    <div className="bg-[#F4F3EF] text-[#1E1E22] min-h-screen">
      <SeoHead
        title="AI Creative Studio | Product Photography, Ad Campaigns & Content | Deyzora Infotech"
        description="Signature AI Creative Studio combining commercial art direction, retouching, and generative workflows for AI product photography, fashion & lifestyle campaigns, posters, and video concepts."
        path="/ai-creative-studio"
        keywords="AI Image Creation Services, AI Content Creation, AI Product Photography, AI Advertising Creatives, AI Brand Campaigns"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'AI Creative Studio', path: '/ai-creative-studio' },
        ]}
        serviceSchema={{
          name: 'Deyzora AI Creative Studio',
          description:
            'Commercial AI product photography, fashion campaigns, advertising artwork, promotional posters, and short-form video concepts.',
          category: 'AI Creative Studio',
        }}
      />

      {/* Flagship Studio Obsidian Header */}
      <section className="section-space studio-obsidian text-white border-b border-white/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-widest bg-[#0070F3] text-white mb-5">
                <Sparkles className="w-3.5 h-3.5" /> Signature Creative Production
              </span>
              <h1 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-6">
                COMMERCIAL{' '}
                <span className="font-editorial lowercase font-normal text-[#50E3C2]">
                  visuals
                </span>{' '}
                REIMAGINED.
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 max-w-[54ch] leading-relaxed mb-8">
                Art-directed AI product photography, editorial fashion &amp; lifestyle shoots, product advertising, and campaign visual worlds curated carefully by real human designers.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <a
                  href={buildPackageWhatsAppUrl({
                    packageName: 'AI Creative Studio Campaign',
                    category: 'AI Creative Studio',
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[52px] px-7 rounded-[10px] bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Let&apos;s Create Something Extraordinary.</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#studio-gallery"
                  className="min-h-[52px] px-7 rounded-[10px] bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm inline-flex items-center justify-center transition-colors"
                >
                  Explore Studio Gallery
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] rounded-[10px] overflow-hidden border border-white/15">
                <img
                  src="/images/studio/product-serum.jpg"
                  alt="AI Product Photography Staging Bottle"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/5] rounded-[10px] overflow-hidden border border-white/15 translate-y-6">
                <img
                  src="/images/studio/fashion-editorial.jpg"
                  alt="Editorial Fashion Lifestyle Campaign Shoot"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Interactive Real Imagery Exhibition Stage */}
      <section id="studio-gallery" className="section-space bg-white border-b border-[#DFDDD6]">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0070F3] block mb-2">
              Commercial Studio Gallery
            </span>
            <h2 className="text-fluid-h1 font-bold text-[#0A0A0C] mb-3">
              Seven Creative Production Tracks
            </h2>
            <p className="text-sm sm:text-base text-[#55555E]">
              Inspect each discipline—every deliverable is shaped for real e-commerce conversions, advertising campaigns, and brand consistency.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[#DFDDD6]">
            {aiStudioCategories.map((cat) => {
              const active = cat.id === selectedId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedId(cat.id)}
                  className={`min-h-[42px] px-4 py-2 rounded-[10px] text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0A0A0C] text-white border-[#0A0A0C]'
                      : 'bg-[#F4F3EF] text-[#55555E] border-[#DFDDD6] hover:border-[#0070F3] hover:text-[#0A0A0C]'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>

          {/* Interactive Selected Visual Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
            <div className="lg:col-span-7 relative overflow-hidden rounded-[10px] bg-[#0A0A0C] border border-[#DFDDD6] aspect-[16/10]">
              <img
                src={current.image}
                alt={current.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-white">
                <span className="text-[#50E3C2]">{current.specimenLabel}</span>
                <span>{current.code}</span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-mono font-bold text-[#0070F3] uppercase tracking-wider block mb-2">
                  {current.code} &bull; {current.specimenLabel}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0A0A0C] mb-2">
                  {current.title}
                </h3>
                <p className="text-sm font-semibold text-[#1E1E22] mb-3">
                  {current.tagline}
                </p>
                <p className="text-sm text-[#55555E] leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#DFDDD6]">
                {current.deliverables.map((del) => (
                  <div
                    key={del}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#0A0A0C]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>

              <a
                href={buildPackageWhatsAppUrl({
                  packageName: `AI Creative Studio – ${current.title}`,
                  category: 'AI Creative Studio',
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-6 rounded-[10px] bg-[#0070F3] hover:bg-[#0A0A0C] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Let&apos;s Create Something Extraordinary.</span>
              </a>
            </div>
          </div>

          {/* Varied Proportions Exhibition Masonry of Real Artwork */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-start">
            {aiStudioCategories.slice(0, 4).map((item, idx) => (
              <RevealBlock
                key={item.id}
                delay={idx * 0.06}
                className={idx % 2 === 0 ? 'lg:col-span-5' : 'lg:col-span-7'}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="group w-full text-left cursor-pointer"
                >
                  <div
                    className={`relative overflow-hidden rounded-[10px] bg-[#0A0A0C] border border-[#DFDDD6] ${
                      idx % 2 === 0 ? 'aspect-[4/5]' : 'aspect-[16/10]'
                    } mb-3`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-base font-bold text-[#0A0A0C] group-hover:text-[#0070F3] transition-colors">
                      {item.title}
                    </h4>
                    <span className="text-xs font-mono text-[#787882]">{item.code}</span>
                  </div>
                </button>
              </RevealBlock>
            ))}
          </div>
        </Container>
      </section>

      {/* Open Process Strip */}
      <section className="section-space bg-[#F4F3EF]">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0070F3]">
              Studio Direction Pipeline
            </span>
            <h2 className="text-fluid-h2 font-bold text-[#0A0A0C] mt-1">
              Human Art Direction At Every Step
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {aiStudioWorkflow.map((w) => (
              <div key={w.step} className="border-t-2 border-[#0A0A0C] pt-5">
                <span className="text-lg font-mono font-bold text-[#0070F3] block mb-2">
                  {w.step}
                </span>
                <h3 className="text-base font-bold text-[#0A0A0C] mb-2">{w.title}</h3>
                <p className="text-xs sm:text-sm text-[#55555E] leading-relaxed">{w.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </div>
  );
}
