"use client";
import { ReactNode, useState } from "react";

export default function Tooltip({ content, children }: { content: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {children}
      {open && (
        <span role="tooltip" className="absolute left-1/2 -translate-x-1/2 -top-2 -translate-y-full bg-black/80 text-white text-xs px-2 py-1 rounded-lg border border-white/10 shadow-lg whitespace-nowrap">
          {content}
        </span>
      )}
    </span>
  );
}

