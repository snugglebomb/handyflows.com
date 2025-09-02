import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full card-glass glow-border rounded-2xl p-8">
        <h1 className="text-3xl font-extrabold text-center mb-4">Privacy Policy</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-300">Your privacy is important to us. This policy explains how Handyflows collects, uses, and protects your information.</p>
        <ul className="list-disc pl-6 mb-6 text-gray-600 dark:text-gray-300 text-sm">
          <li>We only collect data necessary to provide our services.</li>
          <li>Your data is never sold to third parties.</li>
          <li>You can request deletion of your account and data at any time.</li>
          <li>We use industry-standard security to protect your information.</li>
        </ul>
        <Link href="/account" className="btn-primary px-4 py-2 text-center block mt-4">Back to Account</Link>
      </div>
    </main>
  );
}
