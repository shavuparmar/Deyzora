import { Helmet } from 'react-helmet-async';
import { companyInfo } from '../../data/company';

const SITE_URL = companyInfo.website || 'https://deyzora.vercel.app';

export default function SeoHead({
  title,
  description,
  path = '/',
  type = 'website',
  keywords = '',
  breadcrumbs = null,
  serviceSchema = null,
  faqItems = null,
}) {
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const ogImage = `${SITE_URL}/mainlogo.png`;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    name: companyInfo.name,
    url: SITE_URL,
    logo: ogImage,
    description: companyInfo.description,
    email: companyInfo.email,
    telephone: companyInfo.phone,
    areaServed: ['India', 'Worldwide'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Surat',
      addressRegion: 'Gujarat',
      postalCode: '395007',
      addressCountry: 'IN',
    },
    sameAs: Object.values(companyInfo.socialLinks || {}).filter(Boolean),
  };

  const websiteSchema =
    path === '/'
      ? {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: companyInfo.name,
          url: SITE_URL,
        }
      : null;

  const breadcrumbSchema =
    Array.isArray(breadcrumbs) && breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: crumb.name,
            item: `${SITE_URL}${crumb.path}`,
          })),
        }
      : null;

  const serviceJsonLd = serviceSchema
    ? {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: serviceSchema.name,
        description: serviceSchema.description,
        serviceType: serviceSchema.category,
        provider: {
          '@type': 'Organization',
          name: companyInfo.name,
          url: SITE_URL,
        },
        areaServed: ['India', 'Worldwide'],
      }
    : null;

  const faqSchema =
    Array.isArray(faqItems) && faqItems.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={companyInfo.name} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      {websiteSchema && (
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      )}
      {breadcrumbSchema && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      )}
      {serviceJsonLd && (
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
      )}
      {faqSchema && (
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      )}
    </Helmet>
  );
}
