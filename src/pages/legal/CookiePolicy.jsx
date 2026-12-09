import LegalLayout from '../../components/layout/LegalLayout';

export default function CookiePolicy() {
  return (
    <LegalLayout
      title="Cookie Policy"
      description="Cookie and browser notice for Deyzora Infotech's frontend-only website."
      canonicalPath="/cookie-policy"
      lastUpdated="December 2026"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">1. Essential Browser Functionality</h2>
        <p>
          This website runs locally in your browser without user accounts, login sessions, or form databases. Basic analytics scripts (such as Google Tag Manager / Google Analytics) may measure aggregate page traffic and performance.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F1E36]">2. Managing Cookies</h2>
        <p>
          You can control or disable cookies at any time through your browser privacy settings. Disabling cookies will not affect core navigation, pricing tables, or WhatsApp and email enquiry links on this site.
        </p>
      </section>
    </LegalLayout>
  );
}
