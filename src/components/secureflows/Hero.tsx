import Link from "next/link";

export default function Hero({
  title,
  subtitle,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  subtitle?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="text-center py-12 md:py-16">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-3" style={{ color: 'var(--accent)' }}>{title}</h1>
      {subtitle && (<p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">{subtitle}</p>)}
      <div className="mt-6 flex gap-3 justify-center">
        {primaryHref && primaryLabel && (
          <Link href={primaryHref} className="btn-primary">{primaryLabel}</Link>
        )}
        {secondaryHref && secondaryLabel && (
          <Link href={secondaryHref} className="btn-ghost">{secondaryLabel}</Link>
        )}
      </div>
    </div>
  );
}

