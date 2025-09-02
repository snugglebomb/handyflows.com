import Link from "next/link";

export default function SupportWorkflowsPage() {
  return (
    <main className="min-h-screen">
      {/* Global Navbar provided by layout */}
      <section className="max-w-3xl mx-auto py-16 px-4 text-center">
        <h1 className="text-5xl font-extrabold mb-6">Support Workflows</h1>
        <p className="text-lg md:text-xl text-gray-400 mb-8">
          Route tickets, auto-reply to common questions, and keep customers happy with effortless support automation.
        </p>
        <div className="card-glass rounded-xl p-8 shadow-lg flex flex-col items-center">
          <span className="text-4xl mb-4">💬</span>
          <h2 className="text-2xl font-bold mb-2">Why Support Workflows?</h2>
          <ul className="list-disc pl-6 text-gray-300 text-left max-w-xl mx-auto space-y-2">
            <li>Automated ticket routing</li>
            <li>Instant auto-replies</li>
            <li>Customer satisfaction tracking</li>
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
