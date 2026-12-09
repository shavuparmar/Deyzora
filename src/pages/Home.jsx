import SeoHead from '../components/common/SeoHead';
import { faqs } from '../data/faq';
import HeroSection from '../components/sections/HeroSection';
import TrustIntroSection from '../components/sections/TrustIntroSection';
import ServicesBento from '../components/sections/ServicesBento';
import ExpertiseShowcase from '../components/sections/ExpertiseShowcase';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import AiStudioShowcase from '../components/sections/AiStudioShowcase';
import ProcessTimeline from '../components/sections/ProcessTimeline';
import IndustriesSection from '../components/sections/IndustriesSection';
import SpecialOffersSection from '../components/sections/SpecialOffersSection';
import FAQPreview from '../components/sections/FAQPreview';
import FinalCTASection from '../components/sections/FinalCTASection';
import ContactSection from '../components/sections/ContactSection';

export default function Home() {
  return (
    <div className="w-full bg-[#F4F3EF] text-[#1E1E22]">
      <SeoHead
        title="Deyzora Infotech | Creative Technology, Web Development, Marketing & AI Studio"
        description="We Make Digital Matter. Deyzora Infotech combines custom web development, WordPress, Shopify, digital marketing, branding, and AI creative studio production for businesses in India and worldwide."
        path="/"
        keywords="Web Development Company India, Website Development Services, Digital Marketing Agency India, WordPress Development, Shopify Development, SEO Services, AI Image Creation Services, AI Content Creation, Graphic Design Services, Surat Gujarat India"
        faqItems={faqs}
      />

      {/* Editorial Monumental Hero */}
      <HeroSection />

      {/* 01 — Introduction (Obsidian Manifesto & Marquee) */}
      <TrustIntroSection />

      {/* 02 — What We Do (Architectural Stripes) */}
      <ServicesBento />

      {/* 03 — Our Expertise (Interactive 5-Pillar Stage) */}
      <ExpertiseShowcase />

      {/* 04 — Selected Work (Visual-First Exhibition) */}
      <FeaturedProjects />

      {/* 05 — Digital Creative Studio (Signature AI Visuals Gallery) */}
      <AiStudioShowcase />

      {/* 06 — Our Approach (Open Six-Phase Methodology) */}
      <ProcessTimeline />

      {/* 07 — Who We Work With */}
      <IndustriesSection />

      {/* Editable Engagement Offer (src/data/offers.js) */}
      <SpecialOffersSection />

      {/* Frequently Asked Questions */}
      <FAQPreview />

      {/* 08 — Let's Build Something (Bold Final CTA + Single Contact) */}
      <FinalCTASection />

      {/* Single Contact Section directly before Single Footer */}
      <ContactSection />
    </div>
  );
}
