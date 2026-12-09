import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FinalCTASection() {
  return (
    <section
      id="start-project-cta"
      className="section-space studio-obsidian text-white border-b border-white/10"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-widest bg-[#0070F3] text-white mb-5">
              08 &mdash; Let&apos;s Build Something
            </span>
            <h2 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-4">
              READY WHEN{' '}
              <span className="font-editorial lowercase font-normal text-[#50E3C2]">
                you
              </span>{' '}
              ARE.
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-[54ch]">
              Send your brief directly below—we reply thoughtfully with realistic timelines, transparent scope, and clear next steps.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch gap-3.5">
            <a
              href="#contact-enquiry"
              className="min-h-[54px] px-7 rounded-[10px] bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <Link
              to="/ai-creative-studio"
              className="min-h-[54px] px-7 rounded-[10px] bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm inline-flex items-center justify-center transition-colors"
            >
              Explore AI Creative Studio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
