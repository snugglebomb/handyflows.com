import MiniArea from "@/components/charts/MiniArea";
import Button from "@/components/ui/Button";

export default function PricingPage() {
  return (
    <main className="section px-4">
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-extrabold mb-2">Simple Pricing</h1>
        <p className="text-gray-400 mb-8">Start small, scale when ready. No contracts.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {[{t:"Starter",p:"$29"},{t:"Pro",p:"$59"},{t:"MSP",p:"Custom"}].map((x,i)=> (
            <div key={i} className="card-glass glow-border p-6 text-left">
              <h3 className="text-lg font-semibold mb-2">{x.t}</h3>
              <div className="text-3xl font-extrabold" style={{color:'var(--accent)'}}>{x.p}<span className="text-base text-gray-400">/mo</span></div>
              <ul className="mt-4 text-sm text-gray-300 space-y-2">
                <li>• Core features</li>
                <li>• Email support</li>
                <li>• Secureflows access</li>
              </ul>
              <div className="mt-4"><Button className="w-full">Choose {x.t}</Button></div>
            </div>
          ))}
        </div>
        <div className="mt-10 card-glass p-6">
          <h3 className="text-left text-sm text-gray-300 mb-3">Projected Savings</h3>
          <MiniArea data={[4,6,8,10,14,13,18,20,23]} />
        </div>
      </section>
    </main>
  );
}

