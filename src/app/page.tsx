import Link from "next/link";
import PricingCalculator from "@/components/marketing/PricingCalculator";
import FAQ from "@/components/marketing/FAQ";
import TestimonialsCarousel from "@/components/marketing/TestimonialsCarousel";
import LeadCapture from "@/components/marketing/LeadCapture";

export default function HomePage() {
  return (
  <main className="min-h-screen font-display">
      {/* Global Navbar provided by layout */}

      {/* Hero */}
      <section className="w-full py-16 px-4 md:px-0 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight drop-shadow-lg text-white light-accent">
          Automations Your Customers Feel. Results You See.
        </h1>
        <p className="text-lg md:text-2xl max-w-2xl mb-8 text-white">
          HandyFlows designs and automates your workflows end-to-end—quotes, invoices, bookings, and follow-ups—so you win more work and spend less time on busywork.
        </p>
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <Link href="/contact" className="btn-primary">Get Your Free Audit</Link>
          <a href="#pricing" className="btn-ghost">Estimate Savings</a>
        </div>
        <div className="flex flex-wrap gap-6 justify-center">
          {[
            { label: "Automation" },
            { label: "Integrations" },
            { label: "Lead Capture" },
            { label: "Payments" },
            { label: "AI Assistants" },
          ].map((f) => (
            <div key={f.label} className="flex flex-col items-center">
              <span className={`p-4 rounded-full mb-2 glow-border`} style={{background:"color-mix(in oklab, var(--surface) 80%, transparent)"}}>
                <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </span>
              <span className="font-medium text-white light-accent">{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section className="w-full py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center text-2xl md:text-3xl font-bold mb-6 text-white light-accent">What Clients Say</h2>
          <TestimonialsCarousel />
        </div>
      </section>

      {/* Pricing calculator */}
      <section id="pricing" className="w-full py-16 px-4 bg-[color:var(--surface)] border-t border-b border-[color:var(--border)]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4 text-white light-accent">Estimate Your Savings</h2>
            <p className="mb-6 text-white">Use our quick calculator to see how much time and money you could save every month by automating repetitive tasks.</p>
            <PricingCalculator />
          </div>
          <div className="rounded-2xl card-glass p-8">
            <h3 className="text-xl font-semibold mb-0 text-white light-accent">What’s included</h3>
            <ul className="mt-4 space-y-2 text-white">
              <li>• Workflow design + build</li>
              <li>• CRM, email, calendar integrations</li>
              <li>• Lead capture and nurturing</li>
              <li>• Payments, invoices and contracts</li>
              <li>• Support and optimizations</li>
            </ul>
            <Link href="/contact" className="inline-block mt-6 btn-primary">Get My Custom Plan</Link>
          </div>
        </div>
      </section>

      {/* FAQ + lead capture */}
      <section id="help" className="w-full py-16 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-white light-accent">Frequently Asked Questions</h2>
            <FAQ />
          </div>
          <div className="self-start">
            <LeadCapture />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-16 px-4 md:px-0 flex flex-col items-center text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to make your business run smoother?</h2>
        <p className="text-lg max-w-xl mb-8 text-white">Book a free automation audit and get a clear, step-by-step plan tailored to your business.</p>
        <Link href="/contact" className="btn-primary">Book a Free Audit</Link>
      </section>

      {/* Footer moved to shared layout */}
    </main>
  );
}
