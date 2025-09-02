import { ReactNode } from "react";

export default function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`max-w-6xl mx-auto px-4 py-12 md:py-16 ${className}`}>
      {children}
    </section>
  );
}

