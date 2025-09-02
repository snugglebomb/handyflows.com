"use client";
import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const services = [
  {
    title: "Business Process Automation",
    description: "Automate repetitive tasks and streamline your daily operations.",
    icon: (
      <span className="bg-green-100 p-4 rounded-full">
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" stroke="#22c55e" strokeWidth="2"/><path d="M9 9h6v6H9z" stroke="#22c55e" strokeWidth="2"/></svg>
      </span>
    ),
  },
  {
    title: "Workflow Integrations",
    description: "Connect your website, email, CRM, and booking systems for seamless data flow.",
    icon: (
      <span className="bg-blue-100 p-4 rounded-full">
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path d="M8 17l4 4 4-4M12 21V3" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </span>
    ),
  },
  {
    title: "Lead Capture Automations",
    description: "Capture and organize leads automatically from your website and social channels.",
    icon: (
      <span className="bg-green-100 p-4 rounded-full">
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#22c55e" strokeWidth="2"/><path d="M8 12l2 2 4-4" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </span>
    ),
  },
  {
    title: "Invoice & Contract Automation",
    description: "Send invoices and contracts automatically, with secure payment options.",
    icon: (
      <span className="bg-blue-100 p-4 rounded-full">
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="8" rx="2" stroke="#3b82f6" strokeWidth="2"/><path d="M7 8V6a5 5 0 0110 0v2" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </span>
    ),
  },
  {
    title: "AI Chatbot Setup",
    description: "Engage your customers 24/7 with a friendly, custom AI chatbot.",
    icon: (
      <span className="bg-green-100 p-4 rounded-full">
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" stroke="#22c55e" strokeWidth="2"/><path d="M9 9h6v6H9z" stroke="#22c55e" strokeWidth="2"/></svg>
      </span>
    ),
  },
  {
    title: "Personalized Consulting",
    description: "Get expert advice and custom automation plans for your unique needs.",
    icon: (
      <span className="bg-blue-100 p-4 rounded-full">
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path d="M12 20h9" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="6" cy="6" r="3" stroke="#3b82f6" strokeWidth="2"/><circle cx="6" cy="18" r="3" stroke="#3b82f6" strokeWidth="2"/><circle cx="18" cy="6" r="3" stroke="#3b82f6" strokeWidth="2"/></svg>
      </span>
    ),
  },
];

export default function ServicesPage() {
  const tabs = [
    { id: "automation", label: "Automation" },
    { id: "integrations", label: "Integrations" },
    { id: "ai", label: "AI Assistants" },
  ];
  const [active, setActive] = useState("automation");

  return (
    <main className="min-h-screen">
      {/* Global Navbar in layout */}
      <section className="max-w-5xl mx-auto py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Our Services</h1>
        <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-8">
          We make automation easy, affordable, and tailored for small businesses. Explore our core offerings below.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, idx) => (
            <Card key={service.title} className="p-8 flex flex-col items-center">
              {service.icon}
              <h2 className="text-xl font-semibold mt-4 mb-2">{service.title}</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-2">{service.description}</p>
            </Card>
          ))}
        </div>

        {/* Interactive tabs */}
        <div className="mb-10">
          <div className="inline-flex rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)]/40 p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition ${active === t.id ? "bg-[color:var(--accent)] text-[color:var(--accent-fg)]" : "text-gray-200 hover:bg-white/5"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="mt-6 text-left max-w-3xl mx-auto">
            {active === "automation" && (
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                <li>Lead capture and routing from forms and chat</li>
                <li>Automated quotes, proposals, and e‑sign contracts</li>
                <li>Invoice creation, reminders, and payment reconciliation</li>
              </ul>
            )}
            {active === "integrations" && (
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                <li>Google Workspace, Slack, Airtable/Notion, CRM</li>
                <li>Calendly, Zoom/Meet, Stripe/QuickBooks</li>
                <li>Custom API connections where needed</li>
              </ul>
            )}
            {active === "ai" && (
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                <li>AI chatbots for FAQs, bookings, and lead qualification</li>
                <li>Drafting emails and proposals with your brand voice</li>
                <li>Internal assistants for operations and reporting</li>
              </ul>
            )}
          </div>
        </div>
        <div className="card-glass p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-2">Pricing</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-2">Starting at <span className="font-bold" style={{color:'var(--accent)'}}>$500</span></p>
          <p className="text-gray-600 dark:text-gray-300">Custom plans available for every business size.</p>
        </div>
        <a href="/contact">
          <Button>Get Your Custom Quote</Button>
        </a>
      </section>
    </main>
  );
}
