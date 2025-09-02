"use client";
import { motion } from "framer-motion";

export default function MiniArea({ data, height = 80, color = "var(--accent)" }: { data: number[]; height?: number; color?: string }) {
  const width = 240;
  const max = Math.max(...data, 1);
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - (v / max) * height;
    return `${x},${y}`;
  }).join(" ");
  const path = `M0,${height} L ${points} L ${width},${height} Z`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.5" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path d={path} fill="url(#grad)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
      <polyline fill="none" stroke={color} strokeOpacity="0.6" strokeWidth="2" points={points} />
    </svg>
  );
}

