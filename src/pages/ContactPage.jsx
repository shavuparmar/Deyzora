import { useSearchParams } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import ContactSection from '../components/sections/ContactSection';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const prefilledPlan = searchParams.get('plan') || '';

  return (
    <div className="bg-white text-[#27272A] min-h-screen">
      <SeoHead
        title="Contact Deyzora Infotech | Start a Project via WhatsApp or Email"
        description="Contact Deyzora Infotech in Surat, India at deyzorainfotech@gmail.com or +91 9879001603 to discuss websites, WordPress, Shopify, digital marketing, or AI creative campaigns."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      {/* Contact Hero Header */}
      <section className="section-space studio-obsidian text-white border-b border-white/10">
        <div className="site-container">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-widest bg-[#0070F3] text-white mb-4">
              Start a Project
            </span>
            <h1 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-4">
              LET&apos;S{' '}
              <span className="font-editorial lowercase font-normal text-[#50E3C2]">
                talk
              </span>
              .
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 max-w-[60ch] leading-relaxed">
              Send your brief directly via WhatsApp, Email, or phone call. Every submission validates locally cleanly in your browser.
            </p>
          </div>
        </div>
      </section>

      <ContactSection prefilledPlan={prefilledPlan} isStandalonePage />
    </div>
  );
}
