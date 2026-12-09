import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { aiStudioCategories } from '../../data/aiStudio';
import { Container } from '../ui/Container';
import { RevealBlock } from '../common/MotionPrimitives';

export default function AiStudioShowcase() {
  // Select 4 featured photography artworks with varied aspect proportions
  const galleryItems = [
    { ...aiStudioCategories[0], spanClass: 'lg:col-span-5', aspectClass: 'aspect-[4/5]' },
    { ...aiStudioCategories[1], spanClass: 'lg:col-span-7', aspectClass: 'aspect-[16/10]' },
    { ...aiStudioCategories[2], spanClass: 'lg:col-span-7', aspectClass: 'aspect-[16/10]' },
    { ...aiStudioCategories[3], spanClass: 'lg:col-span-5', aspectClass: 'aspect-[4/5]' },
  ];

  return (
    <section
      id="ai-creative-showcase"
      className="section-space studio-obsidian text-white border-b border-white/10 overflow-hidden"
    >
      <Container>
        <RevealBlock>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 mb-12 border-b border-white/10 items-end">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#50E3C2] mb-4">
                <Sparkles className="w-3.5 h-3.5" /> 05 &mdash; Digital Creative Studio
              </span>
              <h2 className="text-fluid-h1 font-bold text-white leading-tight">
                AI Creative Studio.{' '}
                <span className="font-editorial text-[#50E3C2] font-normal">
                  Art-Directed
                </span>{' '}
                Visual Production.
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start gap-4">
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Commercial product photography, editorial fashion &amp; lifestyle shoots, product advertising, and kinetic brand key visuals curated by human designers.
              </p>
              <Link
                to="/ai-creative-studio"
                className="min-h-[46px] px-6 rounded-[10px] bg-[#0070F3] hover:bg-white text-white hover:text-[#0A0A0C] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Let&apos;s Create Something Extraordinary.</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </RevealBlock>

        {/* Varied-Aspect Editorial Magazine Photography Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {galleryItems.map((item, idx) => (
            <RevealBlock
              key={item.id}
              delay={idx * 0.08}
              className={item.spanClass}
            >
              <Link to="/ai-creative-studio" className="group block">
                <div
                  className={`relative overflow-hidden rounded-[10px] bg-[#141417] border border-white/10 ${item.aspectClass} mb-4`}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-[10px] bg-black/65 backdrop-blur-md text-white border border-white/15">
                      {item.code}
                    </span>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-[10px] bg-[#0070F3] text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      View Track &rarr;
                    </span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#50E3C2] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      {item.tagline}
                    </p>
                  </div>
                </div>
              </Link>
            </RevealBlock>
          ))}
        </div>
      </Container>
    </section>
  );
}
