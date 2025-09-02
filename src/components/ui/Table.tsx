import { ReactNode } from "react";

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        {children}
      </table>
    </div>
  );
}
export function THead({ children }: { children: ReactNode }) {
  return (
    <thead className="text-left text-gray-300">
      {children}
    </thead>
  );
}
export function TRow({ children }: { children: ReactNode }) {
  return <tr className="border-b border-[color:var(--border)]/70">
    {children}
  </tr>;
}
export function TH({ children }: { children: ReactNode }) {
  return <th className="px-3 py-2 font-semibold">{children}</th>;
}
export function TD({ children }: { children: ReactNode }) {
  return <td className="px-3 py-2 text-gray-200">{children}</td>;
}
