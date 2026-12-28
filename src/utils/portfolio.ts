import type {
  AccentKey,
  BackgroundStyle,
  InquiryInput,
  InquiryValidationErrors,
  ProfileData,
  ProjectCategory,
  ProjectItem,
  ThemeId,
  ThemeMode,
} from '../types/portfolio';

export interface AccentPalette {
  key: AccentKey;
  label: string;
  lightHex: string;
  lightHoverHex: string;
  lightSoftHex: string;
  darkHex: string;
  darkHoverHex: string;
  darkSoftRgba: string;
}

export interface ThemeTokens {
  bgCanvas: string;
  bgHeader: string;
  bgBand: string;
  bgSurface: string;
  bgSurfaceHover: string;
  bgSubtle: string;
  bgMarquee: string;
  marqueeInk: string;
  marqueeDot: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  borderSubtle: string;
  borderStrong: string;
  accent: string;
  accentHover: string;
  accentSoft: string;
  accentSecondary: string;
  accentInk: string;
  heroWash: string;
  codeBg: string;
  codeBorder: string;
  ctaSolidBg: string;
  ctaSolidHover: string;
  ctaSolidInk: string;
  dangerInk: string;
}

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  shortLabel: string;
  description: string;
  swatches: [string, string, string];
  light: ThemeTokens;
  dark: ThemeTokens;
}

export const THEME_ORDER: ThemeId[] = ['cobalt', 'sage', 'atelier', 'indigo'];

export interface BackgroundStyleDefinition {
  id: BackgroundStyle;
  label: string;
  shortLabel: string;
  description: string;
}

export const BACKGROUND_STYLE_ORDER: BackgroundStyle[] = [
  'aurora',
  'constellation',
  'contours',
  'minimal',
];

export const BACKGROUND_STYLES: Record<BackgroundStyle, BackgroundStyleDefinition> = {
  aurora: {
    id: 'aurora',
    label: 'Drifting Aurora',
    shortLabel: 'Aurora',
    description: 'Layered atmospheric color gradients gliding smoothly across the canvas.',
  },
  constellation: {
    id: 'constellation',
    label: 'Connected Nodes',
    shortLabel: 'Nodes',
    description: 'Interactive geometric lattice gently drifting and responding to your cursor.',
  },
  contours: {
    id: 'contours',
    label: 'Flowing Grid',
    shortLabel: 'Grid',
    description: 'Moving architectural dot field with soft sweeping light ribbons.',
  },
  minimal: {
    id: 'minimal',
    label: 'Calm Static',
    shortLabel: 'Static',
    description: 'Still theme canvas without background movement.',
  },
};

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return `rgba(29, 78, 216, ${alpha})`;
  }
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function getNextBackgroundStyle(current: BackgroundStyle): BackgroundStyle {
  const idx = BACKGROUND_STYLE_ORDER.indexOf(current);
  return BACKGROUND_STYLE_ORDER[(idx + 1) % BACKGROUND_STYLE_ORDER.length];
}

