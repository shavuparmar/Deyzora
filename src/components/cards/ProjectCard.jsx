import { ArrowRight, ExternalLink, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildPackageWhatsAppUrl } from '../../utils/contactLinks';

export function ProjectPreviewGraphic({ type, tall = false, aspectClass = '' }) {
  const frameClass =
    aspectClass || (tall ? 'min-h-[260px] sm:min-h-[320px]' : 'aspect-[16/10]');

  if (type === 'agency') {
    return (
      <div className={`${frameClass} relative bg-[#0A0A0C] p-6 sm:p-8 flex flex-col justify-between overflow-hidden rounded-[10px] border border-[#1E1E22]`}>
        <img
          src="/images/studio/brand-sculpture.jpg"
          alt="Deyzora Infotech Digital Agency Platform Key Artwork"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <img
            src="/mainlogo.png"
            alt="Deyzora Infotech Website Preview"
            decoding="async"
            className="h-7 w-auto object-contain rounded-[8px]"
          />
          <span className="text-[10px] font-mono text-[#50E3C2] bg-black/60 backdrop-blur-sm border border-white/15 px-3 py-1 rounded-[10px]">
            deyzora.vercel.app
          </span>
        </div>
        <div className="relative z-10 grid grid-cols-12 gap-3 mt-6 items-end" aria-hidden="true">
          <div className="col-span-8 rounded-[10px] bg-black/70 backdrop-blur-md border border-white/15 p-4">
            <div className="h-1.5 w-14 bg-[#0070F3] rounded-full mb-2.5" />
            <div className="text-xs sm:text-sm font-bold text-white leading-snug">
              We Make Digital Matter &mdash; Agency Platform
            </div>
          </div>
          <div className="col-span-4 rounded-[10px] bg-[#0070F3] p-3 text-center text-[10px] font-mono font-bold text-white">
            LIVE BUILD
          </div>
        </div>
      </div>
    );
  }

  if (type === 'aistudio') {
    return (
      <div className={`${frameClass} relative overflow-hidden rounded-[10px] bg-[#0A0A0C] border border-[#1E1E22]`}>
        <img
          src="/images/studio/product-serum.jpg"
          alt="AI Creative Studio Luxury Skincare Commercial Concept"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-white">
          <span className="text-[#50E3C2]">COMMERCIAL STAGING</span>
          <span>STUDIO SPECIMEN</span>
        </div>
      </div>
    );
  }

  if (type === 'store') {
    return (
      <div className={`${frameClass} relative overflow-hidden rounded-[10px] bg-[#141417] border border-[#DFDDD6]`}>
        <img
          src="/images/studio/tech-headphones.jpg"
          alt="E-Commerce Shopify Hardware & Apparel Concept Preview"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-white">
          <span className="text-[#50E3C2]">SHOPIFY STOREFRONT</span>
          <span>CONCEPT UX</span>
        </div>
      </div>
    );
  }

  if (type === 'branding' || type === 'marketing') {
    return (
      <div className={`${frameClass} relative overflow-hidden rounded-[10px] bg-[#141417] border border-[#DFDDD6]`}>
        <img
          src="/images/studio/fashion-editorial.jpg"
          alt="Editorial Lifestyle Brand Identity & Growth Campaign Concept"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-white">
          <span className="text-[#50E3C2]">{type === 'marketing' ? 'GROWTH FUNNEL' : 'BRAND KIT'}</span>
          <span>CONCEPT ART</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${frameClass} bg-[#0A0A0C] p-5 flex flex-col justify-between border border-[#1E1E22] rounded-[10px] text-white`}>
      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[10px] font-mono text-zinc-400">
        <span>company-architecture.in</span>
        <span className="text-[#50E3C2]">{type === 'clinic' ? 'BOOKING UI' : 'WORDPRESS CMS'}</span>
      </div>
      <div className="my-4 space-y-2.5" aria-hidden="true">
        <div className="h-3 w-3/4 rounded-full bg-white/85" />
        <div className="h-2 w-1/2 rounded-full bg-white/35" />
      </div>
      <div className="grid grid-cols-3 gap-2" aria-hidden="true">
        <div className="h-14 rounded-[8px] bg-white/10 border border-white/10" />
        <div className="h-14 rounded-[8px] bg-[#0070F3]/25 border border-[#0070F3]/50" />
        <div className="h-14 rounded-[8px] bg-white/10 border border-white/10" />
      </div>
    </div>
  );
}

export function ProjectCard({ project, onPreview, className = '', tall = false, featuredHorizontal = false }) {
  if (featuredHorizontal) {
    return (
      <article className={`group border-y border-[#DFDDD6] py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${className}`}>
        <div className="lg:col-span-7">
          <ProjectPreviewGraphic
            type={project.previewType}
            tall={tall}
            aspectClass="min-h-[260px] sm:min-h-[340px] lg:aspect-[16/9]"
          />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#0070F3] font-bold">
                {project.category}
              </span>
              <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-[10px] bg-emerald-50 text-emerald-900 border border-emerald-200">
                {project.status}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-[#0A0A0C] mb-3 group-hover:text-[#0070F3] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-[#55555E] leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono font-medium px-3 py-1 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6] text-[#1E1E22]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-[#DFDDD6] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              {onPreview && (
                <button
                  type="button"
                  onClick={() => onPreview(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0C] hover:text-[#0070F3] cursor-pointer min-h-[36px]"
                >
                  <Eye className="w-4 h-4 text-[#0070F3]" />
                  <span>Quick Preview</span>
                </button>
              )}
              <Link
                to={`/portfolio/${project.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#55555E] hover:text-[#0A0A0C]"
              >
                <span>Case Details &rarr;</span>
              </Link>
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-5 rounded-[10px] bg-[#0A0A0C] hover:bg-[#0070F3] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group flex flex-col justify-between ${className}`}
    >
      <div>
        <div className="mb-5">
          <ProjectPreviewGraphic
            type={project.previewType}
            tall={tall}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="text-[11px] font-mono text-[#0070F3] font-semibold uppercase tracking-wider">
            {project.category}
          </span>
          <span
            className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-[10px] border ${
              project.isDemo
                ? 'bg-amber-50 text-amber-900 border-amber-200'
                : 'bg-emerald-50 text-emerald-900 border-emerald-200'
            }`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="text-xl font-bold text-[#0A0A0C] group-hover:text-[#0070F3] transition-colors mb-2">
          {project.title}
        </h3>
        <p className="text-xs sm:text-sm text-[#55555E] leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6] text-[#1E1E22]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 mt-5 border-t border-[#DFDDD6] flex items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          {onPreview && (
            <button
              type="button"
              onClick={() => onPreview(project)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0C] hover:text-[#0070F3] cursor-pointer min-h-[36px]"
            >
              <Eye className="w-4 h-4 text-[#0070F3]" />
              <span>Preview</span>
            </button>
          )}
          <Link
            to={`/portfolio/${project.slug}`}
            className="text-xs font-semibold text-[#55555E] hover:text-[#0A0A0C]"
          >
            Breakdown
          </Link>
        </div>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A0A0C] hover:text-[#0070F3]"
          >
            <span>Visit Live</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <a
            href={buildPackageWhatsAppUrl({
              packageName: `Similar Layout to ${project.title}`,
              category: project.category,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A0A0C] hover:text-[#0070F3]"
          >
            <span>Request Concept</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}
