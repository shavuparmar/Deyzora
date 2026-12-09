import { useState, useMemo } from 'react';
import { Info, Sparkles } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import {
  whyWorkWithUs,
  careerCultureHighlights,
  careerCategories,
  jobOpenings,
  careerApplicationProcess,
  careersFaq,
} from '../data/careers';
import JobCard from '../components/careers/JobCard';
import BdeGuideSection from '../components/careers/BdeGuideSection';
import CareerApplicationForm from '../components/careers/CareerApplicationForm';
import { Accordion } from '../components/ui/Accordion';

export default function CareersPage() {
  const [selectedPosition, setSelectedPosition] = useState(jobOpenings[0].title);
  const [activeTrack, setActiveTrack] = useState('all');

  const handleSelectRoleAndScroll = (roleTitle) => {
    setSelectedPosition(roleTitle);
    const formEl = document.getElementById('career-application-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredRoles = useMemo(() => {
    if (activeTrack === 'all') return jobOpenings;
    return jobOpenings.filter((j) => j.track === activeTrack);
  }, [activeTrack]);

  return (
    <div className="bg-white text-[#27272A] min-h-screen">
      <SeoHead
        title="Careers, Internships & Freelance Collaboration | Deyzora Infotech"
        description="Build Your Future With Deyzora. Explore Web Developer, Frontend, WordPress, Shopify, UI/UX, Marketing, SEO, AI Creative Designer, Video Editor & BDE tracks."
        path="/careers"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ]}
        faqItems={careersFaq}
      />

      {/* Hero Section */}
      <section className="section-space studio-obsidian text-white border-b border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-widest bg-[#0070F3] text-white mb-4">
                <Sparkles className="w-3.5 h-3.5" /> Careers &amp; Studio Collaboration
              </span>
              <h1 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-5">
                Good Ideas Need{' '}
                <span className="font-editorial lowercase font-normal text-[#50E3C2]">
                  great
                </span>{' '}
                People.
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 max-w-[60ch] leading-relaxed">
                We believe in creativity, technology, and people who care deeply about building thoughtful digital experiences across web development, marketing, and AI design.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
              <a
                href="#job-openings"
                className="min-h-[46px] px-6 rounded-[10px] bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white font-semibold text-sm inline-flex items-center justify-center transition-colors"
              >
                Explore 13 Tracks
              </a>
              <button
                type="button"
                onClick={() => handleSelectRoleAndScroll('Frontend Developer')}
                className="min-h-[46px] px-5 rounded-[10px] bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                Talent Application
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section-space bg-white border-b border-[#E4E4E7]">
        <div className="site-container">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#4F46E5]">
              Why Work With Us
            </span>
            <h2 className="text-fluid-h2 font-bold text-[#09090B] mt-1 mb-2">
              Real Projects. Mentorship. Direct Ownership.
            </h2>
            <p className="text-sm sm:text-base text-[#52525B]">
              We value curiosity, craftsmanship, and honest communication over rigid titles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mb-10">
            {whyWorkWithUs.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6]"
              >
                <span className="inline-block text-xs font-mono font-bold text-[#0070F3] mb-2">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-[#0A0A0C] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#64646C] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Culture, Remote, Internships & Freelance */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {careerCultureHighlights.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6]"
              >
                <h3 className="text-base font-bold text-[#0A0A0C] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#64646C] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honest Career Tracks (13 Roles clearly labeled — zero fake open vacancies) */}
      <section id="job-openings" className="section-space bg-[#F4F3EF] border-b border-[#DFDDD6] scroll-mt-20">
        <div className="site-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0070F3]">
                Opportunities &amp; Talent Tracks
              </span>
              <h2 className="text-fluid-h2 font-bold text-[#0A0A0C] mt-1">
                Internships, Freelance &amp; Talent Pool Roles
              </h2>
            </div>

            <div className="p-4 rounded-[10px] bg-white border border-[#DFDDD6] flex items-start gap-2.5 text-xs sm:text-sm text-[#64646C] max-w-2xl">
              <Info className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#0A0A0C]">Honest Hiring Note:</strong> These 13 role categories represent{' '}
                <strong className="text-[#0A0A0C]">Internships</strong>,{' '}
                <strong className="text-[#0A0A0C]">Freelance Collaborations</strong>, and{' '}
                <strong className="text-[#0A0A0C]">General Talent Pool</strong> registrations—not active full-time vacancies unless confirmed individually.
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {careerCategories.map((cat) => {
              const active = activeTrack === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTrack(cat.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-[10px] text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0A0A0C] text-white border-[#0A0A0C]'
                      : 'bg-white text-[#64646C] border-[#DFDDD6] hover:border-[#0070F3] hover:text-[#0A0A0C]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredRoles.map((job) => (
              <JobCard key={job.id} job={job} onApply={handleSelectRoleAndScroll} />
            ))}
          </div>
        </div>
      </section>

      {/* BDE Learning & Development Track */}
      <BdeGuideSection
        onApplyBde={() => handleSelectRoleAndScroll('Business Development Executive')}
      />

      {/* Application Process */}
      <section className="section-space bg-white border-b border-[#DFDDD6]">
        <div className="site-container">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0070F3]">
              Application Process
            </span>
            <h2 className="text-fluid-h2 font-bold text-[#0A0A0C] mt-1">
              How Our Talent Review Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {careerApplicationProcess.map((s) => (
              <div key={s.step} className="p-6 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6]">
                <span className="text-lg font-mono font-bold text-[#0070F3] block mb-2">
                  {s.step}
                </span>
                <h3 className="text-base font-bold text-[#0A0A0C] mb-1.5">{s.title}</h3>
                <p className="text-xs sm:text-sm text-[#64646C] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="max-w-5xl mx-auto">
            <CareerApplicationForm selectedPosition={selectedPosition} />
          </div>
        </div>
      </section>

      {/* Careers FAQ */}
      <section className="section-space bg-[#F4F3EF]">
        <div className="site-container">
          <div className="max-w-3xl mb-8">
            <h2 className="text-fluid-h2 font-bold text-[#0A0A0C] mb-2">
              Careers &amp; Collaboration FAQs
            </h2>
          </div>
          <div className="max-w-4xl">
            <Accordion items={careersFaq} />
          </div>
        </div>
      </section>
    </div>
  );
}
