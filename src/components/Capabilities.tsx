import type { CapabilityItem } from '../types/portfolio';

interface CapabilitiesProps {
  items: CapabilityItem[];
}

export function Capabilities({ items }: CapabilitiesProps) {
  return (
    <section
      id="capabilities"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-band)]/75 py-20 transition-colors lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[var(--accent)]">
              Technical Skills
            </p>
            <h2 className="font-display mt-2 max-w-[18ch] text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.14] font-semibold tracking-tight text-[var(--ink-primary)]">
              Tech stack I use to turn ideas into software.
            </h2>
          </div>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            Technologies and engineering fundamentals applied across Java problem solving, backend APIs, full-stack web apps, and mobile product builds.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.index}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7"
            >
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
                  <span className="mr-2 font-mono text-sm font-medium text-[var(--accent)] tabular-nums">
                    {item.index}.
                  </span>{' '}
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--ink-muted)]">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[var(--ink-secondary)]">
                  {item.deliverables.map((deliverable) => (
                    <li key={deliverable} className="leading-snug">
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--ink-muted)]">
                {item.technologies.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