export const THEME_DEFINITIONS: Record<ThemeId, ThemeDefinition> = {
  cobalt: {
    id: 'cobalt',
    name: 'Cobalt Studio',
    shortLabel: 'Cobalt',
    description: 'Crisp sapphire bands, cool slate paper, and deep midnight ink.',
    swatches: ['#1D4ED8', '#122959', '#E6EDF8'],
    light: {
      bgCanvas: '#F3F6FB',
      bgHeader: 'rgba(243, 246, 251, 0.94)',
      bgBand: '#E6EDF8',
      bgSurface: '#FFFFFF',
      bgSurfaceHover: '#F8FAFF',
      bgSubtle: '#E3EBF6',
      bgMarquee: '#122959',
      marqueeInk: '#F4F7FC',
      marqueeDot: '#60A5FA',
      inkPrimary: '#0D1629',
      inkSecondary: '#2D3C56',
      inkMuted: '#52627C',
      borderSubtle: '#D5DFED',
      borderStrong: '#B4C4DC',
      accent: '#1D4ED8',
      accentHover: '#1E40AF',
      accentSoft: '#E0EBFF',
      accentSecondary: '#0F766E',
      accentInk: '#FFFFFF',
      heroWash:
        'radial-gradient(64% 58% at 78% 18%, rgba(29, 78, 216, 0.14) 0%, rgba(56, 189, 248, 0.06) 45%, rgba(243, 246, 251, 0) 78%)',
      codeBg: '#0C1526',
      codeBorder: '#1E2C47',
      ctaSolidBg: '#0D1629',
      ctaSolidHover: '#1D2C4A',
      ctaSolidInk: '#F8FAFF',
      dangerInk: '#BE123C',
    },
    dark: {
      bgCanvas: '#090F1D',
      bgHeader: 'rgba(9, 15, 29, 0.94)',
      bgBand: '#0E1629',
      bgSurface: '#121C33',
      bgSurfaceHover: '#182542',
      bgSubtle: '#192642',
      bgMarquee: '#173473',
      marqueeInk: '#F4F7FC',
      marqueeDot: '#93C5FD',
      inkPrimary: '#EEF3FB',
      inkSecondary: '#C9D5EA',
      inkMuted: '#93A4C0',
      borderSubtle: '#22304F',
      borderStrong: '#324670',
      accent: '#60A5FA',
      accentHover: '#93C5FD',
      accentSoft: 'rgba(59, 130, 246, 0.18)',
      accentSecondary: '#2DD4BF',
      accentInk: '#071020',
      heroWash:
        'radial-gradient(60% 55% at 78% 18%, rgba(59, 130, 246, 0.2) 0%, rgba(30, 64, 175, 0.08) 48%, rgba(9, 15, 29, 0) 80%)',
      codeBg: '#070D18',
      codeBorder: '#1D2B47',
      ctaSolidBg: '#EEF3FB',
      ctaSolidHover: '#DCE6F5',
      ctaSolidInk: '#090F1D',
      dangerInk: '#FB7185',
    },
  },
  sage: {
    id: 'sage',
    name: 'Sage & Forest',
    shortLabel: 'Sage',
    description: 'Eucalyptus tinted bands, deep pine ink, and calm emerald actions.',
    swatches: ['#047857', '#133329', '#E2ECE6'],
    light: {
      bgCanvas: '#F2F6F3',
      bgHeader: 'rgba(242, 246, 243, 0.94)',
      bgBand: '#E2ECE6',
      bgSurface: '#FCFDFC',
      bgSurfaceHover: '#F5FAF7',
      bgSubtle: '#DCE7DF',
      bgMarquee: '#12352B',
      marqueeInk: '#F1F7F4',
      marqueeDot: '#6EE7B7',
      inkPrimary: '#0E2019',
      inkSecondary: '#2B4239',
      inkMuted: '#4C645A',
      borderSubtle: '#C8D8CE',
      borderStrong: '#A5BCAE',
      accent: '#047857',
      accentHover: '#065F46',
      accentSoft: '#D7F2E7',
      accentSecondary: '#B45309',
      accentInk: '#FFFFFF',
      heroWash:
        'radial-gradient(64% 58% at 78% 18%, rgba(4, 120, 87, 0.14) 0%, rgba(16, 185, 129, 0.06) 45%, rgba(242, 246, 243, 0) 78%)',
      codeBg: '#0B1D16',
      codeBorder: '#1B3A2E',
      ctaSolidBg: '#0E2019',
      ctaSolidHover: '#19372B',
      ctaSolidInk: '#F2F6F3',
      dangerInk: '#BE123C',
    },
    dark: {
      bgCanvas: '#08130F',
      bgHeader: 'rgba(8, 19, 15, 0.94)',
      bgBand: '#0C1C16',
      bgSurface: '#10261E',
      bgSurfaceHover: '#163329',
      bgSubtle: '#17352A',
      bgMarquee: '#104535',
      marqueeInk: '#ECFDF5',
      marqueeDot: '#6EE7B7',
      inkPrimary: '#EAF5F0',
      inkSecondary: '#C2DBD0',
      inkMuted: '#89A99B',
      borderSubtle: '#1F3D31',
      borderStrong: '#2D5947',
      accent: '#34D399',
      accentHover: '#6EE7B7',
      accentSoft: 'rgba(16, 185, 129, 0.18)',
      accentSecondary: '#FBBF24',
      accentInk: '#06140F',
      heroWash:
        'radial-gradient(60% 55% at 78% 18%, rgba(16, 185, 129, 0.2) 0%, rgba(6, 95, 70, 0.08) 48%, rgba(8, 19, 15, 0) 80%)',
      codeBg: '#06100C',
      codeBorder: '#173328',
      ctaSolidBg: '#EAF5F0',
      ctaSolidHover: '#D4EAE0',
      ctaSolidInk: '#08130F',
      dangerInk: '#FB7185',
    },
  },
  atelier: {
    id: 'atelier',
    name: 'Terracotta Print',
    shortLabel: 'Atelier',
    description: 'Archival linen paper, espresso typography, and burnt sienna bands.',
    swatches: ['#B44324', '#4A2116', '#EFE4D7'],
    light: {
      bgCanvas: '#F8F2EA',
      bgHeader: 'rgba(248, 242, 234, 0.94)',
      bgBand: '#EFE4D7',
      bgSurface: '#FFFDF9',
      bgSurfaceHover: '#FAF4EC',
      bgSubtle: '#E9DCCD',
      bgMarquee: '#4A2116',
      marqueeInk: '#FAF3EA',
      marqueeDot: '#F29F74',
      inkPrimary: '#1E1410',
      inkSecondary: '#433229',
      inkMuted: '#6B5548',
      borderSubtle: '#DFD0BF',
      borderStrong: '#C5B09B',
      accent: '#B44324',
      accentHover: '#96351B',
      accentSoft: '#FAE3DA',
      accentSecondary: '#1E5F5A',
      accentInk: '#FFFFFF',
      heroWash:
        'radial-gradient(64% 58% at 78% 18%, rgba(180, 67, 36, 0.14) 0%, rgba(217, 119, 6, 0.06) 46%, rgba(248, 242, 234, 0) 78%)',
      codeBg: '#1D1410',
      codeBorder: '#3B2820',
      ctaSolidBg: '#1E1410',
      ctaSolidHover: '#35231B',
      ctaSolidInk: '#FAF3EA',
      dangerInk: '#9F1239',
    },
    dark: {
      bgCanvas: '#140E0B',
      bgHeader: 'rgba(20, 14, 11, 0.94)',
      bgBand: '#1B130F',
      bgSurface: '#241A15',
      bgSurfaceHover: '#2E221B',
      bgSubtle: '#30221B',
      bgMarquee: '#5C2618',
      marqueeInk: '#FAF1E7',
      marqueeDot: '#FDBA74',
      inkPrimary: '#F6ECE2',
      inkSecondary: '#D8C6B6',
      inkMuted: '#A8917F',
      borderSubtle: '#3D2E26',
      borderStrong: '#574135',
      accent: '#E8805D',
      accentHover: '#F29D80',
      accentSoft: 'rgba(232, 128, 93, 0.18)',
      accentSecondary: '#5EEAD4',
      accentInk: '#1A0D08',
      heroWash:
        'radial-gradient(60% 55% at 78% 18%, rgba(224, 122, 95, 0.2) 0%, rgba(154, 52, 18, 0.08) 48%, rgba(20, 14, 11, 0) 80%)',
      codeBg: '#0E0907',
      codeBorder: '#31231C',
      ctaSolidBg: '#F6ECE2',
      ctaSolidHover: '#E8D9C8',
      ctaSolidInk: '#140E0B',
      dangerInk: '#FDA4AF',
    },
  },
  indigo: {
    id: 'indigo',
    name: 'Indigo & Amber',
    shortLabel: 'Indigo',
    description: 'Soft iris-tinted paper paired with royal indigo and warm amber highlights.',
    swatches: ['#4338CA', '#D97706', '#EAE6F7'],
    light: {
      bgCanvas: '#F4F2FA',
      bgHeader: 'rgba(244, 242, 250, 0.94)',
      bgBand: '#EAE6F7',
      bgSurface: '#FFFFFF',
      bgSurfaceHover: '#F9F7FD',
      bgSubtle: '#E3DDF4',
      bgMarquee: '#231A52',
      marqueeInk: '#F5F3FC',
      marqueeDot: '#FBBF24',
      inkPrimary: '#16112C',
      inkSecondary: '#352D54',
      inkMuted: '#5B537B',
      borderSubtle: '#D6CEE9',
      borderStrong: '#B7A9D8',
      accent: '#4338CA',
      accentHover: '#3730A3',
      accentSoft: '#E5E3FA',
      accentSecondary: '#B45309',
      accentInk: '#FFFFFF',
      heroWash:
        'radial-gradient(64% 58% at 78% 18%, rgba(67, 56, 202, 0.14) 0%, rgba(217, 119, 6, 0.07) 48%, rgba(244, 242, 250, 0) 80%)',
      codeBg: '#120E28',
      codeBorder: '#2B2354',
      ctaSolidBg: '#16112C',
      ctaSolidHover: '#281F4D',
      ctaSolidInk: '#F8F7FD',
      dangerInk: '#BE123C',
    },
    dark: {
      bgCanvas: '#0D0A1B',
      bgHeader: 'rgba(13, 10, 27, 0.94)',
      bgBand: '#130F26',
      bgSurface: '#1B1536',
      bgSurfaceHover: '#241C47',
      bgSubtle: '#261D4A',
      bgMarquee: '#2E2370',
      marqueeInk: '#F5F3FC',
      marqueeDot: '#FBBF24',
      inkPrimary: '#F1EEFA',
      inkSecondary: '#CBC4E3',
      inkMuted: '#998FC0',
      borderSubtle: '#2F2657',
      borderStrong: '#44377A',
      accent: '#818CF8',
      accentHover: '#A5B4FC',
      accentSoft: 'rgba(129, 140, 248, 0.2)',
      accentSecondary: '#FBBF24',
      accentInk: '#0B0819',
      heroWash:
        'radial-gradient(60% 55% at 78% 18%, rgba(129, 140, 248, 0.22) 0%, rgba(245, 158, 11, 0.08) 52%, rgba(13, 10, 27, 0) 80%)',
      codeBg: '#090714',
      codeBorder: '#241C47',
      ctaSolidBg: '#F1EEFA',
      ctaSolidHover: '#DFD9F2',
      ctaSolidInk: '#0D0A1B',
      dangerInk: '#FB7185',
    },
  },
};

