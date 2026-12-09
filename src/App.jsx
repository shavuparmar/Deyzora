import { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';

import Layout from './components/layout/Layout';
import CookieConsent from './components/common/CookieConsent';

// Core public pages
import Home from './pages/Home';
import About from './pages/About';
import ContactPage from './pages/ContactPage';

// Lazy loaded public pages
const ServicesPage = lazy(() => import('./pages/services/ServicesPage'));
const ServiceDetails = lazy(() => import('./pages/services/ServiceDetails'));
const AiCreativeStudioPage = lazy(() => import('./pages/AiCreativeStudioPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const ProjectDetailsPage = lazy(() => import('./pages/ProjectDetailsPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));

// Legal & directory pages
const PrivacyPolicy = lazy(() => import('./pages/legal/PrivacyPolicy'));
const TermsConditions = lazy(() => import('./pages/legal/TermsConditions'));
const RefundPolicy = lazy(() => import('./pages/legal/RefundPolicy'));
const CookiePolicy = lazy(() => import('./pages/legal/CookiePolicy'));
const Sitemap = lazy(() => import('./pages/legal/Sitemap'));

const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoader = () => (
  <div className="min-h-[70vh] flex items-center justify-center bg-[#FAFAFA]">
    <div
      className="w-8 h-8 border-[2.5px] border-[#09090B] border-t-transparent rounded-full animate-spin"
      aria-label="Loading page"
    />
  </div>
);

function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 1.5,
      infinite: false,
    });

    window.__lenis = lenis;
    let rafId;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      window.__lenis = null;
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <CookieConsent />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="services/:slug" element={<ServiceDetails />} />
              <Route path="ai-creative-studio" element={<AiCreativeStudioPage />} />
              <Route path="pricing" element={<PricingPage />} />
              <Route path="portfolio" element={<PortfolioPage />} />
              <Route path="portfolio/:slug" element={<ProjectDetailsPage />} />
              <Route path="projects" element={<Navigate to="/portfolio" replace />} />
              <Route path="careers" element={<CareersPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="faq" element={<FAQPage />} />

              {/* Legal & Directory Routes */}
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="privacy" element={<Navigate to="/privacy-policy" replace />} />
              <Route path="terms-and-conditions" element={<TermsConditions />} />
              <Route path="terms-conditions" element={<Navigate to="/terms-and-conditions" replace />} />
              <Route path="terms" element={<Navigate to="/terms-and-conditions" replace />} />
              <Route path="refund-policy" element={<RefundPolicy />} />
              <Route path="cookie-policy" element={<CookiePolicy />} />
              <Route path="cookies" element={<Navigate to="/cookie-policy" replace />} />
              <Route path="sitemap" element={<Sitemap />} />

              {/* Clean 404 Fallback */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
