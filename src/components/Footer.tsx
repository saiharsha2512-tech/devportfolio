import { Moon, SlidersHorizontal, Sun } from 'lucide-react';
import type { ProfileData, ThemeMode } from '../types/portfolio';

interface FooterProps {
  profile: ProfileData;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCustomizer: () => void;
}

export function Footer({
  profile,
  theme,
  onToggleTheme,
  onOpenCustomizer,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-band)]/80 transition-colors">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="text-sm text-[var(--ink-muted)]">
          <span className="font-display font-semibold text-[var(--ink-primary)]">
            {profile.name}
          </span>
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          <span className="tabular-nums">© {year}</span>
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          <span>{profile.role}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--ink-muted)]">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--ink-primary)]"
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--ink-primary)]"
          >
            LinkedIn
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--ink-primary)]"
          >
            Resume
          </a>
          {profile.twitterUrl && (
            <a
              href={profile.twitterUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[var(--ink-primary)]"
            >
              X
            </a>
          )}

          <button
            type="button"
            onClick={onOpenCustomizer}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Customize
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
          >
            {theme === 'light' ? (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
      </div>
    </footer>
  );
}
