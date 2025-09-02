import Link from "next/link";

const items = [
  {
    title: "A.Beam",
    href: "/secureflows/a-beam",
    badge: "Hero product",
    blurb: "Phishing analysis, dark web exposure, and alert triage in one dashboard.",
  },
  {
    title: "Exposure Watch",
    href: "/secureflows/exposure-watch",
    blurb: "Leaked credential & domain breach monitoring.",
  },
  {
    title: "Alert Triage",
    href: "/secureflows/alert-triage",
    blurb: "MITRE-mapped summaries that cut noise and time.",
  },
  {
    title: "Phishing Simulator",
    href: "/secureflows/phishing-simulator",
    blurb: "Simulated campaigns + just-in-time coaching.",
  },
];

export default function ProductTabs() {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
      {items.map((x) => (
        <Link key={x.title} href={x.href} className="card-glass rounded-xl p-4 hover:glow-border transition">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">{x.title}</h3>
            {x.badge && (
              <span className="text-[10px] uppercase tracking-wide px-2 py-1 rounded bg-white/10 border border-white/10">{x.badge}</span>
            )}
          </div>
          <p className="text-sm opacity-80">{x.blurb}</p>
        </Link>
      ))}
    </div>
  );
}

