import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  LayoutTemplate,
  ShoppingBag,
  Globe,
  Palette,
  Search,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Phone,
  PenTool,
  Megaphone,
  TrendingUp,
  Compass,
  Wand2,
} from 'lucide-react';
import { mainNavigation, megaMenuServices } from '../../data/navigation';
import { companyInfo } from '../../data/company';
import { buildWhatsAppUrl } from '../../utils/contactLinks';
import BrandLogo from '../common/BrandLogo';

const iconMap = {
  LayoutTemplate,
  ShoppingBag,
  Globe,
  Palette,
  Search,
  Sparkles,
  ShieldCheck,
  PenTool,
  Megaphone,
  TrendingUp,
  Compass,
  Wand2,
};

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop?.();
    } else {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
    }
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
    };
  }, [mobileMenuOpen]);

  const isNavItemActive = (path) => {
    if (path === '/') return location.pathname === '/' && !location.hash;
    if (path.startsWith('/#')) {
      return location.pathname === '/' && location.hash === path.slice(1);
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#F4F3EF]/95 backdrop-blur-md border-[#DFDDD6]'
            : 'bg-[#F4F3EF]/90 backdrop-blur-sm border-transparent'
        }`}
      >
        <div className="site-container">
          <div className="flex items-center justify-between h-16 sm:h-[78px] gap-3">
            {/* Deyzora Logo */}
            <Link
              to="/"
              className="flex items-center shrink-0 rounded-[10px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3]"
              aria-label="Deyzora Infotech Home Page"
            >
              <BrandLogo variant="light" />
            </Link>

            {/* Editorial Navigation with layoutId motion indicator */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Main Navigation"
            >
              {mainNavigation.map((item) => {
                if (item.name === 'Services') {
                  const active = isNavItemActive('/services');
                  return (
                    <div
                      key={item.name}
                      className="relative"
                      onMouseEnter={() => setMegaMenuOpen(true)}
                      onMouseLeave={() => setMegaMenuOpen(false)}
                    >
                      <Link
                        to="/services"
                        className={`px-3 xl:px-3.5 py-2 text-xs xl:text-sm font-medium inline-flex items-center gap-1 transition-colors whitespace-nowrap relative ${
                          active || megaMenuOpen
                            ? 'text-[#0A0A0C] font-semibold'
                            : 'text-[#55555E] hover:text-[#0A0A0C]'
                        }`}
                        aria-current={active ? 'page' : undefined}
                      >
                        <span>Services</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            megaMenuOpen ? 'rotate-180 text-[#0070F3]' : ''
                          }`}
                        />
                        {active && (
                          <motion.span
                            layoutId="nav-active-bar"
                            className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#0070F3]"
                            aria-hidden="true"
                          />
                        )}
                      </Link>

                      <AnimatePresence>
                        {megaMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[min(920px,92vw)] z-50"
                          >
                            <div className="bg-[#0A0A0C] text-white border border-white/15 rounded-[10px] p-6 shadow-2xl grid grid-cols-3 gap-6">
                              {Object.entries(megaMenuServices).map(([category, links]) => (
                                <div key={category} className="flex flex-col gap-2">
                                  <h4 className="text-[11px] font-mono font-bold text-[#50E3C2] uppercase tracking-wider px-2 pb-2 border-b border-white/10">
                                    {category === 'WebAndSolutions'
                                      ? 'Websites & Support'
                                      : category === 'DigitalMarketing'
                                        ? 'Digital Marketing'
                                        : 'AI Studio & Design'}
                                  </h4>
                                  <div className="flex flex-col gap-0.5">
                                    {links.map((link) => {
                                      const IconComp = iconMap[link.icon] || LayoutTemplate;
                                      return (
                                        <Link
                                          key={link.name}
                                          to={link.path}
                                          onClick={() => setMegaMenuOpen(false)}
                                          className="p-2.5 rounded-[10px] hover:bg-white/10 transition-colors group flex items-start gap-2.5"
                                        >
                                          <div className="p-1.5 rounded-[8px] bg-white/10 text-[#50E3C2] group-hover:bg-[#0070F3] group-hover:text-white transition-colors shrink-0">
                                            <IconComp className="w-4 h-4" />
                                          </div>
                                          <div className="min-w-0">
                                            <div className="text-xs font-semibold text-white group-hover:text-[#50E3C2] transition-colors truncate">
                                              {link.name}
                                            </div>
                                            <div className="text-[11px] text-zinc-400 leading-tight">
                                              {link.desc}
                                            </div>
                                          </div>
                                        </Link>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                const active = isNavItemActive(item.path);
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3 py-2 text-xs xl:text-sm font-medium transition-colors whitespace-nowrap relative ${
                      active
                        ? 'text-[#0A0A0C] font-semibold'
                        : 'text-[#55555E] hover:text-[#0A0A0C]'
                    }`}
                  >
                    {item.name}
                    {active && (
                      <motion.span
                        layoutId="nav-active-bar"
                        className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#0070F3]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Prominent "Start a Project" CTA & Mobile Toggle */}
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                to="/#contact-enquiry"
                className="hidden sm:inline-flex items-center gap-2 bg-[#0A0A0C] hover:bg-[#0070F3] text-white font-semibold text-xs sm:text-sm px-4 xl:px-5 min-h-[42px] rounded-[10px] transition-colors whitespace-nowrap"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[10px] bg-white border border-[#DFDDD6] text-[#0A0A0C] hover:bg-[#E8E6E0] transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Studio Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 sm:top-[78px] bottom-0 z-40 bg-[#0A0A0C] text-white overflow-y-auto lg:hidden"
          >
            <div className="w-full max-w-lg mx-auto px-5 py-7 flex flex-col gap-6">
              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                {mainNavigation.map((item) => {
                  if (item.name === 'Services') {
                    const active = isNavItemActive('/services');
                    return (
                      <div key={item.name} className="flex flex-col border-b border-white/10">
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            to="/services"
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex-1 min-h-[50px] flex items-center text-lg font-display font-bold transition-colors ${
                              active ? 'text-[#50E3C2]' : 'text-white hover:text-[#50E3C2]'
                            }`}
                          >
                            Services
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen((prev) => !prev)}
                            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[10px] text-zinc-400 hover:text-white cursor-pointer"
                            aria-label="Toggle service sub-links"
                            aria-expanded={mobileServicesOpen}
                          >
                            <ChevronDown
                              className={`w-5 h-5 transition-transform ${
                                mobileServicesOpen ? 'rotate-180 text-[#50E3C2]' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <AnimatePresence>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pl-3 pb-3 flex flex-col gap-1 border-l border-[#0070F3]"
                            >
                              {Object.values(megaMenuServices)
                                .flat()
                                .map((link) => (
                                  <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="min-h-[38px] px-2 flex items-center text-sm text-zinc-300 hover:text-white"
                                  >
                                    {link.name}
                                  </Link>
                                ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  const active = isNavItemActive(item.path);
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`min-h-[50px] flex items-center justify-between border-b border-white/10 text-lg font-display font-bold transition-colors ${
                        active ? 'text-[#50E3C2]' : 'text-white hover:text-[#50E3C2]'
                      }`}
                    >
                      <span>{item.name}</span>
                      <ArrowRight className="w-4 h-4 text-zinc-500" />
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-2 flex flex-col gap-3">
                <Link
                  to="/#contact-enquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[48px] bg-[#0070F3] hover:bg-[#0058CC] text-white rounded-[10px] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={buildWhatsAppUrl('Hello Deyzora Infotech! I would like to discuss a project.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] text-center text-xs text-zinc-300 hover:text-white transition-colors flex items-center justify-center gap-1.5 border border-white/15 rounded-[10px] bg-white/5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#50E3C2]" />
                  <span>
                    WhatsApp:{' '}
                    <strong className="text-white">{companyInfo.phone}</strong>
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
