import SeoHead from '../components/common/SeoHead';
import { faqs } from '../data/faq';
import { Container } from '../components/ui/Container';
import { Accordion } from '../components/ui/Accordion';
import ContactCTA from '../components/sections/ContactCTA';

export default function FAQPage() {
  return (
    <div className="bg-[#F4F3EF] text-[#0A0A0C] min-h-screen">
      <SeoHead
        title="Frequently Asked Questions | Deyzora Infotech"
        description="Find clear answers on Web Development, WordPress, Shopify, Digital Marketing, AI Creative Studio, pricing quotations, timelines, maintenance, and global collaboration."
        path="/faq"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' },
        ]}
        faqItems={faqs}
      />

      <section className="section-space studio-obsidian text-white border-b border-white/10">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-mono font-semibold uppercase tracking-widest bg-[#0070F3] text-white mb-4">
              Knowledge Base &amp; FAQs
            </span>
            <h1 className="text-monumental font-extrabold text-white uppercase tracking-tight mb-5">
              FREQUENT{' '}
              <span className="font-editorial lowercase font-normal text-[#50E3C2]">
                questions
              </span>
              .
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-[60ch]">
              Everything you need to know about our services, AI production workflow, WordPress &amp; Shopify builds, remote international collaboration, and transparent pricing scope.
            </p>
          </div>
        </Container>
      </section>

      <section className="section-space bg-[#F4F3EF]">
        <Container>
          <div className="max-w-4xl">
            <Accordion items={faqs} allowMultiple />
          </div>
        </Container>
      </section>

      <ContactCTA />
    </div>
  );
}
