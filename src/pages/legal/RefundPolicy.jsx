import LegalLayout from '../../components/layout/LegalLayout';

export default function RefundPolicy() {
  return (
    <LegalLayout
      title="Refund Policy"
      description="Refund and cancellation guidelines for digital services provided by Deyzora Infotech."
      canonicalPath="/refund-policy"
      lastUpdated="December 2026"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">1. Digital Service Nature</h2>
        <p>
          Because Deyzora Infotech provides custom design, development, and setup services, completed labor and third-party purchases cannot be returned.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">2. Cancellation Before Work Starts</h2>
        <p>
          If a project is cancelled before design or development work has commenced, any initial deposit (excluding third-party fees already incurred) is eligible for a refund after review.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">3. Revisions &amp; Milestones</h2>
        <p>
          Included revision rounds are provided during active project stages so deliverables align with the agreed brief. Once a milestone is reviewed, approved, and delivered, payments for that completed milestone are non-refundable.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">4. Contact</h2>
        <p>
          For billing or refund enquiries, email{' '}
          <a href="mailto:deyzorainfotech@gmail.com" className="text-[#C44572] font-semibold hover:underline">
            deyzorainfotech@gmail.com
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
