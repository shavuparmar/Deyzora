import SeoHead from '../common/SeoHead';
import { Container } from '../ui/Container';

export default function LegalLayout({ title, description, canonicalPath, lastUpdated, children }) {
  const path = canonicalPath || '/';

  return (
    <div className="bg-[#F4F3EF] text-[#0A0A0C] min-h-screen">
      <SeoHead
        title={`${title} | Deyzora Infotech`}
        description={description || `${title} for Deyzora Infotech digital solutions agency.`}
        path={path}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: title, path },
        ]}
      />

      <section className="section-space studio-obsidian text-white border-b border-white/10">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-widest bg-[#0070F3] text-white mb-4">
              Policy &amp; Legal
            </span>
            <h1 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-3">
              {title}
            </h1>
            {lastUpdated && (
              <p className="text-xs sm:text-sm text-zinc-400 font-mono">
                Last updated: {lastUpdated}
              </p>
            )}
          </div>
        </Container>
      </section>

      <section className="section-space bg-[#F4F3EF]">
        <Container>
          <div className="max-w-4xl space-y-8 text-sm sm:text-base text-[#3F3F46] leading-relaxed">
            {children}
          </div>
        </Container>
      </section>
    </div>
  );
}