export const ACCENT_PALETTES: Record<AccentKey, AccentPalette> = {
  cobalt: {
    key: 'cobalt',
    label: 'Cobalt Blue',
    lightHex: '#1D4ED8',
    lightHoverHex: '#1E40AF',
    lightSoftHex: '#E0EBFF',
    darkHex: '#60A5FA',
    darkHoverHex: '#93C5FD',
    darkSoftRgba: 'rgba(59, 130, 246, 0.18)',
  },
  emerald: {
    key: 'emerald',
    label: 'Forest Emerald',
    lightHex: '#047857',
    lightHoverHex: '#065F46',
    lightSoftHex: '#D7F2E7',
    darkHex: '#34D399',
    darkHoverHex: '#6EE7B7',
    darkSoftRgba: 'rgba(16, 185, 129, 0.18)',
  },
  cinnabar: {
    key: 'cinnabar',
    label: 'Terracotta Red',
    lightHex: '#B44324',
    lightHoverHex: '#96351B',
    lightSoftHex: '#FAE3DA',
    darkHex: '#E8805D',
    darkHoverHex: '#F29D80',
    darkSoftRgba: 'rgba(232, 128, 93, 0.18)',
  },
  amber: {
    key: 'amber',
    label: 'Royal Indigo',
    lightHex: '#4338CA',
    lightHoverHex: '#3730A3',
    lightSoftHex: '#E5E3FA',
    darkHex: '#818CF8',
    darkHoverHex: '#A5B4FC',
    darkSoftRgba: 'rgba(129, 140, 248, 0.2)',
  },
};

