import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { services } from '../src/data/services.js';
import {
  pricingCategories,
  pricingPlans,
  designBrandingPricing,
  maintenanceSupportPricing,
  pricingProfitabilityRules,
  budgetRangeOptions,
} from '../src/data/pricing.js';
import { offers } from '../src/data/offers.js';
import { faqs } from '../src/data/faq.js';
import { jobOpenings, bdeGuide } from '../src/data/careers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test('Public Route Integrity: App.jsx wires all agency pages including AI Creative Studio and excludes auth/portal routes', () => {
  const appPath = path.resolve(__dirname, '../src/App.jsx');
  const appContent = fs.readFileSync(appPath, 'utf-8');

  [
    'about',
    'services',
    'ai-creative-studio',
    'pricing',
    'portfolio',
    'careers',
    'contact',
    'faq',
  ].forEach((route) => {
    assert.ok(appContent.includes(`path="${route}"`), `Missing route: ${route}`);
  });

  ['AuthProvider', 'ProtectedRoute', 'CustomerLogin', 'AdminLogin', 'malik', 'supabase'].forEach((term) => {
    assert.equal(appContent.includes(term), false, `Forbidden legacy auth/portal reference: ${term}`);
  });
});

test('Hero Section Purity: HeroSection matches new editorial headline and contains no pricing or budget forms', () => {
  const heroPath = path.resolve(__dirname, '../src/components/sections/HeroSection.jsx');
  const heroContent = fs.readFileSync(heroPath, 'utf-8');

  assert.ok(heroContent.includes('WE MAKE'));
  assert.ok(heroContent.includes('MATTER.'));
  assert.ok(heroContent.includes('Start a Project'));
  assert.ok(heroContent.includes('Explore Selected Work'));
  assert.equal(heroContent.includes('₹'), false, 'HeroSection must not display package prices');
  assert.equal(heroContent.includes('1,499'), false, 'HeroSection must not contain pricing figures');
});

test('Homepage Section Sequence & Single Contact Rule: Matches story-driven flow with single Contact section', () => {
  const homePath = path.resolve(__dirname, '../src/pages/Home.jsx');
  const homeContent = fs.readFileSync(homePath, 'utf-8');

  const expectedOrder = [
    '<HeroSection',
    '<TrustIntroSection',
    '<ServicesBento',
    '<ExpertiseShowcase',
    '<FeaturedProjects',
    '<AiStudioShowcase',
    '<ProcessTimeline',
    '<IndustriesSection',
    '<SpecialOffersSection',
    '<FAQPreview',
    '<FinalCTASection',
    '<ContactSection',
  ];

  let lastIndex = -1;
  expectedOrder.forEach((tag) => {
    const idx = homeContent.indexOf(tag);
    assert.ok(idx > lastIndex, `Section ${tag} missing or out of order in Home.jsx`);
    lastIndex = idx;
  });

  const contactMatches = homeContent.match(/<ContactSection/g) || [];
  assert.equal(contactMatches.length, 1, 'Home.jsx must render ContactSection exactly once');
  assert.equal(homeContent.includes('<ContactCTA'), false, 'Home.jsx must not render ContactCTA');
});

test('Centralized Offers Config: Supports active toggle and Free Website Starter Offer', () => {
  assert.ok(Array.isArray(offers) && offers.length >= 1);
  const freeOffer = offers.find((o) => o.id === 'free-website-starter-offer');
  assert.ok(freeOffer, 'Free Website Starter Offer must exist in src/data/offers.js');
  assert.equal(freeOffer.active, true);
  assert.equal(freeOffer.buttonText, 'Claim This Offer');
  assert.ok(freeOffer.validity && freeOffer.validity.length > 0);
  assert.ok(freeOffer.features.includes('Website development charge: ₹0'));
  assert.ok(freeOffer.features.includes('Up to 5 pages'));
  assert.ok(freeOffer.exclusions.includes('Domain is not included'));
  assert.ok(freeOffer.exclusions.includes('Hosting is not included'));
  assert.ok(freeOffer.whatsappMessage.includes('Free Website Starter Offer'));
});

test('Services Catalog: Covers all 5 core pillars including Website Dev, Marketing, AI Studio & Tech Solutions', () => {
  assert.ok(services.length >= 16);
  const titles = services.map((s) => s.title);
  [
    'Custom Website Development',
    'Business Website Development',
    'Landing Page Development',
    'WordPress Development',
    'Shopify Development',
    'eCommerce Website Development',
    'Website Redesign',
    'Social Media Marketing & Management',
    'Google Ads & Lead Generation',
    'SEO & Search Optimization',
    'AI Creative Studio',
    'Graphic Design',
    'Logo & Brand Identity',
    'Social Media Creatives & Posters',
    'Website Maintenance & Tech Solutions',
    'Custom Web Applications & Tech Consulting',
  ].forEach((requiredTitle) => {
    assert.ok(titles.includes(requiredTitle), `Missing service: ${requiredTitle}`);
  });
});

test('Pricing & Profitability Rules: Includes 5 categories, 9 core plans with revisions & budget ranges', () => {
  assert.equal(pricingCategories.length, 5);
  assert.equal(pricingPlans.length, 9);
  pricingPlans.forEach((p) => {
    assert.ok(p.revisions, `Missing revision limit on ${p.name}`);
    assert.ok(p.deliveryExpectation, `Missing delivery expectation on ${p.name}`);
    assert.ok(p.idealFor, `Missing intended customer on ${p.name}`);
  });
  assert.ok(designBrandingPricing.length >= 4);
  assert.ok(maintenanceSupportPricing.length >= 4);
  assert.ok(pricingProfitabilityRules.included.length >= 3);
  assert.ok(pricingProfitabilityRules.notIncluded.length >= 4);
  assert.ok(pricingProfitabilityRules.additionalServices.length >= 4);
  assert.deepEqual(budgetRangeOptions, [
    'Under ₹1,500',
    '₹1,500–₹3,000',
    '₹3,000–₹5,000',
    '₹5,000–₹10,000',
    '₹10,000+',
    'Custom Budget',
  ]);
});

test('FAQs & Careers Data: Includes 11 FAQs and 13 honest Careers/Talent Pool categories', () => {
  assert.equal(faqs.length, 11);
  assert.equal(jobOpenings.length, 13);
  const roles = jobOpenings.map((j) => j.title);
  assert.ok(roles.includes('Business Development Executive'));
  assert.ok(roles.includes('AI Creative Designer'));
  assert.ok(bdeGuide.steps.length === 4);
});

test('Signature Editorial Copy: AI Studio CTA & Careers Hero match creative direction', () => {
  const aiShowcasePath = path.resolve(__dirname, '../src/components/sections/AiStudioShowcase.jsx');
  const careersPagePath = path.resolve(__dirname, '../src/pages/CareersPage.jsx');
  const aiShowcaseContent = fs.readFileSync(aiShowcasePath, 'utf-8');
  const careersContent = fs.readFileSync(careersPagePath, 'utf-8');

  assert.ok(aiShowcaseContent.includes("Let&apos;s Create Something Extraordinary."));
  assert.ok(careersContent.includes('Good Ideas Need'));
});
