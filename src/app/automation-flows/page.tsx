import Link from "next/link";

export default function AutomationFlowsLanding() {
  return (
    <main className="min-h-screen text-gray-100">
      {/* Global Navbar provided by layout */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-extrabold mb-4">Automation Flows for SMBs</h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
          Design, integrate, and automate your core business workflows — marketing, sales, and support — with a consistent, reliable system.
        </p>

        <div className="flex justify-center mt-8 mb-12">
          <div className="flex gap-3 card-glass p-2 rounded-xl">
            <Link href="#marketing" className="nav-link">Marketing</Link>
            <Link href="#sales" className="nav-link">Sales</Link>
            <Link href="#support" className="nav-link">Support</Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div id="marketing" className="card-glass rounded-xl p-8 shadow-lg flex flex-col items-center">
            <span className="text-3xl mb-4">📣</span>
            <h2 className="text-xl font-semibold mb-2">Marketing Automation</h2>
            <p className="text-gray-300">Schedule campaigns, score leads, and nurture prospects automatically.</p>
            <Link href="/automation-flows/marketing-automation" className="mt-4 btn-primary">Explore</Link>
          </div>
          <div id="sales" className="card-glass rounded-xl p-8 shadow-lg flex flex-col items-center">
            <span className="text-3xl mb-4">🤝</span>
            <h2 className="text-xl font-semibold mb-2">Sales Automation</h2>
            <p className="text-gray-300">Auto-capture leads, follow up on time, and sync CRM updates.</p>
            <Link href="/automation-flows/sales-automation" className="mt-4 btn-primary">Explore</Link>
          </div>
          <div id="support" className="card-glass rounded-xl p-8 shadow-lg flex flex-col items-center">
            <span className="text-3xl mb-4">💬</span>
            <h2 className="text-xl font-semibold mb-2">Support Workflows</h2>
            <p className="text-gray-300">Route tickets, auto-reply to FAQs, and measure satisfaction.</p>
            <Link href="/automation-flows/support-workflows" className="mt-4 btn-primary">Explore</Link>
          </div>
        </div>

        <div className="card-glass rounded-xl p-8 shadow mb-12">
          <h3 className="text-2xl font-bold mb-2">Pricing Snapshot</h3>
          <p className="text-gray-300 mb-4">Transparent plans that scale with you.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[{t:"Starter",p:"$500"},{t:"Pro",p:"$1,500"},{t:"Custom",p:"Talk to us"}].map((x,i)=> (
              <div key={i} className="rounded-lg border border-[color:var(--border)] p-6 text-left">
                <div className="text-lg font-semibold mb-1">{x.t}</div>
                <div className="text-2xl font-extrabold" style={{color:'var(--accent)'}}>{x.p}</div>
                <ul className="mt-3 text-sm text-gray-300 space-y-1">
                  <li>• Core automations</li>
                  <li>• Integrations</li>
                  <li>• Support</li>
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12 flex flex-col md:flex-row gap-4 justify-center">
          <Link href="/contact" className="btn-primary">Book a Free Audit</Link>
          <Link href="/pricing" className="nav-link">See Pricing</Link>
        </div>

        <div className="card-glass rounded-xl p-8 shadow-lg text-left max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold mb-2">FAQ</h3>
          <ul className="text-gray-300 space-y-3">
            <li><strong>How long does setup take?</strong> Most small-business builds complete in 1–3 weeks.</li>
            <li><strong>Which tools do you support?</strong> Google Workspace, CRMs, calendars, email, payments, and more.</li>
            <li><strong>Can we start small?</strong> Yes. We can prioritize a single flow and expand over time.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
