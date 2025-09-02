import Link from "next/link";
import Section from "@/components/secureflows/Section";
import Hero from "@/components/secureflows/Hero";
import Card from "@/components/ui/Card";
import DemoExposureTable from "@/components/secureflows/DemoExposureTable";
import DemoAlertTriage from "@/components/secureflows/DemoAlertTriage";
import PhishingDemo from "@/components/demos/PhishingDemo";

export default function ABeamPage() {
  return (
    <main className="min-h-screen">
      <Section>
        <Hero
          title="A.Beam — AI Security Co‑Pilot"
          subtitle="Phishing analysis, exposure monitoring, and alert triage in one dashboard."
          primaryHref="/contact"
          primaryLabel="Book a 10‑min demo"
          secondaryHref="#demo"
          secondaryLabel="Try sandbox"
        />
      </Section>

      <Section>
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-5">
            <div className="text-2xl">Phishing Analyzer</div>
            <p className="opacity-80">Upload or paste emails, parse headers and IOCs, get AI summaries and a clear risk score.</p>
          </Card>
          <Card className="p-5">
            <div className="text-2xl">Exposure Watch</div>
            <p className="opacity-80">Know when credentials appear in public dumps or curated sources.</p>
          </Card>
          <Card className="p-5">
            <div className="text-2xl">Alert Triage</div>
            <p className="opacity-80">Dedupe noisy alerts, map to MITRE, and ship a prioritized fix‑first list.</p>
          </Card>
        </div>
      </Section>

      <Section id="demo">
        <div className="grid lg:grid-cols-2 gap-4">
          <PhishingDemo />
          <DemoExposureTable />
        </div>
        <div className="mt-4">
          <DemoAlertTriage />
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-5">
            <div className="font-semibold mb-1">Redaction before LLM</div>
            <p className="opacity-80">PII and secrets are stripped prior to model calls.</p>
          </Card>
          <Card className="p-5">
            <div className="font-semibold mb-1">Optional no‑store</div>
            <p className="opacity-80">Workspace policy for zero data retention.</p>
          </Card>
          <Card className="p-5">
            <div className="font-semibold mb-1">Audit log</div>
            <p className="opacity-80">Every action is recorded for review.</p>
          </Card>
        </div>
      </Section>

      <Section className="text-center">
        <div className="flex gap-3 justify-center">
          <Link href="/contact" className="btn-primary">Book a 10‑min demo</Link>
          <Link href="#demo" className="btn-ghost">Try sandbox</Link>
        </div>
      </Section>
    </main>
  );
}
