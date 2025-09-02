import Link from "next/link";

export default function WorkflowsPage() {
  return (
  <main className="min-h-screen">
      {/* Global Navbar provided by layout */}
      <div className="flex justify-center mt-8 mb-12">
        <div className="flex gap-4 bg-neutral-900 rounded-xl p-2">
          <a href="#sales-automation" className="px-4 py-2 rounded-lg text-gray-100 hover:bg-gray-700 hover:text-white font-semibold transition">Sales Automation</a>
          <a href="#support-workflows" className="px-4 py-2 rounded-lg text-gray-100 hover:bg-gray-700 hover:text-white font-semibold transition">Support Workflows</a>
          <a href="#marketing-automation" className="px-4 py-2 rounded-lg text-gray-100 hover:bg-gray-700 hover:text-white font-semibold transition">Marketing Automation</a>
        </div>
      </div>
      <section className="max-w-4xl mx-auto py-16 px-4 text-center">
        <h1 className="text-5xl font-bold text-gray-100 mb-6 drop-shadow-lg">Automation Flows</h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8">
          Handyflows makes business automation simple. Explore ready-to-use automation flows for sales, support, marketing, and more.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="card-glass rounded-xl p-8 shadow-lg flex flex-col items-center">
            <span className="text-3xl mb-4">🤖</span>
            <h2 className="text-xl font-semibold text-gray-100 mb-2">Sales Automation</h2>
            <p className="text-gray-300">Automate lead capture, follow-ups, and CRM updates—save hours every week.</p>
          </div>
          <div className="card-glass rounded-xl p-8 shadow-lg flex flex-col items-center">
            <span className="text-3xl mb-4">💬</span>
            <h2 className="text-xl font-semibold text-gray-100 mb-2">Support Workflows</h2>
            <p className="text-gray-300">Route tickets, auto-reply to common questions, and keep customers happy.</p>
          </div>
          <div className="card-glass rounded-xl p-8 shadow-lg flex flex-col items-center">
            <span className="text-3xl mb-4">📈</span>
            <h2 className="text-xl font-semibold text-gray-100 mb-2">Marketing Automation</h2>
            <p className="text-gray-300">Schedule campaigns, track engagement, and grow your audience with less effort.</p>
          </div>
        </div>
        <div className="card-glass rounded-xl p-8 shadow-lg mb-12">
          <h2 className="text-2xl font-bold text-gray-100 mb-4">Why Handyflows?</h2>
          <ul className="list-disc pl-6 text-gray-300 text-left max-w-xl mx-auto">
            <li>Easy setup—no coding required</li>
            <li>Affordable pricing for SMBs</li>
            <li>Integrates with your favorite tools</li>
            <li>Friendly support team</li>
          </ul>
        </div>
        <div className="mb-12 flex flex-col md:flex-row gap-6 justify-center">
          <Link href="#demo" className="btn-primary">Book a Demo</Link>
          <Link href="#sandbox" className="nav-link">Try Sandbox</Link>
        </div>
        <div className="card-glass rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-100 mb-4">FAQ</h2>
          <ul className="text-gray-300 text-left max-w-xl mx-auto space-y-4">
            <li><strong>How do I get started?</strong> Book a demo or try our sandbox to see Handyflows in action.</li>
            <li><strong>Can I customize workflows?</strong> Yes! All workflows are fully customizable to fit your business.</li>
            <li><strong>Is my data safe?</strong> Absolutely. We use industry-standard security and privacy practices.</li>
            <li><strong>What integrations are available?</strong> Handyflows connects with email, CRM, support, and marketing platforms.</li>
            <li><strong>Do I need technical skills?</strong> Nope! Handyflows is designed for everyone.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
