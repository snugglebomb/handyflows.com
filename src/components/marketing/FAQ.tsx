"use client";
import { useState } from "react";

const items = [
  { q: "How long does an automation project take?", a: "Most small-business builds take 1–3 weeks depending on the number of tools and workflows." },
  { q: "Which tools do you integrate?", a: "We commonly integrate Google Workspace, Calendly, Stripe, QuickBooks, Notion, Airtable, Slack, and many CRMs." },
  { q: "Do you offer support after launch?", a: "Yes. All plans include ongoing support and optimization to keep things running smoothly." },
  { q: "Can you work with my existing website?", a: "Absolutely. We can connect forms, bookings, and payments to your current site or landing pages." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="rounded-2xl card-glass glow-border">
      {items.map((item, i) => (
        <button
          key={item.q}
          onClick={() => setOpen(open === i ? null : i)}
          className="w-full text-left p-5 focus:outline-none hover:bg-white/5 transition border-b border-[color:var(--border)] last:border-b-0"
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold" style={{color:'var(--accent)'}}>{item.q}</span>
            <span style={{color:'var(--accent)'}}>{open === i ? "−" : "+"}</span>
          </div>
          {open === i && (
            <p className="mt-2 text-white">{item.a}</p>
          )}
        </button>
      ))}
    </div>
  );
}
