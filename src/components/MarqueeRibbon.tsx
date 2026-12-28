import { MARQUEE_ITEMS } from '../data/seed';

export function MarqueeRibbon() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-marquee)] py-4 select-none transition-colors duration-200"
    >
      <div className="animate-marquee items-center gap-8 text-sm font-medium text-[var(--marquee-ink)]">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--marquee-dot)]" />
          </span>
        ))}
      </div>
    </div>
  );
}
