/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  CAPABILITIES,
  DEFAULT_PROFILE,
  EXPERIENCE,
  HIGHLIGHTS,
  PERSONAL_STATEMENT,
  PROJECT_CATEGORIES,
  PROJECTS,
} from './data/seed';
import type {
  BackgroundStyle,
  ProfileData,
  ProjectItem,
  SavedInquiry,
  ThemeId,
  ThemeMode,
} from './types/portfolio';
import {
  getAdjacentProjectId,
  getThemeCssVars,
  sanitizeProfile,
} from './utils/portfolio';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Capabilities } from './components/Capabilities';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { CustomizerDrawer } from './components/CustomizerDrawer';
import { ExperienceAndWriting } from './components/ExperienceAndWriting';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { ResumeModal } from './components/ResumeModal';
import { WorkShowcase } from './components/WorkShowcase';

const PROFILE_STORAGE_KEY = 'portfolio_template_profile_v5';
const THEME_STORAGE_KEY = 'portfolio_template_theme_v2';
const INQUIRIES_STORAGE_KEY = 'portfolio_template_inquiries_v1';

function loadInitialProfile(): ProfileData {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    return sanitizeProfile(JSON.parse(raw), DEFAULT_PROFILE);
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadInitialTheme(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'dark' || raw === 'light') return raw;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function loadInitialInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(loadInitialProfile);
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(
    loadInitialInquiries,
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  const selectedProject: ProjectItem | null =
    PROJECTS.find((item) => item.id === selectedProjectId) ?? null;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const vars = getThemeCssVars(profile.themeId, theme);
    for (const [key, value] of Object.entries(vars)) {
      root.style.setProperty(key, value);
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme, profile.themeId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
    document.title = `${profile.name} — ${profile.role}`;
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        INQUIRIES_STORAGE_KEY,
        JSON.stringify(savedInquiries),
      );
    } catch {
      // ignore storage errors
    }
  }, [savedInquiries]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSelectTheme = (themeId: ThemeId) => {
    setProfile((prev) => ({ ...prev, themeId }));
  };

  const handleSelectBackgroundStyle = (backgroundStyle: BackgroundStyle) => {
    setProfile((prev) => ({ ...prev, backgroundStyle }));
  };

  const handleContactScroll = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProjectId) return;
    const nextId = getAdjacentProjectId(PROJECTS, selectedProjectId, direction);
    setSelectedProjectId(nextId);
  };

  const handleUpdateProfile = (next: ProfileData) => {
    setProfile(sanitizeProfile(next, DEFAULT_PROFILE));
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    setTheme('light');
    try {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const handleSaveInquiry = (inquiry: SavedInquiry) => {
    setSavedInquiries((prev) => [inquiry, ...prev]);
  };

  const handleClearInquiries = () => {
    setSavedInquiries([]);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
      <AnimatedBackground
        styleMode={profile.backgroundStyle}
        themeId={profile.themeId}
        mode={theme}
      />

      <div className="relative z-10">
        <Header name={profile.name} onContactClick={handleContactScroll} />

        <main>
          <Hero
            profile={profile}
            theme={theme}
            onSelectTheme={handleSelectTheme}
            onSelectBackgroundStyle={handleSelectBackgroundStyle}
            onToggleTheme={handleToggleTheme}
            onOpenCustomizer={() => setCustomizerOpen(true)}
            onOpenResume={() => setResumeOpen(true)}
          />

          <MarqueeRibbon />

          <WorkShowcase
            projects={PROJECTS}
            categories={PROJECT_CATEGORIES}
            onSelectProject={(project) => setSelectedProjectId(project.id)}
          />

          <Capabilities items={CAPABILITIES} />

          <ExperienceAndWriting
            profile={profile}
            experience={EXPERIENCE}
            highlights={HIGHLIGHTS}
            personalStatement={PERSONAL_STATEMENT}
            onOpenResume={() => setResumeOpen(true)}
          />

          <ContactSection
            profile={profile}
            savedInquiries={savedInquiries}
            onSaveInquiry={handleSaveInquiry}
            onClearInquiries={handleClearInquiries}
            onOpenResume={() => setResumeOpen(true)}
          />
        </main>

        <Footer
          profile={profile}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateProject}
      />

      <ResumeModal
        open={resumeOpen}
        name={profile.name}
        resumeUrl={profile.resumeUrl}
        resumeLabel={profile.resumeLabel}
        onClose={() => setResumeOpen(false)}
      />

      <CustomizerDrawer
        open={customizerOpen}
        profile={profile}
        projects={PROJECTS}
        theme={theme}
        onClose={() => setCustomizerOpen(false)}
        onUpdateProfile={handleUpdateProfile}
        onToggleTheme={(next) => setTheme(next)}
        onResetProfile={handleResetProfile}
      />
    </div>
  );
}
