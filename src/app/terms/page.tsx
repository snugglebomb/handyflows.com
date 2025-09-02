import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full card-glass glow-border rounded-2xl p-8">
        <h1 className="text-3xl font-extrabold text-center mb-4">Terms of Service</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-300">These are the terms of service for Handyflows. Please read them carefully before using our platform.</p>
        <ul className="list-disc pl-6 mb-6 text-gray-600 dark:text-gray-300 text-sm">
          <li>Use HandyFlows responsibly and legally.</li>
          <li>Respect other users and their privacy.</li>
          <li>Do not misuse the platform for harmful activities.</li>
          <li>We reserve the right to update these terms at any time.</li>
        </ul>
        <Link href="/account" className="btn-primary px-4 py-2 text-center block mt-4">Back to Account</Link>
      </div>
    </main>
  );
}
