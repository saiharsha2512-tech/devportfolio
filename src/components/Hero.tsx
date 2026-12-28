import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Moon,
  SlidersHorizontal,
  Sun,
  Waves,
} from 'lucide-react';
import { useState } from 'react';
import type {
  BackgroundStyle,
  ProfileData,
  ThemeId,
  ThemeMode,
} from '../types/portfolio';
import {
  BACKGROUND_STYLES,
  getNextBackgroundStyle,
  THEME_DEFINITIONS,
  THEME_ORDER,
} from '../utils/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface HeroProps {
  profile: ProfileData;
  theme: ThemeMode;
  onSelectTheme: (themeId: ThemeId) => void;
  onSelectBackgroundStyle: (style: BackgroundStyle) => void;
  onToggleTheme: () => void;
  onOpenCustomizer: () => void;
  onOpenResume: () => void;
}

export function Hero({
  profile,
  theme,
  onSelectTheme,
  onSelectBackgroundStyle,
  onToggleTheme,
  onOpenCustomizer,
  onOpenResume,
}: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const currentBg = BACKGROUND_STYLES[profile.backgroundStyle];

  return (
    <section
      id="top"
      className="border-b border-[var(--border-subtle)] bg-transparent transition-colors"
    >
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Split-screen hero with balanced heights */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[var(--accent)]">
                {profile.specialties}
              </p>

              <h1 className="font-display mt-5 max-w-[18ch] text-[clamp(2.45rem,4.1vw,3.7rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[var(--ink-primary)]">
                {profile.headline}
              </h1>

              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
                {profile.lead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
                <a
                  href="#work"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--cta-solid-bg)] px-5 py-2.5 text-sm font-medium text-[var(--cta-solid-ink)] transition-colors duration-150 hover:bg-[var(--cta-solid-hover)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  View Projects
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View Resume
                </button>

                {profile.email ? (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-1 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        Copied {profile.email}
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
                        {profile.email}
                      </>
                    )}
                  </button>
                ) : (
                  <div className="flex items-center gap-4 pl-1 text-sm font-medium">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)] whitespace-nowrap"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)] whitespace-nowrap"
                    >
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Theme Switcher & Workspace Meta Strip */}
            <div className="space-y-4 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div
                  role="radiogroup"
                  aria-label="Choose portfolio theme"
                  className="flex flex-wrap items-center gap-1 rounded-lg bg-[var(--bg-subtle)] p-1"
                >
                  {THEME_ORDER.map((id) => {
                    const def = THEME_DEFINITIONS[id];
                    const isActive = profile.themeId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => onSelectTheme(id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                          isActive
                            ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-3 w-3 overflow-hidden rounded-full ring-1 ring-black/15"
                        >
                          <span
                            className="h-full w-1/2"
                            style={{ backgroundColor: def.swatches[0] }}
                          />
                          <span
                            className="h-full w-1/2"
                            style={{ backgroundColor: def.swatches[1] }}
                          />
                        </span>
                        {def.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectBackgroundStyle(
                        getNextBackgroundStyle(profile.backgroundStyle),
                      )
                    }
                    aria-label={`Change moving background (current: ${currentBg.label})`}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                  >
                    <Waves className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    {currentBg.shortLabel}
                  </button>

                  <span aria-hidden="true" className="text-[var(--border-strong)]">
                    |
                  </span>

                  <button
                    type="button"
                    onClick={onOpenCustomizer}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    Customize
                  </button>

                  <span aria-hidden="true" className="text-[var(--border-strong)]">
                    |
                  </span>

                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                  >
                    {theme === 'light' ? (
                      <>
                        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                        Dark
                      </>
                    ) : (
                      <>
                        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                        Light
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--ink-muted)]">
                <span className="font-medium text-[var(--ink-primary)]">
                  {profile.location}
                </span>
                <span aria-hidden="true">·</span>
                <span>{profile.availability}</span>
              </div>
            </div>
          </div>

          {/* Right column: natural 4:5 editorial portrait frame */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2 sm:max-w-[390px] lg:max-w-[400px]">
              <div className="h-full w-full overflow-hidden rounded-[calc(1rem-0.5rem)] bg-[#0A0C12]">
                <ProjectVisual
                  imageUrl={profile.portraitUrl}
                  alt={`${profile.name}, ${profile.role}`}
                  title={profile.name}
                  subtitle={profile.role}
                  className="h-full w-full scale-[1.06] object-cover object-[50%_26%]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width impact strip */}
        <div
          className={`mt-14 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-[var(--border-subtle)] pt-10 sm:grid-cols-3 ${
            profile.stats.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'
          }`}
        >
          {profile.stats.map((stat, idx) => (
            <div key={stat.label} className="space-y-1.5">
              <p
                className={`font-display text-3xl font-semibold tracking-tight tabular-nums lg:text-[2.25rem] ${
                  idx === 0 || idx === 2
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--ink-primary)]'
                }`}
              >
                {stat.value}
              </p>
              <p className="text-sm leading-snug text-[var(--ink-muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
