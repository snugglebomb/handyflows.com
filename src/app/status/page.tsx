export default function StatusPage() {
  return (
    <main className="section px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-2">System Status</h1>
        <p className="text-gray-400 mb-6">All systems operational</p>
        <div className="grid gap-3">
          {["API","Dashboard","Email analyzer","Exposure watch"].map((s,i)=> (
            <div key={i} className="card-glass p-4 flex items-center justify-between">
              <span>{s}</span>
              <span className="text-xs px-2 py-1 rounded bg-emerald-500/20 text-emerald-300">Operational</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

