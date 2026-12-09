import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RevealBlock } from '../common/MotionPrimitives';

const marqueeItems = [
  'WEB ENGINEERING',
  'SHOPIFY STOREFRONTS',
  'DIGITAL MARKETING',
  'AI CREATIVE STUDIO',
  'WORDPRESS CMS',
  'TECHNICAL SEO',
  'BRAND IDENTITY',
];

export default function TrustIntroSection() {
  return (
    <section id="agency-intro" className="bg-[#0A0A0C] text-white border-b border-white/10 overflow-hidden">
      {/* Continuous Typographic Studio Marquee */}
      <div className="py-4 border-b border-white/10 bg-[#141417] select-none overflow-hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap gap-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-zinc-400 inline-flex items-center gap-6"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#0070F3]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* 01 — INTRODUCTION: Open Architectural Manifesto */}
      <div className="site-container section-space">
        <RevealBlock>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#50E3C2] block mb-4">
                01 &mdash; Introduction
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                More Than A Web Vendor.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <p className="text-2xl sm:text-4xl lg:text-[2.65rem] font-display font-bold leading-[1.15] tracking-tight text-white">
                Deyzora Infotech blends{' '}
                <span className="font-editorial text-[#50E3C2] font-normal">
                  craft engineering
                </span>
                , visual advertising, search growth, and AI-powered production for companies ready to stand apart.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-white/10 text-sm sm:text-base text-zinc-400 leading-relaxed">
                <p>
                  Operating from Surat, Gujarat, India for founders and growing businesses worldwide, we replace fragmented freelancers and generic templates with one cohesive creative and technical team.
                </p>
                <div className="space-y-5">
                  <p>
                    Whether you need a custom React platform, a high-converting Shopify store, technical SEO clarity, or commercial AI campaign imagery, every deliverable is scoped transparently.
                  </p>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider text-white hover:text-[#50E3C2] transition-colors"
                  >
                    <span>Read Our Studio Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
