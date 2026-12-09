import LegalLayout from '../../components/layout/LegalLayout';

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="Learn how Deyzora Infotech handles enquiries and protects your privacy."
      canonicalPath="/privacy-policy"
      lastUpdated="December 2026"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">1. Frontend-Only Website &amp; Minimal Data Handling</h2>
        <p>
          Deyzora Infotech (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) operates this public website as a completely frontend-only showcase. Forms on this website format your enquiry locally in your browser and open WhatsApp or your email application so you can send the message directly.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">2. Information You Voluntarily Share</h2>
        <p>When you initiate a WhatsApp message or email to us, you choose to share details such as:</p>
        <ul className="list-disc pl-5 space-y-1.5 text-[#475569]">
          <li><strong className="text-[#0F1E36]">Contact Details:</strong> Name, email address, and phone or WhatsApp number.</li>
          <li><strong className="text-[#0F1E36]">Project Briefs:</strong> Service preferences, budget range, and project descriptions.</li>
          <li><strong className="text-[#0F1E36]">Job Applications:</strong> Skills, portfolio links, and resumes attached manually to your email or WhatsApp message.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">3. How We Use Enquiry Information</h2>
        <p>
          Information you send via email or WhatsApp is used strictly to respond to your service enquiries, prepare quotations, deliver agreed projects, or review career applications. We never sell, rent, or trade personal information to third parties.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">4. Contact Information</h2>
        <p>
          For any privacy questions or deletion requests, please email us at{' '}
          <a href="mailto:deyzorainfotech@gmail.com" className="text-[#C44572] font-semibold hover:underline">
            deyzorainfotech@gmail.com
          </a>{' '}
          or reach us on WhatsApp at +91 9879001603.
        </p>
      </section>
    </LegalLayout>
  );
}
