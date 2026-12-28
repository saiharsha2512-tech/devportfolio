import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ArticleItem } from '../types/portfolio';

interface ArticleModalProps {
  article: ArticleItem | null;
  authorName: string;
  onClose: () => void;
}

export function ArticleModal({ article, authorName, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;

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
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-scroll relative max-h-[90vh] w-full max-w-[740px] overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6 py-4">
          <p className="text-xs text-[var(--ink-muted)]">
            {article.category} · {article.date} · {article.readTime}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <article className="px-6 py-8 sm:px-10 sm:py-10">
          <h2
            id="article-modal-title"
            className="font-display text-2xl leading-[1.15] font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
          >
            {article.title}
          </h2>
          <p className="mt-3 text-sm text-[var(--ink-muted)]">By {authorName}</p>

          <p className="mt-6 border-t border-[var(--border-subtle)] pt-6 text-base leading-relaxed text-[var(--ink-secondary)]">
            {article.excerpt}
          </p>

          <div className="mt-8 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {section.heading}
                </h3>
                <div className="mt-3 space-y-4 text-[15px] leading-[1.72] text-[var(--ink-secondary)]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.code && (
                  <div className="mt-5 overflow-hidden rounded-xl border border-[var(--code-border)] bg-[var(--code-bg)]">
                    <p className="border-b border-[var(--code-border)] px-4 py-2 font-mono text-xs text-[#94A3B8]">
                      {section.code.filename}
                    </p>
                    <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[#E5E7EB]">
                      <code>{section.code.snippet}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
