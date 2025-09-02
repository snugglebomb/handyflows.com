"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { useBrand } from "@/components/brand/brand-provider";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const brand = useBrand();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isSecure = brand === "secure";
  const accentText = isSecure ? "Secureflows" : "Handyflows";
  const logo = isSecure ? "SF" : "HF";

  return (
    <header className={`nav-sticky ${scrolled ? "scrolled" : ""}`} role="banner">
      <div className="max-w-7xl mx-auto flex items-center gap-4 px-4 md:px-6 h-16">
        <Link href={isSecure ? "/secureflows" : "/"} className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[color:var(--ring)] rounded-lg">
          <div className="w-8 h-8 rounded-lg glow-border flex items-center justify-center" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))", border: "1px solid rgba(255,255,255,0.06)" }}>
            <span className="text-white text-xs font-bold tracking-wide">{logo}</span>
          </div>
          <span className="font-semibold tracking-tight">{accentText}</span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center gap-1 ml-4">
          <Link className="nav-link" href="/">Home</Link>
          <Link className="nav-link" href="/services">Services</Link>
          <Link className="nav-link" href="/secureflows">Secureflows</Link>
          <Link className="nav-link" href="/automation-flows">Automation</Link>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Link href="/account" className="nav-cta">Dashboard</Link>
          <button type="button" aria-label="Toggle menu" aria-expanded={open} aria-controls="hf-menu" className="btn-ghost" onClick={() => setOpen(v => !v)}>
            {open ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" d="M6 6l12 12M18 6l-12 12"/></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
            )}
          </button>
        </div>
      </div>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="fixed top-16 right-4 z-50 w-64" id="hf-menu">
            <div className="card-glass p-2" role="menu" aria-label="Menu">
              <div className="grid grid-cols-1">
                <Link className="nav-link" href="/" onClick={() => setOpen(false)}>Home</Link>
                <Link className="nav-link" href="/services" onClick={() => setOpen(false)}>Services</Link>
                <Link className="nav-link" href="/secureflows" onClick={() => setOpen(false)}>Secureflows</Link>
                <Link className="nav-link" href="/automation-flows" onClick={() => setOpen(false)}>Automation</Link>
                <Link className="nav-link" href="/pricing" onClick={() => setOpen(false)}>Pricing</Link>
                <Link className="nav-link" href="/docs" onClick={() => setOpen(false)}>Docs</Link>
                <Link className="nav-link" href="/contact" onClick={() => setOpen(false)}>Contact</Link>
                <Link className="nav-link" href="/settings" onClick={() => setOpen(false)}>Settings</Link>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
