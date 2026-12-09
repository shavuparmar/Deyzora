import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import { portfolioProjects } from '../data/portfolio';
import { buildPackageWhatsAppUrl } from '../utils/contactLinks';
import { ProjectPreviewGraphic } from '../components/cards/ProjectCard';
import { Container } from '../components/ui/Container';
import ContactCTA from '../components/sections/ContactCTA';

export default function ProjectDetailsPage() {
  const { slug } = useParams();
  const project = portfolioProjects.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <div className="bg-white text-[#27272A] min-h-screen">
      <SeoHead
        title={`${project.title} | Portfolio | Deyzora Infotech`}
        description={project.description}
        path={`/portfolio/${project.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ]}
      />

      <section className="section-space studio-obsidian text-white border-b border-white/10">
        <Container>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-300 hover:text-[#50E3C2] mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-xs font-mono font-semibold text-white bg-[#0070F3] px-3 py-1 rounded-[10px]">
                  {project.category}
                </span>
                <span
                  className={`text-xs font-mono font-semibold px-3 py-1 rounded-[10px] border ${
                    project.isDemo
                      ? 'bg-white/10 text-zinc-200 border-white/20'
                      : 'bg-emerald-500/20 text-[#50E3C2] border-emerald-400/30'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h1 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-5">
                {project.title}
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                {project.overview}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 rounded-[10px] bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={buildPackageWhatsAppUrl({
                    packageName: `Similar to ${project.title}`,
                    category: project.category,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 rounded-[10px] bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#50E3C2]" />
                  <span>Discuss Similar Build</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ProjectPreviewGraphic type={project.previewType} tall />
            </div>
          </div>
        </Container>
      </section>

      <section className="section-space bg-[#F4F3EF]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-[10px] bg-white border border-[#DFDDD6]">
              <h2 className="text-base font-bold text-[#0A0A0C] mb-2">Problem Scope</h2>
              <p className="text-sm text-[#64646C] leading-relaxed">{project.challenge}</p>
            </div>
            <div className="p-6 rounded-[10px] bg-white border border-[#DFDDD6]">
              <h2 className="text-base font-bold text-[#0A0A0C] mb-2">Studio Solution</h2>
              <p className="text-sm text-[#64646C] leading-relaxed">{project.solution}</p>
            </div>
            <div className="p-6 rounded-[10px] bg-white border border-[#DFDDD6]">
              <h2 className="text-base font-bold text-[#0A0A0C] mb-3">Deliverables</h2>
              <ul className="space-y-2">
                {project.deliverables.map((d) => (
                  <li key={d} className="text-xs sm:text-sm text-[#0A0A0C] flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </div>
  );
}
