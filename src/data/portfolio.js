export const portfolioCategories = [
  { id: 'all', label: 'All Work' },
  { id: 'Website Development', label: 'Website Development' },
  { id: 'WordPress', label: 'WordPress' },
  { id: 'E-commerce', label: 'E-commerce' },
  { id: 'Branding', label: 'Branding' },
  { id: 'Graphic Design', label: 'Graphic Design' },
  { id: 'AI Creative Campaigns', label: 'AI Creative Campaigns' },
  { id: 'Digital Marketing', label: 'Digital Marketing' },
];

export const portfolioProjects = [
  {
    id: 'deyzora-agency-live',
    slug: 'deyzora-infotech-agency-platform',
    title: 'Deyzora Infotech Digital Agency Platform',
    category: 'Website Development',
    filterCategories: ['Website Development', 'Digital Marketing'],
    status: 'Live Project',
    isDemo: false,
    featured: true,
    liveUrl: 'https://deyzora.vercel.app',
    description:
      'Production frontend-only agency platform engineered in React and Tailwind CSS with structured schema SEO, responsive bento grids, and direct WhatsApp and Email conversion flows.',
    overview:
      'Designed and built in-house by Deyzora Infotech to showcase digital growth services, transparent pricing, AI Creative Studio capabilities, and responsive craft across 320px to 3440px displays.',
    challenge:
      'Present broad multi-disciplinary agency capabilities cleanly without visual clutter, slow third-party scripts, or backend dependencies.',
    solution:
      'Implemented modular React components, per-route JSON-LD & Open Graph SEO metadata, centralized data configs, and validated direct WhatsApp/mailto integrations.',
    deliverables: [
      'Responsive agency interface & custom SVG iconography',
      'Automated XML sitemap & per-route SEO schema system',
      'Service catalog, AI Studio showcase & career application flow',
    ],
    tech: ['React', 'Tailwind CSS', 'SEO & Schema', 'Responsive Architecture'],
    previewType: 'agency',
  },
  {
    id: 'boutique-shopify-demo',
    slug: 'retail-shopify-storefront-concept',
    title: 'Apparel & Boutique Shopify Storefront',
    category: 'E-commerce',
    filterCategories: ['E-commerce', 'Website Development'],
    status: 'Demo Concept',
    isDemo: true,
    featured: true,
    liveUrl: null,
    description:
      'Demo e-commerce storefront architecture illustrating clean product collections, color/size swatch usability, and thumb-friendly mobile checkout navigation.',
    overview:
      'A studio concept crafted to show D2C retail brands how structured collection pages, policy transparency, and sharp product photography lift buyer confidence.',
    challenge:
      'Many small e-commerce storefronts bury sizing details and shipping policies under cluttered banners.',
    solution:
      'Built a minimalist product grid with clean collection hierarchy, scannable product specification cards, and streamlined cart navigation.',
    deliverables: [
      'Storefront homepage & collection grid layout',
      'Mobile product page variant & sizing structure',
      'Essential store policies & shipping info template',
    ],
    tech: ['Shopify Architecture', 'Collection UX', 'Mobile Storefront'],
    previewType: 'store',
  },
  {
    id: 'local-business-wp-demo',
    slug: 'multi-page-wordpress-service-concept',
    title: 'Multi-Page Service & Advisory WordPress Layout',
    category: 'WordPress',
    filterCategories: ['WordPress', 'Website Development'],
    status: 'Demo Concept',
    isDemo: true,
    featured: true,
    liveUrl: null,
    description:
      'Demo 5-page WordPress business layout built for local firms, consultants, and clinics requiring clean mobile hierarchy and easy team content editing.',
    overview:
      'Concept structure designed around WordPress Block/Elementor architecture with integrated WhatsApp click-to-chat and structured service breakdowns.',
    challenge:
      'Local service firms often struggle with bloated WordPress themes that break on phones and confuse prospective callers.',
    solution:
      'Structured lightweight 5-page navigation pairing clean service blocks, clear FAQ responses, and immediate WhatsApp routing.',
    deliverables: [
      'Editable 5-page corporate WordPress structure',
      'Service overview & FAQ presentation modules',
      'Mobile-verified header & WhatsApp enquiry links',
    ],
    tech: ['WordPress CMS', 'Clean Theme Setup', 'WhatsApp Integration'],
    previewType: 'business',
  },
  {
    id: 'clinic-portal-demo',
    slug: 'healthcare-clinic-appointment-concept',
    title: 'Clinic Consultation & Booking Interface Concept',
    category: 'Website Development',
    filterCategories: ['Website Development'],
    status: 'Demo Concept',
    isDemo: true,
    featured: true,
    liveUrl: null,
    description:
      'Demo service interface demonstrating clear consultation timings, specialist cards, and smartphone-first appointment enquiry routing.',
    overview:
      'Interface concept built in React showing how local healthcare clinics and service providers can present scheduling clarity cleanly.',
    challenge:
      'Patients visiting clinic websites on phones need doctor availability and booking access within seconds.',
    solution:
      'Composed scannable doctor summary cards, clear slot indicators, and one-tap WhatsApp booking initiation.',
    deliverables: [
      'Specialist schedule & consultation layout',
      'Accessible mobile booking CTA',
      'Responsive clean card architecture',
    ],
    tech: ['React', 'Tailwind CSS', 'UI/UX Concept'],
    previewType: 'clinic',
  },
  {
    id: 'ai-campaign-specimen',
    slug: 'ai-product-campaign-studio-specimen',
    title: 'AI Creative Studio — Product & Ad Visual Campaign',
    category: 'AI Creative Campaigns',
    filterCategories: ['AI Creative Campaigns', 'Graphic Design'],
    status: 'Studio Concept',
    isDemo: true,
    featured: false,
    liveUrl: null,
    description:
      'Studio specimen series demonstrating AI product staging, contrast ad banners, and cohesive social reel concepts assembled under strict brand guidelines.',
    overview:
      'Created inside Deyzora AI Creative Studio to showcase how generative visuals and human typography elevate digital campaigns cleanly.',
    challenge:
      'Raw AI images often look inconsistent across ad placements unless guided by deliberate art direction and layout discipline.',
    solution:
      'Established controlled lighting prompts paired with unified typographic templates for Instagram, display ads, and storefront heroes.',
    deliverables: [
      'AI product scene series',
      'Ad banner typography system',
      'Short-form vertical reel concept frames',
    ],
    tech: ['AI Image Direction', 'Figma Layout', 'Campaign Assets'],
    previewType: 'aistudio',
  },
  {
    id: 'brand-identity-concept',
    slug: 'minimalist-brand-identity-system',
    title: 'Minimalist Brand Identity & Poster Kit',
    category: 'Branding',
    filterCategories: ['Branding', 'Graphic Design'],
    status: 'Studio Concept',
    isDemo: true,
    featured: false,
    liveUrl: null,
    description:
      'Studio identity concept showcasing geometric logo construction, disciplined color tokens, business cards, and matching promotional posters.',
    overview:
      'Identity specimen built to illustrate cohesive visual systems spanning web UI, stationery, and social campaign posters.',
    challenge:
      'Emerging brands need marks and templates that hold sharpness at both favicon scale and print poster sizes.',
    solution:
      'Designed geometric vector construction paired with high-contrast color usage guides and social grid templates.',
    deliverables: [
      'Geometric monogram & logotype system',
      'Color token & typography reference sheet',
      'Matching social poster & brochure grid',
    ],
    tech: ['Vector Branding', 'Typography System', 'Print & Social'],
    previewType: 'branding',
  },
  {
    id: 'marketing-funnel-concept',
    slug: 'digital-marketing-seo-funnel-concept',
    title: 'Search & Paid Social Lead Funnel Architecture',
    category: 'Digital Marketing',
    filterCategories: ['Digital Marketing', 'Website Development'],
    status: 'Studio Concept',
    isDemo: true,
    featured: false,
    liveUrl: null,
    description:
      'Campaign blueprint mapping Google Ads search intent, Instagram creative hooks, and dedicated conversion landing pages for lead generation.',
    overview:
      'Strategic blueprint showing how digital marketing channels and fast landing pages reinforce one another to lower acquisition friction.',
    challenge:
      'Ad clicks frequently bounce when campaign messaging does not match the destination landing page.',
    solution:
      'Aligned keyword/ad angle groups directly with matching landing page sections, FAQs, and WhatsApp CTA triggers.',
    deliverables: [
      'Search & Meta audience campaign map',
      'Message-matched landing wireframe',
      'GTM / Analytics tracking structure',
    ],
    tech: ['Google Ads Strategy', 'Meta Funnel', 'SEO Alignment'],
    previewType: 'marketing',
  },
];
