"use client";
import { motion } from "framer-motion";
import { cn } from "./cn";

export default function Button({ className, children, glow = true, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { glow?: boolean }) {
  return (
    <motion.button whileTap={{ scale: 0.98 }} className={cn("btn-primary", glow && "glow-border", className)} {...props}>
      {children}
    </motion.button>
  );
}

