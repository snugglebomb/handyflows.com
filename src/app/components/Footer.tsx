import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-14 px-4 md:px-12 border mt-10 bg-[color:var(--surface)] border-[color:var(--border)]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg glow-border flex items-center justify-center" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))", border: "1px solid rgba(255,255,255,0.06)" }}>
            <span className="font-bold">HF</span>
          </div>
          <span className="font-bold text-lg">HandyFlows</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Help Section */}
            <div>
              <h3 className="text-xl font-semibold">Help</h3>
              <ul className="mt-4 space-y-3 text-gray-500 dark:text-gray-300">
                <li>
                  <Link href="/#help" className="hover:opacity-80">FAQs</Link>
                </li>
                <li>
                  <Link href="/#pricing" className="hover:opacity-80">Pricing & Savings</Link>
                </li>
                <li>
                  <Link href="/services" className="hover:opacity-80">How It Works</Link>
                </li>
                <li>
                  <Link href="/about" className="hover:opacity-80">About</Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:opacity-80">Contact</Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:opacity-80">Terms</Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:opacity-80">Privacy</Link>
                </li>
              </ul>
            </div>

            {/* Contact Section */}
            <div>
              <h3 className="text-xl font-semibold">Contact</h3>
              <div className="mt-4 space-y-4 text-gray-500 dark:text-gray-300">
                <p>Have questions or need help? Reach our team:</p>
                <div className="flex flex-col gap-2">
                  <Link href="/contact" className="font-medium hover:opacity-80">Contact Page</Link>
                  <a href="mailto:support@handyflows.com" className="font-medium hover:opacity-80">support@handyflows.com</a>
                </div>
                <Link href="/contact" className="inline-block btn-primary">Book a Free Audit</Link>
              </div>
            </div>
          </div>

          <div className="text-gray-500 dark:text-gray-400 text-sm md:text-right flex md:block items-center justify-between">
            <span>© 2025 HandyFlows. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
