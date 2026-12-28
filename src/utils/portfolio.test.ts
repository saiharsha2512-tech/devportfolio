import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKGROUND_STYLE_ORDER,
  countProjectsByCategory,
  exportTemplateConfig,
  filterProjects,
  getAccentCssVars,
  getAdjacentProjectId,
  getNextBackgroundStyle,
  getThemeCssVars,
  hasValidationErrors,
  hexToRgba,
  sanitizeProfile,
  THEME_ORDER,
  validateInquiry,
} from './portfolio';
import { DEFAULT_PROFILE, PROJECTS } from '../data/seed';
import type { ProfileData } from '../types/portfolio';

test('filterProjects returns all items for All category with empty query', () => {
  const result = filterProjects(PROJECTS, 'All', '');
  assert.equal(result.length, PROJECTS.length);
});

test('filterProjects filters strictly by category', () => {
  const mobile = filterProjects(PROJECTS, 'Mobile', '');
  assert.equal(mobile.length, 1);
  assert.ok(mobile.every((project) => project.category === 'Mobile'));
});

test('filterProjects filters by search query across stack and title', () => {
  const flutterResults = filterProjects(PROJECTS, 'All', 'sherpa-onnx');
  assert.equal(flutterResults.length, 1);
  assert.equal(flutterResults[0].id, 'itantra');

  const mongoResults = filterProjects(PROJECTS, 'All', 'mongodb');
  assert.equal(mongoResults.length, 1);
  assert.equal(mongoResults[0].id, 'mediverse');
});

test('countProjectsByCategory returns matching totals', () => {
  assert.equal(countProjectsByCategory(PROJECTS, 'All'), PROJECTS.length);
  assert.equal(countProjectsByCategory(PROJECTS, 'Full-Stack'), 1);
  assert.equal(countProjectsByCategory(PROJECTS, 'Mobile'), 1);
});

test('validateInquiry catches missing or invalid fields', () => {
  const errors = validateInquiry({
    name: 'A',
    email: 'invalid-email',
    scope: 'Full-Stack Build',
    budget: '$10k - $25k',
    message: 'Too short',
  });
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.message);
});

test('validateInquiry passes for valid submission', () => {
  const errors = validateInquiry({
    name: 'Maya Patel',
    email: 'maya@example.com',
    scope: 'Full-Stack Build',
    budget: '$25k - $50k',
    message: 'We need a modern customer dashboard and PostgreSQL API launched by Q2.',
  });
  assert.equal(hasValidationErrors(errors), false);
});

test('sanitizeProfile preserves valid fields and falls back on invalid inputs', () => {
  const sanitized = sanitizeProfile(
    {
      name: '  Alex Morgan  ',
      email: 'not-an-email',
      accent: 'emerald',
    },
    DEFAULT_PROFILE,
  );
  assert.equal(sanitized.name, 'Alex Morgan');
  assert.equal(sanitized.email, DEFAULT_PROFILE.email);
  assert.equal(sanitized.accent, 'emerald');
  assert.equal(sanitized.resumeUrl, DEFAULT_PROFILE.resumeUrl);
  assert.equal(sanitized.stats.length, DEFAULT_PROFILE.stats.length);

  const withValidEmail = sanitizeProfile(
    { email: 'harsha@example.com' },
    DEFAULT_PROFILE,
  );
  assert.equal(withValidEmail.email, 'harsha@example.com');
});

test('getAccentCssVars returns distinct light and dark token sets', () => {
  const light = getAccentCssVars('cobalt', 'light');
  const dark = getAccentCssVars('cobalt', 'dark');
  assert.notEqual(light['--accent'], dark['--accent']);
  assert.equal(light['--accent-ink'], '#FFFFFF');
  assert.equal(dark['--accent-ink'], '#08090B');
});

test('getAdjacentProjectId wraps cleanly in both directions', () => {
  const firstId = PROJECTS[0].id;
  const lastId = PROJECTS[PROJECTS.length - 1].id;
  assert.equal(getAdjacentProjectId(PROJECTS, firstId, 'prev'), lastId);
  assert.equal(getAdjacentProjectId(PROJECTS, lastId, 'next'), firstId);
});

test('exportTemplateConfig emits valid JSON with profile and project summaries', () => {
  const raw = exportTemplateConfig(DEFAULT_PROFILE, PROJECTS);
  const parsed = JSON.parse(raw);
  assert.equal(parsed.profile.name, DEFAULT_PROFILE.name);
  assert.equal(parsed.projects.length, PROJECTS.length);
  assert.equal(parsed.template, 'architectural-fullstack-portfolio');
});

test('getThemeCssVars produces distinct canvas, band, and marquee tokens for every theme', () => {
  const lightCanvases = new Set(
    THEME_ORDER.map((id) => getThemeCssVars(id, 'light')['--bg-canvas']),
  );
  const darkCanvases = new Set(
    THEME_ORDER.map((id) => getThemeCssVars(id, 'dark')['--bg-canvas']),
  );
  const marquees = new Set(
    THEME_ORDER.map((id) => getThemeCssVars(id, 'light')['--bg-marquee']),
  );
  assert.equal(lightCanvases.size, THEME_ORDER.length);
  assert.equal(darkCanvases.size, THEME_ORDER.length);
  assert.equal(marquees.size, THEME_ORDER.length);
});

test('sanitizeProfile validates themeId and falls back on unknown values', () => {
  const valid = sanitizeProfile({ themeId: 'atelier' }, DEFAULT_PROFILE);
  assert.equal(valid.themeId, 'atelier');
  const invalid = sanitizeProfile(
    { themeId: 'neon-party' as ProfileData['themeId'] },
    DEFAULT_PROFILE,
  );
  assert.equal(invalid.themeId, DEFAULT_PROFILE.themeId);
});

test('hexToRgba converts 6-digit hex codes and falls back safely', () => {
  assert.equal(hexToRgba('#1D4ED8', 0.25), 'rgba(29, 78, 216, 0.25)');
  assert.equal(hexToRgba('bad', 0.5), 'rgba(29, 78, 216, 0.5)');
});

test('getNextBackgroundStyle cycles cleanly across all styles', () => {
  assert.equal(getNextBackgroundStyle('aurora'), 'constellation');
  assert.equal(
    getNextBackgroundStyle(BACKGROUND_STYLE_ORDER[BACKGROUND_STYLE_ORDER.length - 1]),
    BACKGROUND_STYLE_ORDER[0],
  );
});

test('sanitizeProfile validates backgroundStyle', () => {
  assert.equal(
    sanitizeProfile({ backgroundStyle: 'constellation' }, DEFAULT_PROFILE).backgroundStyle,
    'constellation',
  );
  assert.equal(
    sanitizeProfile(
      { backgroundStyle: 'unknown' as ProfileData['backgroundStyle'] },
      DEFAULT_PROFILE,
    ).backgroundStyle,
    DEFAULT_PROFILE.backgroundStyle,
  );
});
