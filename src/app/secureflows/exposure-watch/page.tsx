import Link from "next/link";
import Section from "@/components/secureflows/Section";
import Hero from "@/components/secureflows/Hero";
import DemoExposureTable from "@/components/secureflows/DemoExposureTable";

export default function ExposureWatchPage() {
  return (
    <main className="min-h-screen">
      <Section>
        <Hero
          title="Know when your credentials show up where they shouldn’t."
          subtitle="HIBP + curated sources, with a clean weekly digest."
          primaryHref="/secureflows/a-beam"
          primaryLabel="Add to A.Beam"
          secondaryHref="/contact"
          secondaryLabel="Book a demo"
        />
      </Section>

      <Section>
        <DemoExposureTable />
      </Section>

      <Section className="text-center">
        <div className="flex gap-3 justify-center">
          <Link href="/secureflows/a-beam" className="btn-primary">Add to A.Beam</Link>
          <Link href="/contact" className="btn-ghost">Book a demo</Link>
        </div>
      </Section>
    </main>
  );
}
