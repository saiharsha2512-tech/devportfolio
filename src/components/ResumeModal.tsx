import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, ExternalLink, FileText, X } from 'lucide-react';
import {
  CAPABILITIES,
  DEFAULT_PROFILE,
  EXPERIENCE,
  HIGHLIGHTS,
  PERSONAL_STATEMENT,
  PROJECTS,
} from '../data/seed';

interface ResumeModalProps {
  open: boolean;
  name: string;
  resumeUrl: string;
  resumeLabel: string;
  onClose: () => void;
}

export function ResumeModal({
  open,
  name,
  resumeUrl,
  resumeLabel,
  onClose,
}: ResumeModalProps) {
  const [view, setView] = useState<'formatted' | 'pdf'>('formatted');

  useEffect(() => {
    if (!open) return;
    setView('formatted');

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-[920px] flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Solid header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <FileText
              className="h-4 w-4 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2
                id="resume-modal-title"
                className="truncate font-display text-base font-semibold text-[var(--ink-primary)]"
              >
                {name} — Resume
              </h2>
              <p className="truncate text-xs text-[var(--ink-muted)]">
                {resumeLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-lg bg-[var(--bg-subtle)] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setView('formatted')}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 font-medium transition-colors ${
                  view === 'formatted'
                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                Quick View
              </button>
              <button
                type="button"
                onClick={() => setView('pdf')}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 font-medium transition-colors ${
                  view === 'pdf'
                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                Original PDF
              </button>
            </div>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)] whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Open
            </a>
            <a
              href={resumeUrl}
              download={resumeLabel}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 text-xs font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {view === 'pdf' ? (
          <div className="relative flex-1 bg-[var(--bg-subtle)]">
            <object
              data={`${resumeUrl}#view=FitH`}
              type="application/pdf"
              aria-label={`${name} Original PDF Resume`}
              className="h-full w-full"
            >
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                <FileText
                  className="h-10 w-10 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                    Inline PDF preview is unavailable in this browser.
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    Open or download the original 2-page PDF directly below.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Open Original PDF
                  </a>
                  <a
                    href={resumeUrl}
                    download={resumeLabel}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download PDF
                  </a>
                </div>
              </div>
            </object>
          </div>
        ) : (
          <div className="modal-scroll flex-1 overflow-y-auto bg-[var(--bg-band)]/50 p-4 sm:p-8">
            <article className="mx-auto max-w-[760px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-[var(--ink-primary)] shadow-xs sm:p-10">
              {/* Header */}
              <div className="border-b border-[var(--border-subtle)] pb-5">
                <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {name}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  {DEFAULT_PROFILE.role}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[var(--accent)]">
                  <a
                    href={DEFAULT_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={DEFAULT_PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    GitHub
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <span className="text-[var(--ink-muted)]">
                    {DEFAULT_PROFILE.location}
                  </span>
                </div>
              </div>

              {/* Technical Skills */}
              <section className="mt-6 border-b border-[var(--border-subtle)] pb-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  Technical Skills
                </h4>
                <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  {CAPABILITIES.map((cap) => (
                    <div key={cap.index}>
                      <dt className="inline font-semibold text-[var(--ink-primary)]">
                        {cap.title}:{' '}
                      </dt>
                      <dd className="inline text-[var(--ink-secondary)]">
                        {cap.technologies.join(', ')}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* Personal Statement */}
              <section className="mt-6 border-b border-[var(--border-subtle)] pb-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  Personal Statement
                </h4>
                <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {PERSONAL_STATEMENT.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                  ))}
                </div>
              </section>

              {/* Projects */}
              <section className="mt-6 border-b border-[var(--border-subtle)] pb-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  Projects
                </h4>
                <div className="mt-4 space-y-5">
                  {PROJECTS.map((project) => (
                    <div key={project.id} className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h5 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                          {project.title}
                        </h5>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                        >
                          GitHub Repo
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                      <p className="text-sm text-[var(--ink-secondary)]">
                        {project.subtitle}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)]">
                        <span className="font-semibold text-[var(--ink-secondary)]">
                          Stack:{' '}
                        </span>
                        {project.stack.join(', ')}
                      </p>
                      <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {project.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section className="mt-6 border-b border-[var(--border-subtle)] pb-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  Education
                </h4>
                <div className="mt-3 space-y-1 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-[var(--ink-primary)]">
                      {EXPERIENCE[0].role}
                    </p>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {EXPERIENCE[0].period}
                    </span>
                  </div>
                  <p className="text-[var(--ink-secondary)]">
                    {EXPERIENCE[0].company} — B.Tech, CSE (Software Product Engineering)
                  </p>
                </div>
              </section>

              {/* Achievements */}
              <section className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  Achievements &amp; Extracurriculars
                </h4>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {HIGHLIGHTS.map((item) => (
                    <li key={item.id}>
                      <span className="font-semibold text-[var(--ink-primary)]">
                        {item.tag}:{' '}
                      </span>
                      {item.summary}
                    </li>
                  ))}
                </ul>
              </section>
            </article>
          </div>
        )}
      </div>
    </div>
  );
}
