import { ShieldCheck, HeartHandshake, Zap, Compass, Layers, Sparkles } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import { Container } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import ContactCTA from '../components/sections/ContactCTA';

const philosophyCards = [
  {
    code: '01',
    icon: ShieldCheck,
    title: 'Honest & Transparent Scope',
    desc: 'Clear pricing boundaries, honest role and portfolio labeling, and explicit separation of domain, hosting, and ad spend.',
  },
  {
    code: '02',
    icon: Zap,
    title: 'Speed & Technical Craft',
    desc: 'Lightweight interfaces tested systematically from 320px smartphones up to 4K screens with semantic SEO foundations.',
  },
  {
    code: '03',
    icon: Sparkles,
    title: 'Design + AI Cohesiveness',
    desc: 'Pairing human typography and art direction with AI production workflows so campaigns stay distinctive.',
  },
];

const workReasons = [
  {
    icon: Compass,
    title: 'Built Around Business Goals',
    text: 'Every layout, search tag, and campaign visual connects directly to building brand trust and generating enquiries.',
  },
  {
    icon: Layers,
    title: 'Integrated Cross-Discipline Team',
    text: 'Custom Web, WordPress, Shopify, Digital Marketing, Branding, and AI Creative Studio aligned cleanly.',
  },
  {
    icon: HeartHandshake,
    title: 'Direct Collaboration Across India & Global',
    text: 'Operating cleanly from Surat, Gujarat, India with responsive WhatsApp and Email access for regional and international partners.',
  },
];

export default function About() {
  return (
    <div className="bg-[#F4F3EF] text-[#1E1E22] min-h-screen">
      <SeoHead
        title="About Deyzora Infotech | Web, Marketing & AI Creative Agency in Surat, India"
        description="Learn about Deyzora Infotech’s mission, vision, development philosophy, and commitment to honest scope, modern design quality, and measurable growth."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />

      {/* Company Introduction */}
      <section className="section-space studio-obsidian text-white border-b border-white/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <Badge variant="accent" className="mb-4 bg-[#0070F3] text-white border-none">
                About Deyzora Infotech
              </Badge>
              <h1 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-5">
                BUILT ON{' '}
                <span className="font-editorial lowercase font-normal text-[#50E3C2]">
                  honest
                </span>{' '}
                CRAFT.
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 max-w-[62ch] leading-relaxed">
                Deyzora Infotech is an independent digital solutions studio based in Surat, Gujarat, India helping startups, small &amp; medium businesses, e-commerce brands, and international clients establish trustworthy digital experiences.
              </p>
            </div>

            <div className="lg:col-span-4 bg-white/5 border border-white/15 rounded-[10px] p-6">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#50E3C2] block mb-2">
                Operating Base
              </span>
              <div className="text-lg font-bold text-white mb-1">
                Surat, Gujarat, India
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Serving businesses locally in Gujarat, nationwide across India, and remotely worldwide.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission, Vision & Approach */}
      <section className="section-space bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E4E4E7] rounded-[10px] p-7">
              <span className="text-xs font-mono font-bold text-[#4F46E5] block mb-2">OUR MISSION</span>
              <h2 className="text-xl font-bold text-[#09090B] mb-3">
                Deliver Credible Digital Craft Without Agency Bloat
              </h2>
              <p className="text-sm text-[#52525B] leading-relaxed">
                Make modern website engineering, SEO clarity, digital marketing, and creative production accessible through transparent communication and grounded scope.
              </p>
            </div>

            <div className="bg-white border border-[#E4E4E7] rounded-[10px] p-7">
              <span className="text-xs font-mono font-bold text-[#4F46E5] block mb-2">OUR VISION</span>
              <h2 className="text-xl font-bold text-[#09090B] mb-3">
                Where Web Craft, Marketing &amp; AI Converge Seamlessly
              </h2>
              <p className="text-sm text-[#52525B] leading-relaxed">
                Become a trusted long-term partner for growing businesses needing high-performing websites paired with studio-level AI campaign production.
              </p>
            </div>

            <div className="bg-[#09090B] text-white border border-[#27272A] rounded-[10px] p-7">
              <span className="text-xs font-mono font-bold text-[#818CF8] block mb-2">OUR APPROACH</span>
              <h2 className="text-xl font-bold text-white mb-3">
                Listen First, Architect Cleanly, Verify Everything
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Every website and campaign starts by aligning business needs, technical constraints, responsive fidelity, and honest expectations before execution begins.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Development & Creative Philosophy + Values */}
      <section className="section-space bg-white border-b border-[#E4E4E7]">
        <Container>
          <div className="max-w-2xl mb-10">
            <Badge variant="indigo" className="mb-3">
              Values &amp; Philosophy
            </Badge>
            <h2 className="text-fluid-h2 font-bold text-[#09090B] mb-2">
              Our Commitment to Quality
            </h2>
            <p className="text-sm sm:text-base text-[#52525B]">
              We build clean foundations that last rather than chasing fleeting visual gimmicks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {philosophyCards.map((val) => {
              const IconComp = val.icon;
              return (
                <div
                  key={val.title}
                  className="studio-card card-pad flex flex-col justify-between bg-[#FAFAFA]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-11 h-11 rounded-[10px] bg-white border border-[#E4E4E7] flex items-center justify-center text-[#4F46E5]">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[#71717A]">
                        {val.code}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#09090B] mb-2">{val.title}</h3>
                    <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Why Work With Deyzora */}
          <div className="p-7 sm:p-10 rounded-[10px] bg-[#FAFAFA] border border-[#E4E4E7]">
            <h3 className="text-xl font-bold text-[#09090B] mb-6">
              Why Businesses Collaborate With Us
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {workReasons.map((r) => {
                const IconComp = r.icon;
                return (
                  <div key={r.title} className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#09090B]">
                      <IconComp className="w-4 h-4 text-[#4F46E5]" />
                      <span>{r.title}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                      {r.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </div>
  );
}
