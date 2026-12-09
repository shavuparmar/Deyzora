import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const artworkY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const cardFloatY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#F4F3EF] border-b border-[#DFDDD6] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div
        className="absolute inset-0 editorial-rule-grid pointer-events-none"
        aria-hidden="true"
      />

      <div className="site-container relative">
        {/* Top Studio Micro Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#DFDDD6] text-xs font-mono text-[#55555E]">
          <div className="flex items-center gap-2.5 text-[#0A0A0C] font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#0070F3]" />
            <span>DEYZORA INFOTECH &mdash; CREATIVE &amp; TECHNOLOGY STUDIO</span>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <span>SURAT, INDIA &middot; WORLDWIDE</span>
            <span className="text-[#0070F3]">WEB &middot; GROWTH &middot; AI STUDIO</span>
          </div>
        </div>

        {/* Asymmetric Monumental Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Giant Typography Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-monumental font-extrabold text-[#0A0A0C] uppercase tracking-tight mb-7"
            >
              WE MAKE <br />
              <span className="text-[#0070F3] font-editorial lowercase font-normal pr-2">
                digital
              </span>
              <br />
              MATTER.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-xl text-[#1E1E22] max-w-[46ch] leading-relaxed font-medium mb-9"
            >
              Web experiences, creative campaigns, and intelligent digital solutions built to move ambitious businesses forward.
            </motion.p>

            {/* Clean Contrast Action Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-12"
            >
              <a
                href="#contact-enquiry"
                className="min-h-[54px] px-8 rounded-[10px] bg-[#0A0A0C] hover:bg-[#0070F3] text-white font-semibold text-sm inline-flex items-center justify-center gap-2.5 transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#featured-work"
                className="min-h-[54px] px-7 rounded-[10px] bg-transparent hover:bg-white border border-[#0A0A0C] text-[#0A0A0C] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Open Discipline Anchors (No boxes) */}
            <div className="w-full pt-6 border-t border-[#DFDDD6] flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono uppercase tracking-wider text-[#55555E]">
              <Link to="/services/website-development" className="hover:text-[#0070F3] transition-colors">
                01 / Web Engineering
              </Link>
              <Link to="/services/social-media-marketing" className="hover:text-[#0070F3] transition-colors">
                02 / Digital Growth
              </Link>
              <Link to="/ai-creative-studio" className="hover:text-[#0070F3] transition-colors font-semibold text-[#0A0A0C]">
                03 / AI Creative Studio
              </Link>
              <Link to="/services/logo-and-branding" className="hover:text-[#0070F3] transition-colors">
                04 / Identity Design
              </Link>
            </div>
          </div>

          {/* Right Overlapping Exhibition Collage (Real Artwork + Live Browser Preview) */}
          <div className="lg:col-span-5 relative">
            <div className="relative">
              {/* Primary Architectural Hero Visual Frame */}
              <motion.div
                style={{ y: artworkY }}
                className="relative overflow-hidden rounded-[10px] bg-[#0A0A0C] border border-[#0A0A0C]/15 aspect-[4/5] sm:aspect-[10/11]"
              >
                <img
                  src="/images/studio/brand-sculpture.jpg"
                  alt="Deyzora Digital Studio 3D Smoked Glass & Steel Key Visual"
                  className="w-full h-full object-cover object-center opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/90 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-[10px] bg-black/60 backdrop-blur-md text-white border border-white/15">
                    Studio Key Art
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#50E3C2]" aria-hidden="true" />
                </div>

                {/* Embedded Floating Website Browser Slate */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#0A0A0C]/90 backdrop-blur-md border border-white/15 rounded-[10px] p-4 text-white">
                  <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/10 text-[10px] font-mono text-zinc-400">
                    <span>deyzora.vercel.app</span>
                    <span className="text-[#50E3C2]">ONLINE PLATFORM</span>
                  </div>
                  <div className="text-sm font-bold leading-snug">
                    Custom React, WordPress, Shopify &amp; Performance Campaigns
                  </div>
                </div>
              </motion.div>

              {/* Overlapping Floating Secondary Campaign Specimen (Desktop/Tablet) */}
              <motion.div
                style={{ y: cardFloatY }}
                className="hidden sm:block absolute -left-8 lg:-left-12 top-12 w-44 xl:w-52 bg-white border border-[#DFDDD6] rounded-[10px] p-2 shadow-2xl"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-[8px] bg-[#0A0A0C] mb-2">
                  <img
                    src="/images/studio/product-serum.jpg"
                    alt="AI Commercial Product Photography Staging"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-1.5 pb-1 flex items-center justify-between gap-1">
                  <span className="text-[10px] font-mono font-bold text-[#0A0A0C] uppercase">
                    AI Studio Shoot
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-[#0070F3]" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
