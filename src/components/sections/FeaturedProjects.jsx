import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, Layers } from 'lucide-react';
import { portfolioProjects } from '../../data/portfolio';
import { Container } from '../ui/Container';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { ProjectCard, ProjectPreviewGraphic } from '../cards/ProjectCard';
import { RevealBlock } from '../common/MotionPrimitives';

export default function FeaturedProjects({ showViewAllCta = true }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const flagship = portfolioProjects.find((p) => !p.isDemo) || portfolioProjects[0];
  const showcaseRow = portfolioProjects
    .filter((p) => p.id !== flagship.id)
    .slice(0, 3);

  return (
    <section id="featured-work" className="section-space bg-white border-b border-[#DFDDD6]">
      <Container>
        <RevealBlock>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#0070F3] block mb-3">
                04 &mdash; Selected Work
              </span>
              <h2 className="text-fluid-h1 font-bold text-[#0A0A0C]">
                Visual-First Exhibition &amp; Concepts.
              </h2>
            </div>

            {showViewAllCta && (
              <Link
                to="/portfolio"
                className="min-h-[46px] px-6 rounded-[10px] bg-[#0A0A0C] hover:bg-[#0070F3] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors w-full sm:w-auto shrink-0"
              >
                <span>Open Full Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </RevealBlock>

        {/* Visual-First Open Editorial Layout */}
        <ProjectCard
          project={flagship}
          onPreview={setSelectedProject}
          featuredHorizontal
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {showcaseRow.map((project, idx) => (
            <RevealBlock key={project.id} delay={idx * 0.06}>
              <ProjectCard
                project={project}
                onPreview={setSelectedProject}
              />
            </RevealBlock>
          ))}
        </div>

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

              <div>
                <h4 className="text-xs font-bold text-[#0A0A0C] uppercase tracking-wider mb-1.5">
                  Overview
                </h4>
                <p className="text-sm text-[#55555E] leading-relaxed">
                  {selectedProject.overview}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DFDDD6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0070F3] hover:underline"
                  >
                    <span>Open Live Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-[#787882]">
                    Transparent studio concept — never marketed as client work
                  </span>
                )}
                <div className="flex items-center gap-2">
                  <Button to={`/portfolio/${selectedProject.slug}`} variant="secondary" size="sm">
                    Case Breakdown
                  </Button>
                  <Button to="/#contact-enquiry" size="sm">
                    Start Similar
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </Container>
    </section>
  );
}
