import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = process.env.VITE_SITE_URL || 'https://deyzora.vercel.app';

const serviceSlugs = [
  'website-development',
  'business-website',
  'landing-page-development',
  'wordpress-development',
  'shopify-development',
  'ecommerce-solutions',
  'website-redesign',
  'social-media-marketing',
  'google-ads-lead-generation',
  'seo-services',
  'content-strategy',
  'ai-creative-studio',
  'graphic-design',
  'logo-and-branding',
  'social-media-posters',
  'website-maintenance',
  'web-applications',
];

const portfolioSlugs = [
  'deyzora-infotech-agency-platform',
  'retail-shopify-storefront-concept',
  'multi-page-wordpress-service-concept',
  'healthcare-clinic-appointment-concept',
  'ai-product-campaign-studio-specimen',
  'minimalist-brand-identity-system',
  'digital-marketing-seo-funnel-concept',
];

const publicStaticRoutes = [
  '/',
  '/about',
  '/services',
  '/ai-creative-studio',
  '/portfolio',
  '/pricing',
  '/careers',
  '/contact',
  '/faq',
  '/privacy-policy',
  '/terms-and-conditions',
  '/refund-policy',
  '/cookie-policy',
  '/sitemap',
];

const allRoutes = [
  ...publicStaticRoutes,
  ...serviceSlugs.map((slug) => `/services/${slug}`),
  ...portfolioSlugs.map((slug) => `/portfolio/${slug}`),
];

const uniqueRoutes = [...new Set(allRoutes)];
const today = new Date().toISOString().split('T')[0];

const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueRoutes
  .map((route) => {
    let priority = '0.6';
    let changefreq = 'monthly';
    if (route === '/') {
      priority = '1.0';
      changefreq = 'weekly';
    } else if (
      ['/services', '/ai-creative-studio', '/portfolio', '/pricing', '/careers', '/contact', '/about'].includes(
        route
      )
    ) {
      priority = '0.9';
      changefreq = 'weekly';
    } else if (route.startsWith('/services/') || route.startsWith('/portfolio/')) {
      priority = '0.8';
      changefreq = 'weekly';
    }

    return `  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

const publicDir = path.join(__dirname, 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapContent.trim());
console.log(`Generated sitemap.xml with ${uniqueRoutes.length} public URLs.`);

const robotsContent = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsContent.trim());
console.log('Generated robots.txt successfully.');
