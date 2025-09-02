"use client";
import { useMemo, useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Label, Textarea, Input } from "@/components/ui/Form";

const badWords = ["gift card", "urgent", "password", "verify", "bank", "login", "suspended", "invoice", "attachment", "click", "reset"];

export default function PhishingDemo() {
  const [from, setFrom] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ score: number; reasons: string[] } | null>(null);

  const risk = useMemo(() => result?.score ?? 0, [result]);

  function analyze() {
    setLoading(true);
    setTimeout(() => {
      const text = `${from} ${subject} ${body}`.toLowerCase();
      let hits = badWords.filter(w => text.includes(w));
      const score = Math.min(100, Math.round((hits.length / (badWords.length / 2)) * 100));
      if (subject.toLowerCase().includes("wire") || subject.toLowerCase().includes("crypto")) hits.push("payment keyword");
      setResult({ score, reasons: hits.length ? hits : ["No obvious phishing indicators detected"] });
      setLoading(false);
    }, 400);
  }

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Phishing Analyzer Demo</h3>
        <span className="text-xs text-gray-400">Local-only | Demo</span>
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <Label htmlFor="from">From</Label>
          <Input id="from" placeholder="spoofed@vendor.com" value={from} onChange={e => setFrom(e.target.value)} />
        </div>
        <div>
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" placeholder="Urgent: Account Suspended" value={subject} onChange={e => setSubject(e.target.value)} />
        </div>
      </div>
      <div className="mt-3">
        <Label htmlFor="body">Email Body</Label>
        <Textarea id="body" rows={6} placeholder="Paste suspicious email text here..." value={body} onChange={e => setBody(e.target.value)} />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Button onClick={analyze} disabled={loading}>
          {loading ? "Analyzing…" : "Analyze"}
        </Button>
        {result && (
          <div className="flex items-center gap-3">
            <div className="w-40 h-3 rounded-full bg-white/5 overflow-hidden border border-white/10">
              <div className="h-full" style={{ width: `${risk}%`, background: "var(--accent)" }} />
            </div>
            <span className="text-sm text-gray-300">Risk: {risk}%</span>
          </div>
        )}
      </div>
      {result && (
        <ul className="mt-3 text-sm text-gray-300 list-disc pl-5">
          {result.reasons.map((r, i) => (<li key={i}>{r}</li>))}
        </ul>
      )}
    </Card>
  );
}

