import Link from "next/link";
import Section from "@/components/secureflows/Section";
import Hero from "@/components/secureflows/Hero";
import DemoAlertTriage from "@/components/secureflows/DemoAlertTriage";

export default function AlertTriagePage() {
  return (
    <main className="min-h-screen">
      <Section>
        <Hero
          title="Cut alert fatigue. Focus on the incidents that matter."
          subtitle="Webhook or paste JSON, dedupe, and map to MITRE."
          primaryHref="/secureflows/a-beam"
          primaryLabel="Add to A.Beam"
          secondaryHref="/contact"
          secondaryLabel="Book a demo"
        />
      </Section>

      <Section>
        <DemoAlertTriage />
      </Section>

      <Section className="text-center">
        <div className="flex gap-3 justify-center">
          <Link href="/secureflows/a-beam" className="btn-primary">Connect Wazuh/Splunk</Link>
          <Link href="/contact" className="btn-ghost">Book a demo</Link>
        </div>
      </Section>
    </main>
  );
}
