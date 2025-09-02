'use client';

import Link from 'next/link';

export default function TopNav() {
  return (
    <header className="w-full border-b border-neutral-200 dark:border-white/10 bg-white/80 dark:bg-neutral-950/60 backdrop-blur">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold text-green-700 dark:text-emerald-300 hover:text-green-500 dark:hover:text-emerald-200 text-xl flex items-center gap-2">
          <span className="bg-green-500 dark:bg-emerald-500 text-white rounded-lg px-2 py-1 font-bold">HF</span>
          HandyFlows
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/about" className="text-green-700 dark:text-emerald-300 hover:text-green-500 dark:hover:text-emerald-200 font-medium">About</Link>
          <Link href="/services" className="text-green-700 dark:text-emerald-300 hover:text-green-500 dark:hover:text-emerald-200 font-medium">Services</Link>
          <Link href="/contact" className="text-green-700 dark:text-emerald-300 hover:text-green-500 dark:hover:text-emerald-200 font-medium">Contact</Link>
          <Link href="/settings" className="text-green-700 dark:text-emerald-300 hover:text-green-500 dark:hover:text-emerald-200 font-medium">Settings</Link>
        </nav>
      </nav>
    </header>
  );
}
