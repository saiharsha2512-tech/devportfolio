import { useState } from 'react';
import {
  Activity,
  AudioLines,
  Globe,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Terminal,
} from 'lucide-react';
import type { ProjectVisualVariant } from '../types/portfolio';

interface ProjectVisualProps {
  imageUrl?: string;
  alt: string;
  title: string;
  subtitle?: string;
  visualVariant?: ProjectVisualVariant;
  className?: string;
}

export function ProjectVisual({
  imageUrl,
  alt,
  title,
  subtitle,
  visualVariant,
  className = 'h-full w-full object-cover',
}: ProjectVisualProps) {
  const [failed, setFailed] = useState(false);

  if (visualVariant === 'mediverse') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[var(--code-bg)] p-6 text-[#EEF3FB] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: 'var(--accent)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: 'var(--marquee-dot)' }}
        />

        <div className="relative flex items-center justify-between text-xs text-[#9FB0CB]">
          <span className="font-mono uppercase tracking-[0.14em]">
            01 / Full-Stack Healthcare
          </span>
          <span className="font-mono tabular-nums">JWT · REST · AI</span>
        </div>

        <div className="relative my-6">
          <p className="font-display text-4xl leading-none font-bold tracking-tight sm:text-5xl">
            <span className="text-white">MEDI</span>
            <span className="text-[var(--marquee-dot)]">VERSE</span>
          </p>
          <p className="mt-2.5 max-w-[36ch] text-xs leading-relaxed text-[#B6C5DC] sm:text-sm">
            Patients, doctors, pharmacies, and AI-assisted guidance unified in one role-protected web platform.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { icon: Stethoscope, label: 'Doctors' },
              { icon: Activity, label: 'Patients' },
              { icon: Sparkles, label: 'AI Assist' },
              { icon: ShieldCheck, label: 'JWT RBAC' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3"
              >
                <Icon
                  className="h-4 w-4 text-[var(--marquee-dot)]"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[#E5ECF7]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-[#9FB0CB]">
          <span>React · Node.js · Express · MongoDB</span>
          <span>OpenAI API</span>
        </div>
      </div>
    );
  }

  if (visualVariant === 'itantra') {
    const waveHeights = [18, 34, 52, 28, 64, 44, 72, 38, 56, 30, 48, 24, 38, 20];
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[var(--code-bg)] p-6 text-[#EEF3FB] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-16 h-60 w-60 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: 'var(--marquee-dot)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-20 h-52 w-52 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: 'var(--accent)' }}
        />

        <div className="relative flex items-center justify-between text-xs text-[#9FB0CB]">
          <span className="font-mono uppercase tracking-[0.14em]">
            02 / Smart India Hackathon
          </span>
          <span className="font-mono tabular-nums">SIH 2026</span>
        </div>

        <div className="relative my-6">
          <div className="flex items-center gap-3">
            <AudioLines
              className="h-7 w-7 text-[var(--marquee-dot)]"
              aria-hidden="true"
            />
            <p className="font-display text-4xl leading-none font-bold tracking-tight text-white sm:text-5xl">
              iTantra
            </p>
          </div>
          <p className="mt-2.5 max-w-[36ch] text-xs leading-relaxed text-[#B6C5DC] sm:text-sm">
            Offline-first multilingual voice alerts and distress messaging built for low-bandwidth environments.
          </p>

          <div
            aria-hidden="true"
            className="mt-6 flex h-20 items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3"
          >
            {waveHeights.map((height, idx) => (
              <span
                key={idx}
                className="w-1.5 rounded-full sm:w-2"
                style={{
                  height: `${height}%`,
                  backgroundColor:
                    idx % 3 === 0
                      ? 'var(--marquee-dot)'
                      : 'rgba(226, 232, 240, 0.35)',
                }}
              />
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-[#9FB0CB]">
          <span className="inline-flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-[var(--marquee-dot)]" aria-hidden="true" />
            Multiple Indian Languages
          </span>
          <span>Flutter · Vosk · ONNX</span>
        </div>
      </div>
    );
  }

  if (visualVariant === 'terminal-grid') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[var(--code-bg)] p-6 text-[#E5E7EB] sm:p-7">
        <div className="flex items-center justify-between text-xs text-[#94A3B8]">
          <span className="font-mono">developer.profile</span>
          <span className="font-mono tabular-nums">OPEN</span>
        </div>

        <div className="my-4 space-y-2.5 font-mono text-[12px] leading-relaxed sm:text-[13px]">
          <p className="text-[#CBD5E1]">const developer = &#123;</p>
          <p className="pl-4 text-[#94A3B8]">
            focus: <span className="text-[#F8FAFC]">&quot;Software Engineering&quot;</span>,
          </p>
          <p className="pl-4 text-[#94A3B8]">
            stack: <span className="text-[#F8FAFC]">&quot;Java + Full Stack&quot;</span>,
          </p>
          <p className="pl-4 text-[#94A3B8]">
            build: <span className="text-[#F8FAFC]">&quot;Real-world products&quot;</span>
          </p>
          <p className="text-[#CBD5E1]">&#125;;</p>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--code-border)] pt-4 text-xs text-[#94A3B8]">
          <span>Java · Backend · Full-Stack</span>
          <span className="tabular-nums">2025–29</span>
        </div>
      </div>
    );
  }

  if (!imageUrl || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-subtle)] p-6 text-center">
        <Terminal
          className="mb-3 h-7 w-7 text-[var(--ink-muted)]"
          aria-hidden="true"
        />
        <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
          {title}
        </p>
        {subtitle && (
          <p className="mt-1 text-xs text-[var(--ink-muted)]">{subtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
