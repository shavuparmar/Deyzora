import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, ShieldCheck } from 'lucide-react';

export default function CookieConsent() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto z-30 max-w-sm">
      <div className="bg-white border border-[#E2E8F0] rounded-[10px] p-4 sm:p-5 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-[10px] bg-[#FDF4F7] border border-[#F3C6D6] flex items-center justify-center text-[#C44572] shrink-0 mt-0.5">
            <Cookie className="w-4 h-4" />
          </div>

          <div className="space-y-1.5">
            <h4 className="text-xs sm:text-sm font-bold text-[#0F1E36] flex items-center gap-1.5">
              <span>Privacy Notice</span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              This website runs locally in your browser without storing form data. Enquiries open directly via WhatsApp or email.
            </p>

            <div className="pt-1.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setDismissed(true)}
                className="min-h-[36px] px-3.5 py-1.5 rounded-[10px] bg-[#0F1E36] hover:bg-[#162B4D] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Got It
              </button>
              <Link
                to="/privacy-policy"
                className="text-xs text-[#475569] hover:text-[#0F1E36] underline ml-1"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
