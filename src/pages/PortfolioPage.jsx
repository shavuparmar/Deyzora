import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Layers } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import { portfolioCategories, portfolioProjects } from '../data/portfolio';
import { Container } from '../components/ui/Container';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { ProjectCard, ProjectPreviewGraphic } from '../components/cards/ProjectCard';
import ContactCTA from '../components/sections/ContactCTA';
import { RevealBlock } from '../components/common/MotionPrimitives';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return portfolioProjects;
    return portfolioProjects.filter((p) => p.filterCategories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <div className="bg-[#F4F3EF] text-[#1E1E22] min-h-screen">
      <SeoHead
        title="Selected Work & Visual Portfolio | Deyzora Infotech"
        description="Visual-first portfolio showcasing Deyzora Infotech’s live website architecture alongside honestly labeled Shopify, WordPress, AI Creative, Branding & Digital Marketing concept builds."
        path="/portfolio"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ]}
      />

      <section className="section-space studio-obsidian text-white border-b border-white/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-widest bg-[#0070F3] text-white mb-4">
                Portfolio &amp; Exhibition
              </span>
              <h1 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-4">
                SELECTED{' '}
                <span className="font-editorial lowercase font-normal text-[#50E3C2]">
                  work.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 max-w-[60ch] leading-relaxed">
                Live platform architecture paired with transparent concept and creative specimen studies—never claiming demo concepts as client work.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right text-xs font-mono text-[#50E3C2]">
              LIVE BUILDS &bull; CONCEPT SPECIMENS
            </div>
          </div>
        </Container>
      </section>

      <section className="section-space bg-white">
        <Container>
          <div className="flex flex-wrap items-center gap-2 mb-12 pb-6 border-b border-[#DFDDD6]">
            {portfolioCategories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-[10px] text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0A0A0C] text-white border-[#0A0A0C]'
                      : 'bg-[#F4F3EF] text-[#55555E] border-[#DFDDD6] hover:border-[#0070F3] hover:text-[#0A0A0C]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            {filteredProjects.map((project, idx) => (
              <RevealBlock
                key={project.id}
                delay={idx * 0.05}
                className={idx === 0 ? 'md:col-span-2 lg:col-span-12' : 'lg:col-span-6'}
              >
                <ProjectCard
                  project={project}
                  onPreview={setSelectedProject}
                  featuredHorizontal={idx === 0}
                />
              </RevealBlock>
            ))}
          </div>
        </Container>
      </section>

      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
      >
        {selectedProject && (
          <div className="space-y-5">
            <ProjectPreviewGraphic type={selectedProject.previewType} />

            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-[10px] border ${
                  selectedProject.isDemo
                    ? 'bg-amber-50 text-amber-900 border-amber-200'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200'
                }`}
              >
                {selectedProject.status}
              </span>
              <span className="text-xs font-semibold text-[#55555E] inline-flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-[#0070F3]" />
                {selectedProject.category}
              </span>
            </div>

            <p className="text-sm text-[#55555E] leading-relaxed">
              {selectedProject.overview}
            </p>

            <div className="pt-4 border-t border-[#DFDDD6] flex flex-wrap items-center justify-between gap-3">
              {selectedProject.liveUrl ? (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0070F3] hover:underline"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <Link
                  to={`/portfolio/${selectedProject.slug}`}
                  className="text-xs font-semibold text-[#0070F3] hover:underline"
                >
                  Open Detailed Breakdown
                </Link>
              )}
              <Button to="/#contact-enquiry" size="sm">
                Start Similar Project
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ContactCTA />
    </div>
  );
}
