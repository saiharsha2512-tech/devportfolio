import { Download, ExternalLink, FileText } from 'lucide-react';
import type {
  ExperienceItem,
  HighlightItem,
  PersonalStatementData,
  ProfileData,
} from '../types/portfolio';

interface ExperienceAndWritingProps {
  profile: ProfileData;
  experience: ExperienceItem[];
  highlights: HighlightItem[];
  personalStatement: PersonalStatementData;
  onOpenResume: () => void;
}

export function ExperienceAndWriting({
  profile,
  experience,
  highlights,
  personalStatement,
  onOpenResume,
}: ExperienceAndWritingProps) {
  return (
    <>
      {/* Education & Achievements */}
      <section
        id="experience"
        className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[var(--accent)]">
              Education & Journey
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.85rem,2.8vw,2.4rem)] leading-[1.14] font-semibold tracking-tight text-[var(--ink-primary)]">
              Learning software engineering through product-focused study.
            </h2>
          </div>
          <p className="max-w-[42ch] text-[15px] text-[var(--ink-muted)]">
            B.Tech CSE (Software Product Engineering) through Kalvium at Kalasalingam University, paired with hackathon and full-stack product builds.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {experience.map((item) => (
            <div
              key={item.id}
              className="grid gap-4 py-8 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-sm font-medium text-[var(--accent)] tabular-nums">
                  {item.period}
                </p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  {item.location}
                </p>
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                  {item.company}
                </p>
              </div>

              <div className="space-y-3 lg:col-span-5">
                <p className="text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                  {item.summary}
                </p>
                <ul className="space-y-1.5 text-sm text-[var(--ink-muted)]">
                  {item.outcomes.map((outcome) => (
                    <li key={outcome} className="leading-snug">
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements & Extracurriculars */}
        <div
          className={`mt-16 grid gap-8 ${
            highlights.length <= 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          }`}
        >
          {highlights.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7"
            >
              <div>
                <p className="font-mono text-xs font-medium text-[var(--accent)]">
                  {item.tag}
                </p>
                <h3 className="font-display mt-3 text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                  {item.summary}
                </p>
              </div>
              <p className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-xs font-medium text-[var(--ink-muted)]">
                {item.meta}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Personal Statement & Attached Resume Band */}
      <section
        id="resume"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-band)]/75 py-20 transition-colors lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[var(--accent)]">
                Personal Statement
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.85rem,2.8vw,2.4rem)] leading-[1.14] font-semibold tracking-tight text-[var(--ink-primary)]">
                Building practical solutions and growing toward production teams.
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {personalStatement.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                    Resume / CV
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-[var(--ink-muted)]">
                    {profile.resumeLabel} · {personalStatement.resumeUpdated}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="text-xs font-medium text-[var(--ink-muted)]">
                  Target focus areas
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[var(--ink-secondary)]">
                  {personalStatement.focusAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Preview Resume
                </button>
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeLabel}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)] whitespace-nowrap"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download PDF
                </a>
              </div>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
              >
                Open PDF in a new tab
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
