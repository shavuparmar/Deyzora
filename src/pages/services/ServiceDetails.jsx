import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageCircle, Mail, ArrowRight, Layers } from 'lucide-react';
import SeoHead from '../../components/common/SeoHead';
import { services } from '../../data/services';
import { portfolioProjects } from '../../data/portfolio';
import { buildPackageWhatsAppUrl, buildMailtoUrl } from '../../utils/contactLinks';
import { ProjectCard } from '../../components/cards/ProjectCard';
import { Modal } from '../../components/ui/Modal';
import ContactCTA from '../../components/sections/ContactCTA';

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);
  const [previewProject, setPreviewProject] = useState(null);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const relatedWork = (service.relatedProjects || [])
    .map((id) => portfolioProjects.find((p) => p.id === id))
    .filter(Boolean);

  const whatsappUrl = buildPackageWhatsAppUrl({
    packageName: service.title,
    startingPrice: service.pricing,
    category: service.category,
  });

  const emailUrl = buildMailtoUrl({
    subject: `${service.title} Enquiry - Deyzora Infotech`,
    body: `Hello Deyzora Infotech,\n\nI would like to enquire about your ${service.title} service (${service.pricing}).\nPlease share deliverables and next steps.\n\nThank you!`,
  });

  return (
    <div className="bg-white text-[#27272A] min-h-screen">
      <SeoHead
        title={`${service.title} | ${service.category} | Deyzora Infotech`}
        description={service.shortDescription}
        path={`/services/${service.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
        serviceSchema={{
          name: service.title,
          description: service.description,
          category: service.category,
        }}
      />

      <section className="section-space studio-obsidian text-white border-b border-white/10">
        <div className="site-container">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-300 hover:text-[#50E3C2] mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-widest bg-[#0070F3] text-white mb-4">
                {service.category}
              </span>
              <h1 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-5">
                {service.title}
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-[62ch]">
                {service.description}
              </p>
            </div>

            <div className="lg:col-span-4 bg-white text-[#0A0A0C] border border-white/15 rounded-[10px] p-6">
              <span className="text-xs font-mono uppercase tracking-wider text-[#64646C] block mb-1">
                Engagement Investment
              </span>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0C] mb-4">
                {service.pricing}
              </div>
              <div className="space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] px-4 rounded-[10px] bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={emailUrl}
                  className="w-full min-h-[44px] px-4 rounded-[10px] bg-[#0A0A0C] hover:bg-[#0070F3] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Enquire via Email</span>
                </a>
                <Link
                  to="/#contact-enquiry"
                  className="w-full min-h-[42px] px-4 rounded-[10px] bg-[#F4F3EF] hover:bg-[#E7E5DF] border border-[#DFDDD6] text-[#0A0A0C] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Start Project Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F4F3EF] border-b border-[#DFDDD6]">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 sm:p-8 rounded-[10px] bg-white border border-[#DFDDD6]">
              <h2 className="text-lg font-bold text-[#0A0A0C] mb-4">
                Key Benefits
              </h2>
              <ul className="space-y-3">
                {service.benefits.map((b, i) => (
                  <li key={i} className="text-sm text-[#3F3F46] flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.deliverables && (
              <div className="p-6 sm:p-8 rounded-[10px] bg-white border border-[#DFDDD6]">
                <h2 className="text-lg font-bold text-[#0A0A0C] mb-4">
                  Core Deliverables
                </h2>
                <ul className="space-y-3">
                  {service.deliverables.map((d, i) => (
                    <li key={i} className="text-sm text-[#3F3F46] flex items-start gap-2.5">
                      <Layers className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-6 sm:p-8 rounded-[10px] bg-white border border-[#DFDDD6]">
              <h2 className="text-lg font-bold text-[#0A0A0C] mb-4">
                Technical Scope
              </h2>
              <ul className="space-y-3">
                {service.features.map((f, i) => (
                  <li key={i} className="text-sm text-[#3F3F46] flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0A0A0C] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {relatedWork.length > 0 && (
        <section className="section-space bg-white border-b border-[#DFDDD6]">
          <div className="site-container">
            <div className="mb-8">
              <h2 className="text-fluid-h2 font-bold text-[#0A0A0C]">
                Related Portfolio &amp; Concept Examples
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedWork.map((proj) => (
                <ProjectCard key={proj.id} project={proj} onPreview={setPreviewProject} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Modal
        isOpen={Boolean(previewProject)}
        onClose={() => setPreviewProject(null)}
        title={previewProject?.title}
      >
        {previewProject && (
          <div className="space-y-4">
            <p className="text-sm text-[#64646C]">{previewProject.overview}</p>
            <Link
              to={`/portfolio/${previewProject.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0070F3] hover:underline"
            >
              <span>View Full Project Breakdown</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </Modal>

      <ContactCTA />
    </div>
  );
}
