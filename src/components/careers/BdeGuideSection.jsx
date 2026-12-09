import { ArrowRight, Users, TrendingUp } from 'lucide-react';
import { bdeGuide } from '../../data/careers';

export default function BdeGuideSection({ onApplyBde }) {
  return (
    <section id="bde-role" className="section-space bg-white border-b border-[#E4E4E7]">
      <div className="site-container">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-wider bg-[#EEF2FF] text-[#4338CA] border border-[#C7D2FE] mb-3">
            Partnerships &amp; Learning Track
          </span>
          <h2 className="text-fluid-h2 font-bold text-[#09090B] mb-3">
            {bdeGuide.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
            {bdeGuide.whatIsBde}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {bdeGuide.steps.map((step) => (
            <div key={step.title} className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-[10px] p-5">
              <span className="text-xs font-mono font-bold text-[#4F46E5] block mb-2">
                {step.step}
              </span>
              <h3 className="text-sm font-bold text-[#09090B] mb-2">{step.title}</h3>
              <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#09090B] text-white rounded-[10px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#818CF8]">
              <TrendingUp className="w-4 h-4" />
              <span>Learning &amp; Growth Path</span>
            </div>
            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
              {bdeGuide.careerGrowth}
            </p>
          </div>
          <button
            type="button"
            onClick={onApplyBde}
            className="min-h-[46px] px-6 rounded-[10px] bg-white hover:bg-[#4F46E5] text-[#09090B] hover:text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shrink-0 cursor-pointer"
          >
            <Users className="w-4 h-4" />
            <span>Submit BDE Profile</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
