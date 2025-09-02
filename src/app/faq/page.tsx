export default function FAQPage() {
  return (
    <main className="section px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-6">FAQ</h1>
        <div className="space-y-4">
          {[
            {q:"How long does an automation project take?", a:"Most builds take 1–3 weeks depending on scope."},
            {q:"Is my data secure?", a:"Yes. We prioritize local parsing and do not store sensitive content."},
            {q:"Can I cancel anytime?", a:"Yes, there are no long-term contracts."},
          ].map((i,idx)=> (
            <details key={idx} className="card-glass p-4">
              <summary className="cursor-pointer font-semibold">{i.q}</summary>
              <p className="text-gray-300 mt-2">{i.a}</p>
            </details>
          ))}
        </div>
      </div>
    </main>
  );
}