export function getThemeCssVars(
  themeId: ThemeId,
  mode: ThemeMode,
): Record<string, string> {
  const def = THEME_DEFINITIONS[themeId] ?? THEME_DEFINITIONS.cobalt;
  const tokens = mode === 'dark' ? def.dark : def.light;

  return {
    '--bg-canvas': tokens.bgCanvas,
    '--bg-header': tokens.bgHeader,
    '--bg-band': tokens.bgBand,
    '--bg-surface': tokens.bgSurface,
    '--bg-surface-hover': tokens.bgSurfaceHover,
    '--bg-subtle': tokens.bgSubtle,
    '--bg-marquee': tokens.bgMarquee,
    '--marquee-ink': tokens.marqueeInk,
    '--marquee-dot': tokens.marqueeDot,
    '--ink-primary': tokens.inkPrimary,
    '--ink-secondary': tokens.inkSecondary,
    '--ink-muted': tokens.inkMuted,
    '--border-subtle': tokens.borderSubtle,
    '--border-strong': tokens.borderStrong,
    '--accent': tokens.accent,
    '--accent-hover': tokens.accentHover,
    '--accent-soft': tokens.accentSoft,
    '--accent-secondary': tokens.accentSecondary,
    '--accent-ink': tokens.accentInk,
    '--hero-wash': tokens.heroWash,
    '--code-bg': tokens.codeBg,
    '--code-border': tokens.codeBorder,
    '--cta-solid-bg': tokens.ctaSolidBg,
    '--cta-solid-hover': tokens.ctaSolidHover,
    '--cta-solid-ink': tokens.ctaSolidInk,
    '--danger-ink': tokens.dangerInk,
  };
}

