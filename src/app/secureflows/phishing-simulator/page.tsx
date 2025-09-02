"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import Section from "@/components/secureflows/Section";
import Hero from "@/components/secureflows/Hero";
import Card from "@/components/ui/Card";
import { Label, Select } from "@/components/ui/Form";
import Button from "@/components/ui/Button";

const templates = {
  delivery: {
    subject: "Your package is on hold – action required",
    body: "We attempted to deliver your package but your address is incomplete. Please verify your information to avoid return.",
  },
  payroll: {
    subject: "Payroll update: confirm direct deposit",
    body: "To ensure there is no delay with this cycle's payroll, please re-enter your direct deposit details.",
  },
  mfa: {
    subject: "New sign-in requires MFA reset",
    body: "We detected a new sign-in. To continue, reconfigure your MFA settings to keep your account secure.",
  },
} as const;

export default function PhishingSimulatorPage() {
  const [tpl, setTpl] = useState<keyof typeof templates>("delivery");
  const [difficulty, setDifficulty] = useState("medium");
  const [toast, setToast] = useState<string | null>(null);
  const preview = useMemo(() => templates[tpl], [tpl]);

  function schedule() {
    setToast("Scheduling coming soon (demo)");
    setTimeout(() => setToast(null), 1500);
  }

  return (
    <main className="min-h-screen">
      <Section>
        <Hero
          title="Train your team with safe, realistic simulations."
          secondaryHref="/contact"
          secondaryLabel="Start a pilot"
        />
      </Section>

      <Section>
        <Card className="p-5">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="tpl">Template</Label>
              <Select id="tpl" value={tpl} onChange={e => setTpl(e.target.value as any)}>
                <option value="delivery">Delivery</option>
                <option value="payroll">Payroll</option>
                <option value="mfa">MFA</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="difficulty">Difficulty</Label>
              <Select id="difficulty" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </Select>
            </div>
            <div className="flex items-end">
              <Button onClick={schedule}>Schedule (disabled)</Button>
            </div>
          </div>

          <div className="mt-5 card-glass p-4 rounded-xl">
            <div className="text-sm opacity-70 mb-2">Preview</div>
            <div className="font-semibold">Subject: {preview.subject}</div>
            <p className="mt-2 opacity-90">{preview.body}</p>
            <div className="mt-2 text-xs opacity-60">Difficulty: {difficulty}</div>
          </div>

          {toast && (
            <div role="status" className="mt-3 text-xs text-cyan-200">{toast}</div>
          )}
        </Card>
      </Section>

      <Section className="text-center">
        <div className="flex gap-3 justify-center">
          <Link href="/secureflows/a-beam" className="btn-primary">Add to A.Beam</Link>
          <Link href="/contact" className="btn-ghost">Book a demo</Link>
        </div>
      </Section>
    </main>
  );
}

