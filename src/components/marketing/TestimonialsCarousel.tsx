"use client";
import { useEffect, useState } from "react";

const testimonials = [
  { name: "Sarah • Bakery Owner", quote: "HandyFlows automated my orders and follow‑ups—I save hours every week.", tone: "emerald" },
  { name: "Mike • Consultant", quote: "They set up proposals + invoices that just work. Clients pay faster.", tone: "blue" },
  { name: "Lisa • Salon", quote: "Bookings and reminders run themselves. My no‑shows dropped by 40%.", tone: "violet" },
];

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[index];
  const color = {
    emerald: "border-emerald-400 bg-emerald-700/30",
    blue: "border-sky-400 bg-sky-700/30",
    violet: "border-violet-400 bg-violet-700/30",
  }[t.tone as "emerald" | "blue" | "violet"];

  return (
    <div className="relative">
      <div className={`rounded-2xl border p-8 transition-colors ${color} text-white`}>
        <p className="text-xl md:text-2xl italic">“{t.quote}”</p>
        <div className="mt-4 font-semibold">— {t.name}</div>
      </div>
      <div className="flex justify-center gap-2 mt-4">
        {testimonials.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 w-8 rounded-full ${i === index ? "bg-white" : "bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
}
