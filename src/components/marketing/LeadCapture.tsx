"use client";
import { useState } from "react";

export default function LeadCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: send to backend endpoint
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8">
        <h3 className="text-xl font-semibold text-emerald-900">Thanks! 🎉</h3>
        <p className="text-emerald-900/80 mt-2">We’ll email you within 1 business day with next steps.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl card-glass p-8">
      <h3 className="text-xl font-semibold text-white light-accent">Get a Free Automation Audit</h3>
      <p className="text-white/80 mt-1">Tell us where you spend the most time. We’ll send a tailored plan.</p>
      <div className="mt-4 grid gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@business.com"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-emerald-500 focus:outline-none"
        />
        <textarea
          name="pain"
          rows={3}
          placeholder="Biggest bottleneck (e.g. invoices, bookings, follow‑ups)"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-emerald-500 focus:outline-none"
        />
        <button className="rounded-lg btn-primary px-4 py-3 font-semibold">
          Send My Audit
        </button>
      </div>
      <p className="mt-3 text-xs text-white/60">No spam. Unsubscribe anytime.</p>
    </form>
  );
}
