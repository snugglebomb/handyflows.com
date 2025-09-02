
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function AboutPage() {
  const [metrics, setMetrics] = useState({ hours: 0, workflows: 0, rating: 0 });
  useEffect(() => {
    const target = { hours: 12000, workflows: 350, rating: 4.9 };
    const t0 = performance.now();
    const id = requestAnimationFrame(function animate(ts) {
      const p = Math.min(1, (ts - t0) / 1500);
      setMetrics({
        hours: Math.round(target.hours * p),
        workflows: Math.round(target.workflows * p),
        rating: Math.round(target.rating * 10 * p) / 10,
      });
      if (p < 1) requestAnimationFrame(animate);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <main className="min-h-screen">
      {/* Global Navbar in layout */}
      <section className="max-w-5xl mx-auto py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Our Mission: Automation Made Easy</h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8">
          HandyFlows helps small and medium businesses thrive by making automation simple, approachable, and friendly. You focus on customers—we handle the busywork.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Metric label="Hours saved" value={`${metrics.hours.toLocaleString()}`} suffix="+" />
          <Metric label="Workflows shipped" value={`${metrics.workflows}`} suffix="+" />
          <Metric label="Avg rating" value={`${metrics.rating}`} suffix="/5" />
        </div>

        <Card className="p-8 mb-8 text-left">
          <h2 className="text-2xl font-semibold mb-4">Why Handyflows?</h2>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>Friendly, jargon-free communication</li>
            <li>Custom solutions for your exact process</li>
            <li>Transparent pricing that pays for itself</li>
            <li>We build, test, and support continuously</li>
          </ul>
        </Card>
        <Link href="/contact" className="inline-block"><Button>Book a Free Consultation</Button></Link>
      </section>
    </main>
  );
}

function Metric({ label, value, suffix = "" }: { label: string; value: string; suffix?: string }) {
  return (
    <div className="card-glass rounded-2xl p-6">
      <div className="text-3xl font-extrabold" style={{color:'var(--accent)'}}>{value}{suffix}</div>
      <div className="text-gray-300">{label}</div>
    </div>
  );
}
