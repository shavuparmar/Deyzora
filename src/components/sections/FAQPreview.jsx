import { Container } from '../ui/Container';
import { Badge } from '../ui/Badge';
import { Accordion } from '../ui/Accordion';
import { faqs } from '../../data/faq';

export default function FAQPreview() {
  return (
    <section id="faq" className="section-space bg-[#F4F3EF] border-b border-[#DFDDD6]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <Badge variant="indigo" className="mb-4">
              Frequently Asked Questions
            </Badge>
            <h2 className="text-fluid-h2 font-bold text-[#0A0A0C] mb-3">
              Clear Answers Before We Begin.
            </h2>
            <p className="text-sm sm:text-base text-[#55555E] max-w-[44ch] leading-relaxed">
              Practical explanations covering Web Development, WordPress, Shopify, Digital Marketing, AI Creative Studio, pricing, timelines, and global collaboration.
            </p>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </Container>
    </section>
  );
}
