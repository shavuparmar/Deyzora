import { Briefcase, ArrowRight, Sparkles } from 'lucide-react';

export default function JobCard({ job, onApply }) {
  return (
    <article className="bg-white border border-[#E4E4E7] rounded-[10px] p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:shadow-md hover:border-[#4F46E5] transition-all">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52525B] bg-[#F4F4F5] border border-[#E4E4E7] px-2.5 py-1 rounded-[10px]">
            <Briefcase className="w-3.5 h-3.5 text-[#4F46E5]" />
            <span>{job.department}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-[10px] bg-[#EEF2FF] text-[#4338CA] border border-[#C7D2FE]">
            <Sparkles className="w-3 h-3" />
            <span>{job.statusLabel}</span>
          </span>
        </div>

        <h3 className="text-xl font-bold text-[#09090B] mb-1.5">{job.title}</h3>
        <p className="text-xs font-medium text-[#71717A] mb-3">
          Engagement Track: <span className="text-[#09090B]">{job.type}</span>
        </p>

        <p className="text-sm text-[#52525B] leading-relaxed mb-5">{job.summary}</p>

        {job.responsibilities && job.responsibilities.length > 0 && (
          <div className="mb-5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#71717A] mb-2.5">
              Focus Areas
            </h4>
            <ul className="space-y-1.5">
              {job.responsibilities.map((item, idx) => (
                <li key={idx} className="text-xs sm:text-sm text-[#27272A] flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] shrink-0 mt-1.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-6">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#71717A] mb-2.5">
            Skills Needed
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {job.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs font-medium text-[#09090B] bg-[#FAFAFA] border border-[#E4E4E7] px-2.5 py-1 rounded-[10px]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-[#E4E4E7]">
        <button
          type="button"
          onClick={() => onApply(job.title)}
          className="w-full min-h-[44px] px-4 rounded-[10px] bg-[#09090B] hover:bg-[#4F46E5] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <span>Submit Talent Profile</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
