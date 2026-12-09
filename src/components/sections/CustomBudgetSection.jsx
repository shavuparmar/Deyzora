import { useState } from 'react';
import { MessageCircle, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import { budgetRangeOptions } from '../../data/pricing';
import { buildBudgetWhatsAppUrl } from '../../utils/contactLinks';

const serviceOptions = [
  'Website Development',
  'Landing Page Design',
  'WordPress',
  'Shopify',
  'eCommerce',
  'Website Redesign',
  'Graphic Design',
  'Logo & Branding',
  'Social Media Creatives',
  'Maintenance & SEO Solutions',
];

export default function CustomBudgetSection({ compact = false }) {
  const [budgetData, setBudgetData] = useState({
    name: '',
    service: serviceOptions[0],
    budget: budgetRangeOptions[1],
    requirements: '',
  });
  const [errors, setErrors] = useState({});
  const [actionNotice, setActionNotice] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!budgetData.name.trim() || budgetData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!budgetData.service) {
      nextErrors.service = 'Please select a service.';
    }
    if (!budgetData.budget) {
      nextErrors.budget = 'Please choose a budget range.';
    }
    if (!budgetData.requirements.trim() || budgetData.requirements.trim().length < 10) {
      nextErrors.requirements = 'Please share brief project details (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const isReady =
    budgetData.name.trim().length >= 2 && budgetData.requirements.trim().length >= 10;

  const handleBudgetWhatsApp = () => {
    setActionNotice('');
    if (!validate()) return;

    const url = buildBudgetWhatsAppUrl(budgetData);
    setActionNotice(
      'Opening WhatsApp (+91 9879001603) with your budget details pre-filled. Please review and press Send in WhatsApp.'
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="budget-solutions"
      className="section-space bg-white border-t border-b border-[#DFDDD6]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Explanation Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-wider bg-[#EFF6FF] text-[#0070F3] border border-[#BFDBFE]">
              Budget Solutions
            </span>

            <h2 className="text-fluid-h1 font-bold text-[#0A0A0C]">
              Start With Your Idea. We&apos;ll Discuss the Budget.
            </h2>

            <p className="text-sm sm:text-base text-[#64646C] max-w-[56ch] leading-relaxed">
              Have a focused budget target? Pick a realistic range and share your idea. We recommend an honest deliverable scope suited to what you want to achieve.
            </p>

            {/* Quick Budget Range Chips */}
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#64646C] mb-2.5">
                Target Budget Ranges
              </p>
              <div className="flex flex-wrap gap-2">
                {budgetRangeOptions.map((option) => {
                  const selected = budgetData.budget === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setBudgetData((prev) => ({ ...prev, budget: option }))}
                      className={`min-h-[40px] px-4 py-2 rounded-[10px] text-xs font-semibold border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#0A0A0C] text-white border-[#0A0A0C]'
                          : 'bg-[#F4F3EF] text-[#0A0A0C] border-[#DFDDD6] hover:border-[#0070F3]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6] text-xs sm:text-sm text-[#64646C] leading-relaxed max-w-[60ch]">
              <strong className="text-[#0A0A0C]">Honest Eligibility Note:</strong> Not every service or custom feature fits every budget bracket. If a requirement exceeds your selected budget, we explain why clearly and offer practical alternatives.
            </div>
          </div>

          {/* Right WhatsApp Quick Enquiry Panel */}
          <div className="lg:col-span-6">
            <div
              role="group"
              aria-label="WhatsApp Budget Enquiry Builder"
              className="bg-[#F4F3EF] border border-[#DFDDD6] rounded-[10px] card-pad space-y-4"
            >
              <div>
                <h3 className="text-xl font-bold text-[#0A0A0C] mb-1">
                  WhatsApp Budget Enquiry
                </h3>
                <p className="text-xs sm:text-sm text-[#64646C]">
                  Select your target budget and send your brief to WhatsApp in one step.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="budget-name" className="text-xs sm:text-sm font-medium text-[#0A0A0C]">
                  Name <span className="text-[#0070F3]">*</span>
                </label>
                <input
                  id="budget-name"
                  type="text"
                  placeholder="e.g. Aarav Mehta"
                  value={budgetData.name}
                  onChange={(e) => {
                    setBudgetData({ ...budgetData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  className={`w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border text-sm text-[#0A0A0C] placeholder-[#64646C] focus:outline-none focus:ring-2 focus:ring-[#0070F3]/25 ${
                    errors.name ? 'border-rose-600' : 'border-[#DFDDD6] focus:border-[#0070F3]'
                  }`}
                  aria-required="true"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <span className="text-xs text-rose-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="budget-service" className="text-xs sm:text-sm font-medium text-[#0A0A0C]">
                    Service <span className="text-[#0070F3]">*</span>
                  </label>
                  <select
                    id="budget-service"
                    value={budgetData.service}
                    onChange={(e) => setBudgetData({ ...budgetData, service: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border border-[#DFDDD6] text-sm text-[#0A0A0C] focus:outline-none focus:border-[#0070F3]"
                  >
                    {serviceOptions.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="budget-range" className="text-xs sm:text-sm font-medium text-[#0A0A0C]">
                    Budget <span className="text-[#0070F3]">*</span>
                  </label>
                  <select
                    id="budget-range"
                    value={budgetData.budget}
                    onChange={(e) => setBudgetData({ ...budgetData, budget: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border border-[#DFDDD6] text-sm text-[#0A0A0C] font-medium focus:outline-none focus:border-[#0070F3]"
                  >
                    {budgetRangeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="budget-requirements" className="text-xs sm:text-sm font-medium text-[#0A0A0C]">
                  Project details <span className="text-[#0070F3]">*</span>
                </label>
                <textarea
                  id="budget-requirements"
                  rows={3}
                  placeholder="Briefly describe pages, store needs, design work, or business goals..."
                  value={budgetData.requirements}
                  onChange={(e) => {
                    setBudgetData({ ...budgetData, requirements: e.target.value });
                    if (errors.requirements) setErrors({ ...errors, requirements: '' });
                  }}
                  className={`w-full p-3.5 rounded-[10px] bg-white border text-sm text-[#0A0A0C] placeholder-[#64646C] focus:outline-none focus:ring-2 focus:ring-[#0070F3]/25 ${
                    errors.requirements ? 'border-rose-600' : 'border-[#DFDDD6] focus:border-[#0070F3]'
                  }`}
                  aria-required="true"
                  aria-invalid={Boolean(errors.requirements)}
                />
                {errors.requirements && (
                  <span className="text-xs text-rose-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.requirements}
                  </span>
                )}
              </div>

              <div className="p-3 rounded-[10px] bg-white border border-[#DFDDD6] text-[11px] text-[#64646C] flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                <span>
                  Prepared locally in your browser—never saved to storage. Clicking opens WhatsApp (+91 9879001603).
                </span>
              </div>

              {actionNotice && (
                <div className="p-3.5 rounded-[10px] bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{actionNotice}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleBudgetWhatsApp}
                disabled={!isReady}
                className="w-full min-h-[48px] px-6 rounded-[10px] bg-[#16A34A] hover:bg-[#15803D] disabled:bg-[#64646C] disabled:cursor-not-allowed text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Budget on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
