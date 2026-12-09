import { RevealBlock } from '../common/MotionPrimitives';

const triDisciplines = [
  {
    index: 'A',
    heading: 'Technology & Engineering',
    highlight: 'Websites built clean, fast & responsive.',
    body: 'Custom React applications, lightweight business sites, WordPress publishing systems, Shopify stores, speed tuning, and semantic HTML5 built without bloat.',
  },
  {
    index: 'B',
    heading: 'Design & AI Creative Production',
    highlight: 'Visual identity & studio campaign art.',
    body: 'Logos, brand systems, UI/UX interfaces paired with commercial AI product staging, fashion/product ad artwork, social posts, and short-form video concepts.',
  },
  {
    index: 'C',
    heading: 'Marketing & Search Growth',
    highlight: 'Visibility aligned with measurable leads.',
    body: 'On-page and technical SEO, Facebook & Instagram campaigns, Google Ads search alignment, and clear messaging systems engineered for real customer action.',
  },
];

export default function ServicesBento() {
  return (
    <section
      id="services-overview"
      className="section-space bg-white border-b border-[#DFDDD6] scroll-mt-20"
    >
      <div className="site-container">
        <RevealBlock>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pb-12 mb-12 border-b border-[#DFDDD6] items-end">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono uppercase tracking-widest text-[#0070F3] block mb-3">
                02 &mdash; What We Do
              </span>
              <h2 className="text-fluid-h1 font-bold text-[#0A0A0C] leading-tight">
                Design, Code &amp; Growth{' '}
                <span className="font-editorial text-[#0070F3] font-normal">
                  Working
                </span>{' '}
                As One System.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#55555E] leading-relaxed">
                Most agencies build a website and walk away, leaving your branding, ads, and search visibility disconnected. We unite all three pillars seamlessly.
              </p>
            </div>
          </div>
        </RevealBlock>

        {/* Open Architectural Stripes (No repetitive enclosed card boxes) */}
        <div className="divide-y divide-[#DFDDD6]">
          {triDisciplines.map((item, idx) => (
            <RevealBlock key={item.index} delay={idx * 0.06}>
              <div className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-baseline group">
                <div className="lg:col-span-1 text-xs font-mono font-bold text-[#0070F3]">
                  /{item.index}
                </div>
                <div className="lg:col-span-4">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0A0A0C] group-hover:text-[#0070F3] transition-colors">
                    {item.heading}
                  </h3>
                </div>
                <div className="lg:col-span-3 text-sm font-semibold text-[#1E1E22]">
                  {item.highlight}
                </div>
                <p className="lg:col-span-4 text-sm text-[#55555E] leading-relaxed">
                  {item.body}
                </p>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
