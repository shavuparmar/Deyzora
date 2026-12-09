import { Link } from 'react-router-dom';
import { Mail, Phone, Globe, ArrowUp, MessageSquare, MapPin } from 'lucide-react';
import { footerNavigation } from '../../data/navigation';
import { companyInfo } from '../../data/company';
import { socialLinks } from '../../data/social';
import BrandLogo from '../common/BrandLogo';

export default function Footer() {
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0A0A0C] text-zinc-300 border-t border-white/10" id="footer">
      <div className="site-container pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Oversized Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-5 flex flex-col gap-5">
            <Link
              to="/"
              className="inline-flex w-fit rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3]"
              aria-label="Deyzora Infotech Home"
            >
              <BrandLogo variant="dark" />
            </Link>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md">
              Digital Product Studio, Web Engineering, Growth Marketing &amp; AI Creative Production. Operating from Surat, Gujarat, India for ambitious businesses worldwide.
            </p>

            {socialLinks.length > 0 && (
              <div className="flex items-center flex-wrap gap-2.5 pt-1">
                {socialLinks.map((social) => {
                  const IconComp = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-[10px] bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-[#0070F3] hover:border-[#0070F3] transition-colors"
                      aria-label={`Deyzora Infotech on ${social.name}`}
                    >
                      <IconComp className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-3.5">
            <h3 className="text-[11px] font-mono font-bold text-[#50E3C2] uppercase tracking-widest">
              Explore
            </h3>
            <ul className="flex flex-col gap-2 text-sm">
              {footerNavigation.quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-zinc-400 hover:text-white transition-colors inline-block py-0.5"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2 flex flex-col gap-3.5">
            <h3 className="text-[11px] font-mono font-bold text-[#50E3C2] uppercase tracking-widest">
              Services
            </h3>
            <ul className="flex flex-col gap-2 text-sm">
              {footerNavigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-zinc-400 hover:text-white transition-colors inline-block py-0.5"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <h3 className="text-[11px] font-mono font-bold text-[#50E3C2] uppercase tracking-widest">
              Direct Studio Channels
            </h3>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-start gap-2.5 text-zinc-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                <span>{companyInfo.email}</span>
              </a>

              <a
                href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0070F3] shrink-0" />
                <span>{companyInfo.phone}</span>
              </a>

              <div className="flex items-start gap-2.5 text-zinc-400">
                <MapPin className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                <span>{companyInfo.address}</span>
              </div>

              <a
                href={companyInfo.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4 text-[#0070F3] shrink-0" />
                <span>{companyInfo.websiteDisplay}</span>
              </a>

              <a
                href={`https://wa.me/${companyInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-[10px] bg-white/10 hover:bg-[#0070F3] text-white text-xs font-semibold transition-colors w-fit"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="text-center md:text-left">
            &copy; {new Date().getFullYear()} {companyInfo.name}. Crafted in Surat, Gujarat, India.
          </div>

          <div className="flex items-center gap-x-5 gap-y-2 flex-wrap justify-center">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
            <Link to="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <Link to="/sitemap" className="hover:text-white transition-colors">
              Sitemap
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-[10px] bg-white/10 hover:bg-[#0070F3] text-white font-medium transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#50E3C2]" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
