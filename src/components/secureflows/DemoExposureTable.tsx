"use client";
import { useMemo, useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Input, Label, Select } from "@/components/ui/Form";
import sample from "@/lib/demo/exposure/sample.json";

type Row = { email: string; source: string; firstSeen: string; recommendation: string };

export default function DemoExposureTable() {
  const [domain, setDomain] = useState("acme-co.com");
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState<string | null>(null);

  const rows: Row[] = useMemo(() => {
    const all: Row[] = (sample as any).rows;
    const filtered = all.filter(r => r.email.endsWith(`@${domain}`) || r.email.includes(domain));
    if (filter === "recent") return filtered.slice(0, 2);
    return filtered;
  }, [domain, filter]);

  function exportReport() {
    setToast("Coming soon: export to CSV/PDF");
    setTimeout(() => setToast(null), 1500);
  }

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Exposure Watch (Demo)</h3>
        <span className="text-xs text-gray-400">Demo data</span>
      </div>
      <div className="grid md:grid-cols-3 gap-3 mb-3">
        <div>
          <Label htmlFor="domain">Domain or email</Label>
          <Input id="domain" value={domain} onChange={e => setDomain(e.target.value)} placeholder="acme-co.com" />
        </div>
        <div>
          <Label htmlFor="filter">Filter</Label>
          <Select id="filter" value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="recent">Recent</option>
          </Select>
        </div>
        <div className="flex items-end">
          <Button onClick={exportReport} aria-disabled>
            Export report
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left">
            <tr className="border-b border-white/10">
              <th className="py-2 pr-4">Email</th>
              <th className="py-2 pr-4">Breach source</th>
              <th className="py-2 pr-4">First seen</th>
              <th className="py-2 pr-4">Recommendation</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-white/5">
                <td className="py-2 pr-4 whitespace-nowrap">{r.email}</td>
                <td className="py-2 pr-4">{r.source}</td>
                <td className="py-2 pr-4 whitespace-nowrap">{r.firstSeen}</td>
                <td className="py-2 pr-4">{r.recommendation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {toast && (
        <div role="status" className="mt-3 text-xs text-cyan-200">{toast}</div>
      )}
    </Card>
  );
}

