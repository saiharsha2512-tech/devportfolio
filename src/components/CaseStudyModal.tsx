import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
}: CaseStudyModalProps) {
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!project) return;
    setCopiedCode(false);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(project.codeSnippet.code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-scroll relative flex max-h-[92vh] w-full max-w-[980px] flex-col overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
            <span className="font-mono font-medium text-[var(--accent)] tabular-nums">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-9">
          <div className="max-w-3xl">
            <h2
              id="case-study-title"
              className="font-display text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              {project.subtitle}
            </p>
          </div>

          {/* Metadata row */}
          <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-[var(--border-subtle)] py-5 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-xs text-[var(--ink-muted)]">Context</dt>
              <dd className="mt-1 font-medium text-[var(--ink-primary)]">
                {project.client}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--ink-muted)]">Role</dt>
              <dd className="mt-1 font-medium text-[var(--ink-primary)]">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--ink-muted)]">Timeline</dt>
              <dd className="mt-1 font-medium text-[var(--ink-primary)] tabular-nums">
                {project.timeline}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--ink-muted)]">Primary Result</dt>
              <dd className="mt-1 font-medium text-[var(--accent)]">
                {project.outcome.split(' across')[0]}
              </dd>
            </div>
          </dl>

          {/* Hero visual */}
          <div className="mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
            <ProjectVisual
              imageUrl={project.imageUrl}
              visualVariant={project.visualVariant}
              alt={`${project.title} detailed preview`}
              title={project.title}
              subtitle={project.client}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Problem / Solution / Highlights */}
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                The Problem
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {project.problem}
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                The Approach
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-[var(--border-subtle)] pt-8">
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              Key Features &amp; Learnings
            </h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm leading-relaxed text-[var(--ink-secondary)]"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture table */}
          <div className="mt-10 border-t border-[var(--border-subtle)] pt-8">
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              Architecture Decisions
            </h3>
            <div className="mt-4 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-1">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-xs font-medium text-[var(--ink-muted)]">
                    <th className="py-3 pr-4">Layer</th>
                    <th className="py-3 pr-4">Technology</th>
                    <th className="py-3">Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {project.specs.map((spec) => (
                    <tr key={spec.layer}>
                      <td className="py-3 pr-4 font-medium text-[var(--ink-primary)]">
                        {spec.layer}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-[var(--accent)]">
                        {spec.choice}
                      </td>
                      <td className="py-3 text-[var(--ink-muted)]">
                        {spec.detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Code snippet */}
          <div className="mt-10 overflow-hidden rounded-xl border border-[var(--code-border)] bg-[var(--code-bg)]">
            <div className="flex items-center justify-between border-b border-[var(--code-border)] px-4 py-2.5 text-xs text-[#94A3B8]">
              <span className="font-mono">{project.codeSnippet.filename}</span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#CBD5E1] transition-colors hover:text-white"
              >
                {copiedCode ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy snippet
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed text-[#E5E7EB]">
              <code>{project.codeSnippet.code}</code>
            </pre>
          </div>

          {/* Links */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
            <div className="flex flex-wrap items-center gap-4">
              {project.liveUrl !== project.repoUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Live Preview
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                View on GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                aria-label="Previous case study"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                onClick={() => onNavigate('next')}
                aria-label="Next case study"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
