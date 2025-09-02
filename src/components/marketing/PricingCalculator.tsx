"use client";
import { useMemo, useState } from "react";

export default function PricingCalculator() {
  const [tasksPerWeek, setTasksPerWeek] = useState(30);
  const [minutesPerTask, setMinutesPerTask] = useState(10);
  const [teamSize, setTeamSize] = useState(3);
  const [hourlyRate, setHourlyRate] = useState(35);

  const hoursSaved = useMemo(() => {
    const weeklyMinutes = tasksPerWeek * minutesPerTask;
    const automationSavings = 0.7; // assume 70% faster when automated
    const savedMinutes = weeklyMinutes * automationSavings;
    return Math.round((savedMinutes / 60) * 10) / 10;
  }, [tasksPerWeek, minutesPerTask]);

  const monthlyValue = useMemo(() => {
    return Math.round(hoursSaved * hourlyRate * 4);
  }, [hoursSaved, hourlyRate]);

  const suggestedPlan = useMemo(() => {
    if (monthlyValue < 500) return { name: "Starter", price: 500 };
    if (monthlyValue < 1500) return { name: "Growth", price: 1200 };
    return { name: "Scale", price: 2500 };
  }, [monthlyValue]);

  return (
    <div className="rounded-2xl card-glass glow-border p-6">
      <div className="grid grid-cols-2 gap-4">
        <LabeledNumber
          label="Manual tasks per week"
          value={tasksPerWeek}
          min={0}
          max={200}
          onChange={setTasksPerWeek}
        />
        <LabeledNumber
          label="Minutes per task"
          value={minutesPerTask}
          min={1}
          max={60}
          onChange={setMinutesPerTask}
        />
        <LabeledNumber label="Team size" value={teamSize} min={1} max={20} onChange={setTeamSize} />
        <LabeledNumber label="Avg hourly rate ($)" value={hourlyRate} min={10} max={200} onChange={setHourlyRate} />
      </div>

      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        <MetricCard title="Hours saved / week" value={`${hoursSaved}h`} />
        <MetricCard title="Estimated value / month" value={`$${monthlyValue.toLocaleString()}`} />
        <MetricCard title="Suggested plan" value={`${suggestedPlan.name} • $${suggestedPlan.price}/mo`} />
      </div>
    </div>
  );
}

function LabeledNumber({ label, value, onChange, min = 0, max = 100 }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; }) {
  return (
    <label className="block">
      <span className="block text-sm mb-1 text-white light-accent">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
        style={{ accentColor: 'var(--accent)' }}
      />
      <div className="mt-1 text-sm text-white light-accent">{value}</div>
    </label>
  );
}

function MetricCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl p-4 card-glass">
      <div className="text-sm text-white light-accent">{title}</div>
      <div className="text-2xl font-bold text-white light-accent">{value}</div>
    </div>
  );
}
