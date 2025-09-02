export default function DocsPage() {
  return (
    <main className="section px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-2">Documentation</h1>
        <p className="text-gray-400 mb-6">Guides and references for Handyflows and Secureflows.</p>
        <div className="grid md:grid-cols-2 gap-6">
          <a className="card-glass p-5 hover:bg-white/[0.03] transition" href="#getting-started">
            <h3 className="font-semibold mb-1">Getting Started</h3>
            <p className="text-sm text-gray-400">Install, configure, and connect your tools.</p>
          </a>
          <a className="card-glass p-5 hover:bg-white/[0.03] transition" href="#secureflows">
            <h3 className="font-semibold mb-1">Secureflows</h3>
            <p className="text-sm text-gray-400">Phishing Analyzer, Exposure Watch, Triage.</p>
          </a>
          <a className="card-glass p-5 hover:bg-white/[0.03] transition" href="#automation">
            <h3 className="font-semibold mb-1">Automation Flows</h3>
            <p className="text-sm text-gray-400">Sales, marketing, and support workflows.</p>
          </a>
          <a className="card-glass p-5 hover:bg-white/[0.03] transition" href="#api">
            <h3 className="font-semibold mb-1">API & Webhooks</h3>
            <p className="text-sm text-gray-400">Integrate with your stack.</p>
          </a>
        </div>
      </div>
    </main>
  );
}

