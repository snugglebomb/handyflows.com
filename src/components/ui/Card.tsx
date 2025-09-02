import { ReactNode } from "react";
import { cn } from "./cn";

export default function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("card-glass glow-border", className)}>{children}</div>;
}

