import LegalLayout from '../../components/layout/LegalLayout';

export default function TermsConditions() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      description="Terms and conditions governing website usage and digital agency services from Deyzora Infotech."
      canonicalPath="/terms-and-conditions"
      lastUpdated="December 2026"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">1. Acceptance of Terms</h2>
        <p>
          By accessing this website or engaging Deyzora Infotech for web development, WordPress, Shopify, graphic design, SEO, or custom software services, you agree to these Terms &amp; Conditions.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">2. Transparent Starting Prices &amp; Project Scope</h2>
        <p>
          Prices listed on our website are starting estimates in INR for standard scope. Final project quotes depend on page count, custom features, and deliverables agreed in writing prior to work starting. Domain registration, web hosting, Shopify monthly subscriptions, and paid third-party themes or plugins are separate unless explicitly included.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">3. Intellectual Property &amp; Handoff</h2>
        <p>
          Upon full completion of agreed milestone payments, custom website code and design deliverables created specifically for the client transfer to the client. Deyzora Infotech retains the right to showcase non-confidential work in our portfolio unless agreed otherwise.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">4. Payment Milestones &amp; Timelines</h2>
        <p>
          Standard projects typically operate on an agreed deposit-and-completion schedule (such as 50% upfront and 50% prior to final deployment). Timelines depend on timely client content, feedback, and approvals.
        </p>
      </section>
    </LegalLayout>
  );
}
