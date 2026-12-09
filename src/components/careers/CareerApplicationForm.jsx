import { useState, useEffect, useRef } from 'react';
import {
  Mail,
  MessageCircle,
  Upload,
  FileText,
  X,
  AlertCircle,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { jobOpenings } from '../../data/careers';
import {
  isValidEmail,
  isValidPhone,
  isValidUrl,
  buildCareerEmailUrl,
  buildCareerWhatsAppUrl,
} from '../../utils/contactLinks';

const MAX_PDF_BYTES = 5 * 1024 * 1024; // 5 MB

const experienceOptions = [
  'Fresher / Student (0–1 Years)',
  '1–2 Years Experience',
  '2–4 Years Experience',
  '4+ Years Experience',
];

export default function CareerApplicationForm({ selectedPosition }) {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: selectedPosition || jobOpenings[0].title,
    experience: experienceOptions[0],
    skills: '',
    portfolioUrl: '',
    introduction: '',
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [resumeError, setResumeError] = useState('');
  const [errors, setErrors] = useState({});
  const [actionNotice, setActionNotice] = useState('');

  useEffect(() => {
    if (selectedPosition) {
      setFormData((prev) => ({ ...prev, position: selectedPosition }));
    }
  }, [selectedPosition]);

  const handleFileChange = (e) => {
    setResumeError('');
    setActionNotice('');
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }

    const isPdfMime = file.type === 'application/pdf';
    const isPdfExt = file.name.toLowerCase().endsWith('.pdf');
    if (!isPdfMime && !isPdfExt) {
      setResumeFile(null);
      setResumeError('Invalid file type. Please select a PDF file (.pdf) only.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > MAX_PDF_BYTES) {
      setResumeFile(null);
      setResumeError('File size exceeds 5 MB. Please upload a PDF smaller than 5 MB.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setResumeFile(file);
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    setResumeError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validateAll = () => {
    const next = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      next.fullName = 'Full name is required (at least 2 characters).';
    }
    if (!isValidEmail(formData.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!isValidPhone(formData.phone)) {
      next.phone = 'Please enter a valid 10–15 digit mobile number.';
    }
    if (!formData.position) {
      next.position = 'Please select a position.';
    }
    if (!formData.skills.trim() || formData.skills.trim().length < 3) {
      next.skills = 'Please list your relevant skills.';
    }
    if (formData.portfolioUrl.trim() && !isValidUrl(formData.portfolioUrl)) {
      next.portfolioUrl = 'Please enter a valid portfolio or LinkedIn URL (e.g. https://linkedin.com/in/...).';
    }
    if (!formData.introduction.trim() || formData.introduction.trim().length < 20) {
      next.introduction = 'Please write a short introduction (at least 20 characters).';
    }

    setErrors(next);
    return Object.keys(next).length === 0 && !resumeError;
  };

  const isFormReady =
    formData.fullName.trim().length >= 2 &&
    isValidEmail(formData.email) &&
    isValidPhone(formData.phone) &&
    formData.skills.trim().length >= 3 &&
    formData.introduction.trim().length >= 20 &&
    (!formData.portfolioUrl.trim() || isValidUrl(formData.portfolioUrl)) &&
    !resumeError;

  const handleApplyViaEmail = () => {
    setActionNotice('');
    if (!validateAll()) return;

    const mailtoUrl = buildCareerEmailUrl({
      ...formData,
      resumeFileName: resumeFile?.name || '',
    });

    setActionNotice(
      resumeFile
        ? `Opening your email app with details for "${formData.position}". IMPORTANT: Please attach "${resumeFile.name}" manually to the email before clicking Send (mailto links cannot attach local files automatically).`
        : `Opening your email app with details for "${formData.position}". Please attach your resume PDF manually before clicking Send.`
    );

    window.location.href = mailtoUrl;
  };

  const handleApplyViaWhatsApp = () => {
    setActionNotice('');
    if (!validateAll()) return;

    const waUrl = buildCareerWhatsAppUrl({
      ...formData,
      resumeFileName: resumeFile?.name || '',
    });

    setActionNotice(
      resumeFile
        ? `Opening WhatsApp with your application details. Please send the pre-filled message and attach "${resumeFile.name}" separately as a WhatsApp document.`
        : `Opening WhatsApp with your application details. Please send the pre-filled message and share your resume PDF separately as a WhatsApp document.`
    );

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="career-application-form" className="scroll-mt-24 bg-[#FAFAFA] border border-[#E4E4E7] rounded-[10px] p-6 sm:p-8 shadow-xs">
      <div className="mb-6">
        <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-wider bg-[#EEF2FF] text-[#4338CA] border border-[#C7D2FE] mb-3">
          Frontend-Only Application
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#09090B] mb-2">
          Apply or Join Our Talent Pool
        </h2>
        <p className="text-xs sm:text-sm text-[#52525B]">
          Complete your details below and choose Email or WhatsApp to send your application directly. No data is stored on any server.
        </p>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="career-name" className="text-xs sm:text-sm font-medium text-[#0F1E36]">
              Full Name <span className="text-[#C44572]">*</span>
            </label>
            <input
              id="career-name"
              type="text"
              placeholder="e.g. Priya Patel"
              value={formData.fullName}
              onChange={(e) => {
                setFormData({ ...formData, fullName: e.target.value });
                if (errors.fullName) setErrors({ ...errors, fullName: '' });
              }}
              className={`w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0F1E36]/15 ${
                errors.fullName ? 'border-rose-600' : 'border-[#CBD5E1] focus:border-[#0F1E36]'
              }`}
              aria-required="true"
            />
            {errors.fullName && (
              <span className="text-xs text-rose-700 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.fullName}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="career-email" className="text-xs sm:text-sm font-medium text-[#0F1E36]">
              Email Address <span className="text-[#C44572]">*</span>
            </label>
            <input
              id="career-email"
              type="email"
              placeholder="e.g. priya@email.com"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: '' });
              }}
              className={`w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0F1E36]/15 ${
                errors.email ? 'border-rose-600' : 'border-[#CBD5E1] focus:border-[#0F1E36]'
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
          {/* Mobile Number */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="career-phone" className="text-xs sm:text-sm font-medium text-[#0F1E36]">
              Mobile Number <span className="text-[#C44572]">*</span>
            </label>
            <input
              id="career-phone"
              type="tel"
              placeholder="e.g. +91 98790 01603"
              value={formData.phone}
              onChange={(e) => {
                setFormData({ ...formData, phone: e.target.value });
                if (errors.phone) setErrors({ ...errors, phone: '' });
              }}
              className={`w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0F1E36]/15 ${
                errors.phone ? 'border-rose-600' : 'border-[#CBD5E1] focus:border-[#0F1E36]'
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

          {/* Position Applying For */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="career-position" className="text-xs sm:text-sm font-medium text-[#0F1E36]">
              Position Applying For <span className="text-[#C44572]">*</span>
            </label>
            <select
              id="career-position"
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border border-[#CBD5E1] text-sm text-[#0F1E36] font-medium focus:outline-none focus:border-[#0F1E36] focus:ring-2 focus:ring-[#0F1E36]/15"
            >
              {jobOpenings.map((job) => (
                <option key={job.id} value={job.title}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Experience Level */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="career-experience" className="text-xs sm:text-sm font-medium text-[#0F1E36]">
              Experience Level <span className="text-[#C44572]">*</span>
            </label>
            <select
              id="career-experience"
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
              className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border border-[#CBD5E1] text-sm text-[#0F172A] focus:outline-none focus:border-[#0F1E36] focus:ring-2 focus:ring-[#0F1E36]/15"
            >
              {experienceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Portfolio / LinkedIn URL */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="career-portfolio" className="text-xs sm:text-sm font-medium text-[#0F1E36]">
              Portfolio / LinkedIn URL (Optional)
            </label>
            <input
              id="career-portfolio"
              type="url"
              placeholder="https://linkedin.com/in/yourname"
              value={formData.portfolioUrl}
              onChange={(e) => {
                setFormData({ ...formData, portfolioUrl: e.target.value });
                if (errors.portfolioUrl) setErrors({ ...errors, portfolioUrl: '' });
              }}
              className={`w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0F1E36]/15 ${
                errors.portfolioUrl ? 'border-rose-600' : 'border-[#CBD5E1] focus:border-[#0F1E36]'
              }`}
            />
            {errors.portfolioUrl && (
              <span className="text-xs text-rose-700 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.portfolioUrl}
              </span>
            )}
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="career-skills" className="text-xs sm:text-sm font-medium text-[#0F1E36]">
            Relevant Skills <span className="text-[#C44572]">*</span>
          </label>
          <input
            id="career-skills"
            type="text"
            placeholder="e.g. Communication, Lead Generation, React, WordPress, Figma"
            value={formData.skills}
            onChange={(e) => {
              setFormData({ ...formData, skills: e.target.value });
              if (errors.skills) setErrors({ ...errors, skills: '' });
            }}
            className={`w-full min-h-[44px] px-3.5 rounded-[10px] bg-white border text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0F1E36]/15 ${
              errors.skills ? 'border-rose-600' : 'border-[#CBD5E1] focus:border-[#0F1E36]'
            }`}
            aria-required="true"
          />
          {errors.skills && (
            <span className="text-xs text-rose-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.skills}
            </span>
          )}
        </div>

        {/* Resume Upload (PDF Selection) */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="career-resume" className="text-xs sm:text-sm font-medium text-[#0F1E36]">
            Resume Selection (PDF only, max 5 MB)
          </label>

          <div className="rounded-[10px] border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4">
            {resumeFile ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-[10px] bg-white border border-[#E2E8F0] flex items-center justify-center text-[#C44572] shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-[#0F1E36] truncate">
                      {resumeFile.name}
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB &bull; Selected locally (not uploaded to any server)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="min-h-[36px] px-3 rounded-[10px] bg-white border border-[#CBD5E1] hover:border-[#0F1E36] text-xs font-semibold text-[#0F1E36] cursor-pointer"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    className="min-h-[36px] px-2.5 rounded-[10px] bg-white border border-[#CBD5E1] hover:border-rose-600 text-xs font-semibold text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                    aria-label="Remove selected resume PDF"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Upload className="w-5 h-5 text-[#64748B] shrink-0" />
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-[#0F1E36]">
                      Select your resume PDF for reference
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      PDF only, up to 5 MB. You will attach this file directly in your email or WhatsApp message.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[38px] px-4 rounded-[10px] bg-white border border-[#CBD5E1] hover:border-[#0F1E36] text-xs font-semibold text-[#0F1E36] shrink-0 cursor-pointer"
                >
                  Choose PDF
                </button>
              </div>
            )}

            <input
              ref={fileInputRef}
              id="career-resume"
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              className="sr-only"
            />
          </div>

          {resumeError && (
            <span className="text-xs text-rose-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {resumeError}
            </span>
          )}
        </div>

        {/* Short Introduction */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="career-intro" className="text-xs sm:text-sm font-medium text-[#0F1E36]">
            Short Introduction <span className="text-[#C44572]">*</span>
          </label>
          <textarea
            id="career-intro"
            rows={4}
            placeholder="Tell us about yourself, why you are interested in this role, and any relevant projects or experience..."
            value={formData.introduction}
            onChange={(e) => {
              setFormData({ ...formData, introduction: e.target.value });
              if (errors.introduction) setErrors({ ...errors, introduction: '' });
            }}
            className={`w-full p-3.5 rounded-[10px] bg-white border text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0F1E36]/15 ${
              errors.introduction ? 'border-rose-600' : 'border-[#CBD5E1] focus:border-[#0F1E36]'
            }`}
            aria-required="true"
          />
          {errors.introduction && (
            <span className="text-xs text-rose-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.introduction}
            </span>
          )}
        </div>

        {/* Privacy Notice */}
        <div className="p-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#475569] flex items-start gap-2.5 leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-[#0F1E36] shrink-0 mt-0.5" />
          <span>
            <strong className="text-[#0F1E36]">Privacy Notice:</strong> Your details are formatted locally in your browser and are not stored in any database or browser storage. Your application is only sent when you manually send the pre-filled email or WhatsApp message.
          </span>
        </div>

        {/* Instruction Box for Resume Attachment */}
        <div className="p-3.5 rounded-[10px] bg-[#FDF4F7] border border-[#F3C6D6] text-xs text-[#0F1E36] flex items-start gap-2.5 leading-relaxed">
          <Info className="w-4 h-4 text-[#C44572] shrink-0 mt-0.5" />
          <span>
            <strong>Important:</strong> Please attach your resume PDF to the email before sending (or share it separately as a WhatsApp document), because browser links cannot attach local files automatically.
          </span>
        </div>

        {actionNotice && (
          <div className="p-4 rounded-[10px] bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm leading-relaxed">
            {actionNotice}
          </div>
        )}

        {/* Submission Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={handleApplyViaEmail}
            disabled={!isFormReady}
            className="min-h-[48px] px-5 rounded-[10px] bg-[#0F1E36] hover:bg-[#162B4D] disabled:bg-[#94A3B8] disabled:cursor-not-allowed text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Apply via Email</span>
          </button>

          <button
            type="button"
            onClick={handleApplyViaWhatsApp}
            disabled={!isFormReady}
            className="min-h-[48px] px-5 rounded-[10px] bg-[#16A34A] hover:bg-[#15803D] disabled:bg-[#94A3B8] disabled:cursor-not-allowed text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Apply via WhatsApp</span>
          </button>
        </div>
      </form>
    </div>
  );
}
