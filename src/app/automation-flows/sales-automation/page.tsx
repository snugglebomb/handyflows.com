import Link from "next/link";

export default function SalesAutomationPage() {
  return (
    <main className="min-h-screen">
      {/* Global Navbar provided by layout */}
      <section className="max-w-3xl mx-auto py-16 px-4 text-center">
        <h1 className="text-5xl font-extrabold mb-6">Sales Automation</h1>
        <p className="text-lg md:text-xl text-gray-400 mb-8">
          Automate lead capture, follow-ups, and CRM updates—save hours every week and grow your business effortlessly.
        </p>
        <div className="card-glass rounded-xl p-8 shadow-lg flex flex-col items-center">
          <span className="text-4xl mb-4">🤖</span>
          <h2 className="text-2xl font-bold mb-2">Why Sales Automation?</h2>
          <ul className="list-disc pl-6 text-gray-300 text-left max-w-xl mx-auto space-y-2">
            <li>Automated lead capture</li>
            <li>Instant follow-ups</li>
            <li>CRM integration</li>
            <li>Easy setup, no coding required</li>
          </ul>
        </div>
        <div className="mt-10">
          <Link href="/automation-flows" className="btn-primary">Back to Automation Flows</Link>
        </div>
      </section>
    </main>
  );
}
