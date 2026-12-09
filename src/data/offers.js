/**
 * Centralized Frontend-Only Special Offers Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to:
 * - Update offer titles, descriptions, and validity dates
 * - Update included features, exclusions, and terms
 * - Activate or deactivate offers (active: true | false)
 * - Add future promotions without editing section layout code
 */

export const specialOffersConfig = {
  sectionTitle: 'Special Offers',
  supportingHeading: 'Great Opportunities. Better Digital Experiences.',
  description:
    'Explore our current promotion below. All offers are managed transparently with clearly stated scope, exclusions, and eligibility terms.',
};

export const offers = [
  {
    id: 'free-website-starter-offer',
    active: true,
    badge: 'Active Promotion',
    title: 'Free Website Starter Offer',
    subtitle: 'Get Your Business Online with a Free Website.',
    description:
      'Start your digital journey with a professionally structured starter website at ₹0 website development charge.',
    priceLabel: '₹0 Website Development',
    originalPrice: 'Standard 5-page build starts at ₹2,499',
    validity: 'Valid through March 31, 2027 (Limited slots)',
    features: [
      'Website development charge: ₹0',
      'Up to 5 pages',
      'Responsive design',
      'Basic business information and website layout',
      'WhatsApp contact button',
    ],
    exclusions: [
      'Domain is not included',
      'Hosting is not included',
      'Paid themes and plugins are not included',
      'Third-party subscriptions are not included',
      'Advanced SEO, custom backend, complex eCommerce, and ongoing maintenance are not included',
      'Additional pages or custom requirements may involve extra charges',
    ],
    terms: [
      'Maximum 5 pages included under this offer',
      'One starter website per eligible business or customer',
      'Domain and hosting must be arranged and paid separately by the customer',
      'Third-party subscription charges remain separate',
      'Additional pages or custom functionality outside the offer scope are chargeable',
      'Offer availability and eligibility are subject to confirmation before kickoff',
    ],
    buttonText: 'Claim This Offer',
    whatsappMessage: [
      'Hello Deyzora Infotech!',
      'I am interested in your Free Website Starter Offer.',
      'Please share the eligibility, included features, exclusions, and any additional charges.',
      'Thank you!',
    ].join('\n'),
  },
];
