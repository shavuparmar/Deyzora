import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { RevealBlock } from '../common/MotionPrimitives';

const audiences = [
  'Startups launching their flagship presence',
  'Small & medium businesses upgrading credibility',
  'Local businesses in Gujarat & across India',
  'E-commerce brands scaling Shopify catalogs',
  'Entrepreneurs needing crisp launch funnels',
  'International teams seeking reliable creative tech',
  'Personal brands & creators sharpening positioning',
];

export default function IndustriesSection() {
  return (
    <section id="who-we-work-with" className="section-space bg-[#F4F3EF] border-b border-[#DFDDD6]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0070F3] block mb-3">
              07 &mdash; Who We Work With
            </span>
            <h2 className="text-fluid-h1 font-bold text-[#0A0A0C] mb-5">
              Ambitious Builders Across Stages &amp; Timezones.
            </h2>
            <p className="text-sm sm:text-base text-[#55555E] leading-relaxed mb-7 max-w-[44ch]">
              Whether you run a neighborhood firm in Surat or a remote brand across continents, our workflow adapts to how you operate.
            </p>
            <a
              href="#contact-enquiry"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold text-[#0A0A0C] hover:text-[#0070F3] transition-colors"
            >
              <span>Let&apos;s Discuss Your Stage</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#DFDDD6] border-t border-b border-[#DFDDD6]">
            {audiences.map((line, i) => (
              <RevealBlock key={line} delay={i * 0.04}>
                <div className="py-5 flex items-center justify-between gap-4 group">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-mono font-bold text-[#0070F3]">
                      0{i + 1}
                    </span>
                    <span className="text-base sm:text-xl font-bold text-[#0A0A0C] group-hover:text-[#0070F3] transition-colors">
                      {line}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#787882] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
