import Link from "next/link";
import Hero from "@/components/secureflows/Hero";
import Section from "@/components/secureflows/Section";
import ProductTabs from "@/components/secureflows/ProductTabs";

export default function SecureflowsPage() {
  return (
    <main className="min-h-screen font-sans bg-[color:var(--surface)] text-black dark:text-white sf-scope">
      <Section>
        <Hero
          title="SOC in a Box for SMBs"
          subtitle="Phishing, Exposure, and Alert Triage—simplified."
          primaryHref="/secureflows/a-beam"
          primaryLabel="See A.Beam"
          secondaryHref="/contact"
          secondaryLabel="Book a demo"
        />
      </Section>

      <Section>
        <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--accent)' }}>Products</h2>
        <ProductTabs />
      </Section>

      <Section className="grid md:grid-cols-3 gap-4">
        <div className="card-glass p-6 rounded-xl">
          <h3 className="font-semibold mb-2">1. Connect</h3>
          <p className="opacity-80">Connect email and SIEM in minutes using secure keys.</p>
        </div>
        <div className="card-glass p-6 rounded-xl">
          <h3 className="font-semibold mb-2">2. Auto‑analyze</h3>
          <p className="opacity-80">We parse, redact, and map to MITRE to cut noise.</p>
        </div>
        <div className="card-glass p-6 rounded-xl">
          <h3 className="font-semibold mb-2">3. Weekly report</h3>
          <p className="opacity-80">Get an executive summary with actions and trend charts.</p>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="card-glass p-6 rounded-xl">
            <h3 className="font-semibold mb-2">Redaction before LLM</h3>
            <p className="opacity-80">PII and secrets are removed prior to model calls.</p>
          </div>
          <div className="card-glass p-6 rounded-xl">
            <h3 className="font-semibold mb-2">30‑day retention toggle</h3>
            <p className="opacity-80">Choose no‑store or short‑retention by workspace.</p>
          </div>
          <div className="card-glass p-6 rounded-xl">
            <h3 className="font-semibold mb-2">Audit log</h3>
            <p className="opacity-80">Every read/write event is captured for review.</p>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--accent)' }}>Mini Pricing</h2>
        <p className="opacity-80 mb-4">Starter / Team / Pro</p>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="card-glass p-5 rounded-xl flex-1">
            <div className="font-semibold">Starter</div>
            <div className="text-2xl">$29</div>
          </div>
          <div className="card-glass p-5 rounded-xl flex-1">
            <div className="font-semibold">Team</div>
            <div className="text-2xl">$59</div>
          </div>
          <div className="card-glass p-5 rounded-xl flex-1">
            <div className="font-semibold">Pro</div>
            <div className="text-2xl">$99</div>
          </div>
        </div>
        <div className="mt-4">
          <Link href="/pricing" className="btn-ghost">See full pricing</Link>
        </div>
      </Section>

      <Section>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--accent)' }}>What Clients Say</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="card-glass p-5 rounded-xl">
            <p className="italic opacity-90">“Phishing went from scary to simple.”</p>
            <div className="mt-2 text-sm opacity-70">COO, regional healthcare</div>
          </div>
          <div className="card-glass p-5 rounded-xl">
            <p className="italic opacity-90">“Clean weekly report our execs actually read.”</p>
            <div className="mt-2 text-sm opacity-70">MSP owner</div>
          </div>
        </div>
      </Section>

      <Section className="text-center">
        <div className="flex gap-3 justify-center">
          <Link href="/secureflows/a-beam" className="btn-primary">See A.Beam</Link>
          <Link href="/secureflows/a-beam#demo" className="btn-ghost">Try sandbox (demo data)</Link>
        </div>
      </Section>
    </main>
  );
}
