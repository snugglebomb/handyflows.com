"use client";
import { useMemo, useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Label, Select, Textarea } from "@/components/ui/Form";
import sample from "@/lib/demo/alerts/sample.json";

type Incident = { id: string; title: string; severity: "low" | "medium" | "high"; mitre: string[] };

export default function DemoAlertTriage() {
  const [preset, setPreset] = useState("sample");
  const [input, setInput] = useState(JSON.stringify(sample, null, 2));
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(false);

  function loadPreset(v: string) {
    setPreset(v);
    if (v === "sample") setInput(JSON.stringify(sample, null, 2));
  }

  function run() {
    setLoading(true);
    setTimeout(() => {
      try {
        const parsed = JSON.parse(input) as { events: Incident[] };
        // Deduplicate by title + severity as a simple heuristic
        const map = new Map<string, Incident>();
        for (const e of parsed.events) {
          const key = `${e.title}|${e.severity}`;
          if (!map.has(key)) map.set(key, e);
        }
        setIncidents(Array.from(map.values()));
      } catch (e) {
        setIncidents([{ id: "err", title: "Invalid JSON", severity: "low", mitre: [] }]);
      } finally {
        setLoading(false);
      }
    }, 400);
  }

  const fixFirst = useMemo(() => incidents.filter(i => i.severity === "high").slice(0, 3), [incidents]);

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Alert Triage (Demo)</h3>
        <span className="text-xs text-gray-400">Demo data</span>
      </div>
      <div className="grid md:grid-cols-3 gap-3 mb-3">
        <div>
          <Label htmlFor="preset">Sample JSON</Label>
          <Select id="preset" value={preset} onChange={e => loadPreset(e.target.value)}>
            <option value="sample">Sample dataset</option>
          </Select>
        </div>
        <div className="md:col-span-2 flex items-end">
          <Button onClick={run} disabled={loading}>{loading ? "Analyzing…" : "Analyze"}</Button>
        </div>
      </div>
      <Label htmlFor="json">Paste events JSON</Label>
      <Textarea id="json" rows={8} value={input} onChange={e => setInput(e.target.value)} />

      {incidents.length > 0 && (
        <div className="grid md:grid-cols-3 gap-3 mt-4">
          <div className="md:col-span-2">
            <div className="grid sm:grid-cols-2 gap-3">
              {incidents.map((i) => (
                <div key={i.id} className="card-glass p-4 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{i.title}</div>
                    <span className={`text-xs px-2 py-1 rounded ${i.severity === "high" ? "bg-red-500/20 border border-red-500/30" : i.severity === "medium" ? "bg-yellow-500/20 border border-yellow-500/30" : "bg-green-500/20 border border-green-500/30"}`}>{i.severity}</span>
                  </div>
                  {i.mitre.length > 0 && (
                    <div className="mt-2 text-xs opacity-80">MITRE: {i.mitre.join(", ")}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="card-glass p-4 rounded-xl">
              <div className="font-semibold mb-2">Fix first</div>
              {fixFirst.length === 0 ? (
                <div className="text-sm opacity-70">No high severity incidents.</div>
              ) : (
                <ul className="text-sm list-disc pl-5">
                  {fixFirst.map(i => (
                    <li key={i.id}>{i.title}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}