export function getAccentCssVars(
  accentKey: AccentKey,
  mode: ThemeMode,
): Record<string, string> {
  const palette = ACCENT_PALETTES[accentKey] ?? ACCENT_PALETTES.cobalt;
  if (mode === 'dark') {
    return {
      '--accent': palette.darkHex,
      '--accent-hover': palette.darkHoverHex,
      '--accent-soft': palette.darkSoftRgba,
      '--accent-ink': '#08090B',
    };
  }

  return {
    '--accent': palette.lightHex,
    '--accent-hover': palette.lightHoverHex,
    '--accent-soft': palette.lightSoftHex,
    '--accent-ink': '#FFFFFF',
  };
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  query = '',
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.subtitle,
      project.client,
      project.category,
      project.year,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function countProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory,
): number {
  if (category === 'All') {
    return projects.length;
  }
  return projects.filter((project) => project.category === category).length;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(input: InquiryInput): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please provide an email address so I can reply.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (message.length < 15) {
    errors.message = 'Share a brief overview of your project (at least 15 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryValidationErrors): boolean {
  return Boolean(errors.name || errors.email || errors.message);
}

export function sanitizeProfile(
  incoming: Partial<ProfileData> | null | undefined,
  fallback: ProfileData,
): ProfileData {
  if (!incoming || typeof incoming !== 'object') {
    return fallback;
  }

  const validAccent: AccentKey =
    incoming.accent && incoming.accent in ACCENT_PALETTES
      ? incoming.accent
      : fallback.accent;

  const validThemeId: ThemeId =
    incoming.themeId && incoming.themeId in THEME_DEFINITIONS
      ? incoming.themeId
      : fallback.themeId;

  const validBackgroundStyle: BackgroundStyle =
    incoming.backgroundStyle && incoming.backgroundStyle in BACKGROUND_STYLES
      ? incoming.backgroundStyle
      : fallback.backgroundStyle;

  const stats =
    Array.isArray(incoming.stats) && incoming.stats.length === fallback.stats.length
      ? incoming.stats.map((stat, idx) => ({
          value:
            typeof stat?.value === 'string' && stat.value.trim()
              ? stat.value.trim()
              : fallback.stats[idx].value,
          label:
            typeof stat?.label === 'string' && stat.label.trim()
              ? stat.label.trim()
              : fallback.stats[idx].label,
        }))
      : fallback.stats;

  return {
    name:
      typeof incoming.name === 'string' && incoming.name.trim()
        ? incoming.name.trim()
        : fallback.name,
    role:
      typeof incoming.role === 'string' && incoming.role.trim()
        ? incoming.role.trim()
        : fallback.role,
    specialties:
      typeof incoming.specialties === 'string' && incoming.specialties.trim()
        ? incoming.specialties.trim()
        : fallback.specialties,
    headline:
      typeof incoming.headline === 'string' && incoming.headline.trim()
        ? incoming.headline.trim()
        : fallback.headline,
    lead:
      typeof incoming.lead === 'string' && incoming.lead.trim()
        ? incoming.lead.trim()
        : fallback.lead,
    location:
      typeof incoming.location === 'string' && incoming.location.trim()
        ? incoming.location.trim()
        : fallback.location,
    availability:
      typeof incoming.availability === 'string' && incoming.availability.trim()
        ? incoming.availability.trim()
        : fallback.availability,
    email:
      typeof incoming.email === 'string'
        ? incoming.email.trim() === ''
          ? ''
          : EMAIL_PATTERN.test(incoming.email.trim())
            ? incoming.email.trim()
            : fallback.email
        : fallback.email,
    githubUrl:
      typeof incoming.githubUrl === 'string' && incoming.githubUrl.trim()
        ? incoming.githubUrl.trim()
        : fallback.githubUrl,
    linkedinUrl:
      typeof incoming.linkedinUrl === 'string' && incoming.linkedinUrl.trim()
        ? incoming.linkedinUrl.trim()
        : fallback.linkedinUrl,
    twitterUrl:
      typeof incoming.twitterUrl === 'string'
        ? incoming.twitterUrl.trim()
        : fallback.twitterUrl,
    resumeUrl:
      typeof incoming.resumeUrl === 'string' && incoming.resumeUrl.trim()
        ? incoming.resumeUrl.trim()
        : fallback.resumeUrl,
    resumeLabel:
      typeof incoming.resumeLabel === 'string' && incoming.resumeLabel.trim()
        ? incoming.resumeLabel.trim()
        : fallback.resumeLabel,
    portraitUrl:
      typeof incoming.portraitUrl === 'string' && incoming.portraitUrl.trim()
        ? incoming.portraitUrl.trim()
        : fallback.portraitUrl,
    stats,
    accent: validAccent,
    themeId: validThemeId,
    backgroundStyle: validBackgroundStyle,
  };
}

export function exportTemplateConfig(
  profile: ProfileData,
  projects: ProjectItem[],
): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      template: 'architectural-fullstack-portfolio',
      profile,
      projects: projects.map((project) => ({
        id: project.id,
        title: project.title,
        category: project.category,
        year: project.year,
        client: project.client,
        outcome: project.outcome,
        stack: project.stack,
        liveUrl: project.liveUrl,
        repoUrl: project.repoUrl,
      })),
    },
    null,
    2,
  );
}

export function getAdjacentProjectId(
  projects: ProjectItem[],
  currentId: string,
  direction: 'prev' | 'next',
): string | null {
  if (projects.length === 0) {
    return null;
  }
  const index = projects.findIndex((item) => item.id === currentId);
  if (index === -1) {
    return projects[0].id;
  }
  const offset = direction === 'next' ? 1 : -1;
  const targetIndex = (index + offset + projects.length) % projects.length;
  return projects[targetIndex].id;
}
