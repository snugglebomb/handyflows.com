import Link from "next/link";
import PhishingDemo from "@/components/demos/PhishingDemo";

export default function PhishingAnalyzerPage() {
  return (
    <main className="min-h-screen font-display bg-[color:var(--surface)] dark:bg-[#1a2233] text-black dark:text-white">
      {/* Global Navbar provided by layout */}
      <section className="max-w-3xl mx-auto py-16 px-4 text-center">
        <h1 className="text-5xl font-extrabold text-cyan-300 mb-6 font-display">Phishing Analyzer</h1>
        <p className="text-lg md:text-xl text-cyan-100 mb-8 font-display">
          Spot suspicious emails instantly. Get clear, actionable advice to keep your team safe from phishing attacks.
        </p>
        <div className="rounded-xl p-8 shadow-lg flex flex-col items-center card-glass">
          <span className="text-4xl mb-4">🛡️</span>
          <h2 className="text-2xl font-bold mb-2 font-display">Why Phishing Analyzer?</h2>
          <ul className="list-disc pl-6 text-left max-w-xl mx-auto space-y-2 font-display opacity-90">
            <li>Instant email analysis</li>
            <li>Actionable recommendations</li>
            <li>Protects your team from scams</li>
            <li>Easy to use, no training required</li>
          </ul>
        </div>
        <div className="mt-10 max-w-2xl mx-auto">
          <PhishingDemo />
        </div>
        <div className="mt-10">
          <Link href="/secureflows" className="bg-cyan-400 text-[#1a2233] font-bold py-4 px-8 rounded-xl shadow hover:bg-cyan-300 transition font-display">Back to Security Flows</Link>
        </div>
      </section>
    </main>
  );
}
