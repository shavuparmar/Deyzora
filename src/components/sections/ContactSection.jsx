import { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  AlertCircle,
  Info,
  Globe,
} from 'lucide-react';
import { companyInfo } from '../../data/company';
import { budgetRangeOptions } from '../../data/pricing';
import {
  isValidEmail,
  isValidPhone,
  buildContactWhatsAppUrl,
  buildContactEmailUrl,
  buildWhatsAppUrl,
} from '../../utils/contactLinks';

const serviceOptions = [
  'Website Development',
  'WordPress Development',
  'Shopify / E-Commerce',
  'Digital Marketing & Ads',
  'SEO Optimization',
  'AI Creative Studio',
  'Graphic Design & Branding',
  'Website Maintenance & Audits',
  'Custom Web Application',
];

const preferredMethods = ['WhatsApp', 'Email', 'Phone Call'];

export default function ContactSection({ prefilledPlan = '', isStandalonePage = false }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: serviceOptions[0],
    budget: budgetRangeOptions[2],
    preferredMethod: 'WhatsApp',
    description: prefilledPlan ? `I would like to enquire about: ${prefilledPlan}. ` : '',
  });

  const [errors, setErrors] = useState({});
  const [actionNotice, setActionNotice] = useState('');

  useEffect(() => {
    if (prefilledPlan) {
      setFormData((prev) => ({
        ...prev,
        description: prev.description || `I would like to enquire about: ${prefilledPlan}. `,
      }));
    }
  }, [prefilledPlan]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Full name is required (at least 2 characters).';
    }
    if (!isValidEmail(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!isValidPhone(formData.phone)) {
      errs.phone = 'Please enter a valid 10–15 digit phone number.';
    }
    if (!formData.service) {
      errs.service = 'Please select a service.';
    }
    if (!formData.budget) {
      errs.budget = 'Please select an estimated budget.';
    }
    if (!formData.description.trim() || formData.description.trim().length < 15) {
      errs.description = 'Please provide at least 15 characters describing your project.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const isFormReady =
    formData.name.trim().length >= 2 &&
    isValidEmail(formData.email) &&
    isValidPhone(formData.phone) &&
    formData.description.trim().length >= 15;

  const handleSendWhatsApp = () => {
    setActionNotice('');
    if (!validate()) return;

    const url = buildContactWhatsAppUrl(formData);
    setActionNotice(
      'Opening WhatsApp (+91 9879001603) with your enquiry pre-filled. Please review and press Send in WhatsApp.'
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSendEmail = () => {
    setActionNotice('');
    if (!validate()) return;

    const mailtoUrl = buildContactEmailUrl(formData);
    setActionNotice(
      `Opening your email application addressed to ${companyInfo.email} with your details ready. Please press Send.`
    );
    window.location.href = mailtoUrl;
  };

  const idPrefix = isStandalonePage ? 'page-contact' : 'home-contact';

  return (
    <section
      id="contact-enquiry"
      className="section-space bg-white scroll-mt-20"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT SIDE: Direct Agency Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-wider bg-[#EEF2FF] text-[#4338CA] border border-[#C7D2FE] mb-3">
                Get In Touch
              </span>
              <h2 className="text-fluid-h2 font-bold text-[#09090B] mb-3">
                Let&apos;s Discuss Your Project.
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-[50ch]">
                Share your requirements directly with Deyzora Infotech via WhatsApp or Email. Clean frontend workflow with zero data lock-in.
              </p>
            </div>

            <div className="bg-[#F4F3EF] border border-[#DFDDD6] rounded-[10px] card-pad space-y-5">
              <a
                href={buildWhatsAppUrl('Hello Deyzora Infotech! I would like to discuss a project.')}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-[10px] bg-white border border-emerald-200 hover:border-emerald-500 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-[10px] bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#787882]">WhatsApp &amp; Phone</div>
                    <div className="text-sm font-bold text-[#0A0A0C] truncate">{companyInfo.phone}</div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-emerald-700 shrink-0">Chat &rarr;</span>
              </a>

              <div className="space-y-4">
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center gap-3.5 text-[#1E1E22] hover:text-[#0070F3] transition-colors"
                >
                  <div className="w-10 h-10 rounded-[10px] bg-white border border-[#DFDDD6] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#0070F3]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#787882]">Email</div>
                    <div className="text-sm font-semibold text-[#0A0A0C] break-all">{companyInfo.email}</div>
                  </div>
                </a>

                <a
                  href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3.5 text-[#1E1E22] hover:text-[#0070F3] transition-colors"
                >
                  <div className="w-10 h-10 rounded-[10px] bg-white border border-[#DFDDD6] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#0070F3]" />
                  </div>
                  <div>
                    <div className="text-xs text-[#787882]">Direct Phone</div>
                    <div className="text-sm font-semibold text-[#0A0A0C]">{companyInfo.phone}</div>
                  </div>
                </a>

                <a
                  href={companyInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-[#1E1E22] hover:text-[#0070F3] transition-colors"
                >
                  <div className="w-10 h-10 rounded-[10px] bg-white border border-[#DFDDD6] flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4 text-[#0070F3]" />
                  </div>
                  <div>
                    <div className="text-xs text-[#787882]">Website</div>
                    <div className="text-sm font-semibold text-[#0A0A0C]">{companyInfo.websiteDisplay}</div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 text-[#1E1E22]">
                  <div className="w-10 h-10 rounded-[10px] bg-white border border-[#DFDDD6] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#0070F3]" />
                  </div>
                  <div>
                    <div className="text-xs text-[#787882]">Base Location</div>
                    <div className="text-sm font-semibold text-[#0A0A0C]">{companyInfo.address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-[#1E1E22]">
                  <div className="w-10 h-10 rounded-[10px] bg-white border border-[#DFDDD6] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#0070F3]" />
                  </div>
                  <div>
                    <div className="text-xs text-[#787882]">Working Hours</div>
                    <div className="text-sm font-semibold text-[#0A0A0C]">{companyInfo.hours}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Single Validated Contact Form */}
          <div className="lg:col-span-7 bg-[#F4F3EF] border border-[#DFDDD6] rounded-[10px] card-pad">
            <h3 className="text-xl sm:text-2xl font-bold text-[#09090B] mb-1.5">
              Project Enquiry Form
            </h3>
            <p className="text-xs sm:text-sm text-[#52525B] mb-6">
              Fields marked (<span className="text-rose-600">*</span>) ensure accurate formatting before opening WhatsApp or your Email app.
            </p>

            <form id="contact-form" onSubmit={(e) => e.preventDefault()} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${idPrefix}-name`} className="text-xs sm:text-sm font-medium text-[#09090B]">
                    Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id={`${idPrefix}-name`}
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    className={`w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border text-sm text-[#09090B] placeholder-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 ${
                      errors.name ? 'border-rose-600' : 'border-[#D4D4D8] focus:border-[#4F46E5]'
                    }`}
                    aria-required="true"
                  />
                  {errors.name && (
                    <span className="text-xs text-rose-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${idPrefix}-email`} className="text-xs sm:text-sm font-medium text-[#09090B]">
                    Email <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id={`${idPrefix}-email`}
                    type="email"
                    placeholder="e.g. rahul@business.com"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    className={`w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border text-sm text-[#09090B] placeholder-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 ${
                      errors.email ? 'border-rose-600' : 'border-[#D4D4D8] focus:border-[#4F46E5]'
                    }`}
                    aria-required="true"
                  />
                  {errors.email && (
                    <span className="text-xs text-rose-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${idPrefix}-phone`} className="text-xs sm:text-sm font-medium text-[#09090B]">
                    Phone <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id={`${idPrefix}-phone`}
                    type="tel"
                    placeholder="e.g. +91 98790 01603"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: '' });
                    }}
                    className={`w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border text-sm text-[#09090B] placeholder-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 ${
                      errors.phone ? 'border-rose-600' : 'border-[#D4D4D8] focus:border-[#4F46E5]'
                    }`}
                    aria-required="true"
                  />
                  {errors.phone && (
                    <span className="text-xs text-rose-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${idPrefix}-service`} className="text-xs sm:text-sm font-medium text-[#09090B]">
                    Service Required <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id={`${idPrefix}-service`}
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border border-[#D4D4D8] text-sm text-[#09090B] focus:outline-none focus:border-[#4F46E5]"
                  >
                    {serviceOptions.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${idPrefix}-budget`} className="text-xs sm:text-sm font-medium text-[#09090B]">
                    Estimated Budget <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id={`${idPrefix}-budget`}
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border border-[#D4D4D8] text-sm text-[#09090B] font-medium focus:outline-none focus:border-[#4F46E5]"
                  >
                    {budgetRangeOptions.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-xs sm:text-sm font-medium text-[#09090B]">
                    Preferred Contact Method
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {preferredMethods.map((method) => {
                      const active = formData.preferredMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setFormData({ ...formData, preferredMethod: method })}
                          className={`min-h-[44px] px-2 rounded-[10px] text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#09090B] text-white border-[#09090B]'
                              : 'bg-white text-[#52525B] border-[#D4D4D8] hover:border-[#09090B]'
                          }`}
                        >
                          {method}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor={`${idPrefix}-description`} className="text-xs sm:text-sm font-medium text-[#09090B]">
                  Project Description <span className="text-rose-600">*</span>
                </label>
                <textarea
                  id={`${idPrefix}-description`}
                  rows={4}
                  placeholder="Share pages needed, digital marketing goals, AI campaign ideas, or timeline..."
                  value={formData.description}
                  onChange={(e) => {
                    setFormData({ ...formData, description: e.target.value });
                    if (errors.description) setErrors({ ...errors, description: '' });
                  }}
                  className={`w-full p-3.5 rounded-[10px] bg-white border text-sm text-[#09090B] placeholder-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 ${
                    errors.description ? 'border-rose-600' : 'border-[#D4D4D8] focus:border-[#4F46E5]'
                  }`}
                  aria-required="true"
                />
                {errors.description && (
                  <span className="text-xs text-rose-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.description}
                  </span>
                )}
              </div>

              <div className="p-3.5 rounded-[10px] bg-white border border-[#E4E4E7] text-xs text-[#52525B] flex items-start gap-2.5 leading-relaxed">
                <Info className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
                <span>
                  Prepared directly in your browser (not stored in localStorage or a backend database). Clicking sends your formatted brief to WhatsApp or your Email app—remember to press Send.
                </span>
              </div>

              {actionNotice && (
                <div className="p-4 rounded-[10px] bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm leading-relaxed">
                  {actionNotice}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  disabled={!isFormReady}
                  className="min-h-[48px] px-5 rounded-[10px] bg-[#16A34A] hover:bg-[#15803D] disabled:bg-[#71717A] disabled:cursor-not-allowed text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendEmail}
                  disabled={!isFormReady}
                  className="min-h-[48px] px-5 rounded-[10px] bg-[#09090B] hover:bg-[#4F46E5] disabled:bg-[#71717A] disabled:cursor-not-allowed text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send via Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
