import { useEffect, useState } from 'react';
import { Check, Download, RotateCcw, X } from 'lucide-react';
import type {
  BackgroundStyle,
  ProfileData,
  ProjectItem,
  ThemeId,
  ThemeMode,
} from '../types/portfolio';
import {
  BACKGROUND_STYLE_ORDER,
  BACKGROUND_STYLES,
  exportTemplateConfig,
  THEME_DEFINITIONS,
  THEME_ORDER,
} from '../utils/portfolio';

interface CustomizerDrawerProps {
  open: boolean;
  profile: ProfileData;
  projects: ProjectItem[];
  theme: ThemeMode;
  onClose: () => void;
  onUpdateProfile: (next: ProfileData) => void;
  onToggleTheme: (next: ThemeMode) => void;
  onResetProfile: () => void;
}

export function CustomizerDrawer({
  open,
  profile,
  projects,
  theme,
  onClose,
  onUpdateProfile,
  onToggleTheme,
  onResetProfile,
}: CustomizerDrawerProps) {
  const [draft, setDraft] = useState<ProfileData>(profile);
  const [exportedNote, setExportedNote] = useState(false);

  useEffect(() => {
    setDraft(profile);
  }, [profile, open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleApply = () => {
    onUpdateProfile(draft);
    onClose();
  };

  const handleThemeSelect = (themeId: ThemeId) => {
    const next = { ...draft, themeId };
    setDraft(next);
    onUpdateProfile(next);
  };

  const handleBackgroundSelect = (backgroundStyle: BackgroundStyle) => {
    const next = { ...draft, backgroundStyle };
    setDraft(next);
    onUpdateProfile(next);
  };

  const handleExportJson = () => {
    const json = exportTemplateConfig(draft, projects);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${draft.name.toLowerCase().replace(/\s+/g, '-')}-portfolio.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setExportedNote(true);
    window.setTimeout(() => setExportedNote(false), 2400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/55"
      onClick={onClose}
    >
      <aside
        className="modal-scroll flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6 py-4">
            <div>
              <h2
                id="customizer-title"
                className="font-display text-lg font-semibold text-[var(--ink-primary)]"
              >
                Customize Template
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">
                Switch full atmosphere themes and export config JSON.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close customizer"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-6 p-6">
            {/* Appearance Light / Dark */}
            <div>
              <p className="text-xs font-medium text-[var(--ink-secondary)]">
                Appearance
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-[var(--bg-subtle)] p-1">
                <button
                  type="button"
                  onClick={() => onToggleTheme('light')}
                  className={`cursor-pointer rounded-md py-2 text-xs font-medium transition-colors ${
                    theme === 'light'
                      ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  Light Mode
                </button>
                <button
                  type="button"
                  onClick={() => onToggleTheme('dark')}
                  className={`cursor-pointer rounded-md py-2 text-xs font-medium transition-colors ${
                    theme === 'dark'
                      ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  Dark Mode
                </button>
              </div>
            </div>

            {/* Full Color Theme Selector */}
            <div>
              <p className="text-xs font-medium text-[var(--ink-secondary)]">
                Color Theme
              </p>
              <div className="mt-2.5 space-y-2.5">
                {THEME_ORDER.map((id) => {
                  const def = THEME_DEFINITIONS[id];
                  const active = draft.themeId === id;
                  const modeTokens = theme === 'dark' ? def.dark : def.light;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleThemeSelect(id)}
                      className={`w-full cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--bg-surface)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="flex h-5 w-10 overflow-hidden rounded-md ring-1 ring-black/10"
                          >
                            <span
                              className="h-full w-1/3"
                              style={{ backgroundColor: modeTokens.bgCanvas }}
                            />
                            <span
                              className="h-full w-1/3"
                              style={{ backgroundColor: modeTokens.bgMarquee }}
                            />
                            <span
                              className="h-full w-1/3"
                              style={{ backgroundColor: modeTokens.accent }}
                            />
                          </span>
                          <span className="text-sm font-semibold text-[var(--ink-primary)]">
                            {def.name}
                          </span>
                        </div>
                        {active && (
                          <Check
                            className="h-4 w-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                        {def.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Moving Background Selector */}
            <div className="border-t border-[var(--border-subtle)] pt-5">
              <p className="text-xs font-medium text-[var(--ink-secondary)]">
                Background Motion
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {BACKGROUND_STYLE_ORDER.map((styleId) => {
                  const styleDef = BACKGROUND_STYLES[styleId];
                  const active = draft.backgroundStyle === styleId;
                  return (
                    <button
                      key={styleId}
                      type="button"
                      onClick={() => handleBackgroundSelect(styleId)}
                      className={`cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--bg-surface)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-xs font-semibold text-[var(--ink-primary)]">
                          {styleDef.label}
                        </span>
                        {active && (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-[var(--ink-muted)]">
                        {styleDef.shortLabel === 'Aurora'
                          ? 'Drifting glow'
                          : styleDef.shortLabel === 'Nodes'
                            ? 'Live lattice'
                            : styleDef.shortLabel === 'Grid'
                              ? 'Dot & beam'
                              : 'No motion'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Profile inputs */}
            <div className="space-y-4 border-t border-[var(--border-subtle)] pt-5">
              <div>
                <label
                  htmlFor="custom-name"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Full name
                </label>
                <input
                  id="custom-name"
                  type="text"
                  value={draft.name}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, name: event.target.value }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-role"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Role title
                </label>
                <input
                  id="custom-role"
                  type="text"
                  value={draft.role}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, role: event.target.value }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-headline"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Hero headline
                </label>
                <textarea
                  id="custom-headline"
                  rows={2}
                  value={draft.headline}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, headline: event.target.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-lead"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Short bio
                </label>
                <textarea
                  id="custom-lead"
                  rows={3}
                  value={draft.lead}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, lead: event.target.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-availability"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Availability
                </label>
                <input
                  id="custom-availability"
                  type="text"
                  value={draft.availability}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, availability: event.target.value }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-email"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Contact email (optional)
                </label>
                <input
                  id="custom-email"
                  type="email"
                  value={draft.email}
                  placeholder="you@example.com"
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, email: event.target.value }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-location"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Location
                </label>
                <input
                  id="custom-location"
                  type="text"
                  value={draft.location}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, location: event.target.value }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-github"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  GitHub URL
                </label>
                <input
                  id="custom-github"
                  type="url"
                  value={draft.githubUrl}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, githubUrl: event.target.value }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-linkedin"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  LinkedIn URL
                </label>
                <input
                  id="custom-linkedin"
                  type="url"
                  value={draft.linkedinUrl}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, linkedinUrl: event.target.value }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 space-y-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6">
          {exportedNote && (
            <p className="text-center text-xs font-medium text-[var(--accent)]">
              Downloaded portfolio JSON configuration.
            </p>
          )}
          <button
            type="button"
            onClick={handleApply}
            className="w-full cursor-pointer rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Save & Apply Changes
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => {
                onResetProfile();
                onClose();
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Default
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
