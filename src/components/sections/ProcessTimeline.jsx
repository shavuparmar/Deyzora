import { Container } from '../ui/Container';
import { RevealBlock } from '../common/MotionPrimitives';

const approachSteps = [
  {
    number: '01',
    title: 'Discovery & Intent',
    desc: 'Clarify audience, offer structure, required channels, and honest budget before committing code.',
  },
  {
    number: '02',
    title: 'Information Architecture',
    desc: 'Organize routes, SEO keyword alignment, wireframes, and call-to-action flows logically.',
  },
  {
    number: '03',
    title: 'Art Direction & Design',
    desc: 'Compose bespoke layouts, editorial typography, brand systems, or AI commercial visuals.',
  },
  {
    number: '04',
    title: 'Precision Engineering',
    desc: 'Semantic React, WordPress, or Shopify development verified across mobile and desktop breakpoints.',
  },
  {
    number: '05',
    title: 'Review & Tuning',
    desc: 'Collaborate through agreed feedback rounds while tightening page speed and SEO schema.',
  },
  {
    number: '06',
    title: 'Launch & Momentum',
    desc: 'Smooth handover paired seamlessly with ongoing technical care or performance marketing.',
  },
];

export default function ProcessTimeline() {
  return (
    <section
      id="how-we-work"
      className="section-space bg-white border-b border-[#DFDDD6] scroll-mt-20"
    >
      <Container>
        <RevealBlock>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 mb-12 border-b border-[#DFDDD6] items-end">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono uppercase tracking-widest text-[#0070F3] block mb-3">
                06 &mdash; Our Approach
              </span>
              <h2 className="text-fluid-h1 font-bold text-[#0A0A0C]">
                From First Spark To{' '}
                <span className="font-editorial text-[#0070F3] font-normal">
                  Measured
                </span>{' '}
                Launch.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#55555E]">
              Six disciplined stages keeping scope transparent, timelines grounded, and engineering clean for India and international partners.
            </p>
          </div>
        </RevealBlock>

        {/* Open Architectural Lanes (No repetitive rounded boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {approachSteps.map((step, idx) => (
            <RevealBlock key={step.number} delay={idx * 0.05}>
              <div className="border-t-2 border-[#0A0A0C] pt-6 flex flex-col justify-between">
                <div className="flex items-baseline justify-between gap-2 mb-4">
                  <span className="text-4xl sm:text-5xl font-display font-bold text-[#E8E6E0] select-none">
                    {step.number}
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-[#0070F3] uppercase tracking-wider">
                    Phase {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#0A0A0C] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#55555E] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </RevealBlock>
          ))}
        </div>
      </Container>
    </section>
  );
}
