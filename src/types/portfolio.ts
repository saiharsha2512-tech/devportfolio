export type ProjectCategory = 'All' | 'Full-Stack' | 'Mobile';

export type ThemeId = 'cobalt' | 'sage' | 'atelier' | 'indigo';

export type BackgroundStyle = 'aurora' | 'constellation' | 'contours' | 'minimal';

export type AccentKey = 'cobalt' | 'emerald' | 'cinnabar' | 'amber';

export type ThemeMode = 'light' | 'dark';

export interface StatMetric {
  value: string;
  label: string;
}

export interface ProfileData {
  name: string;
  role: string;
  specialties: string;
  headline: string;
  lead: string;
  location: string;
  availability: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  resumeUrl: string;
  resumeLabel: string;
  portraitUrl: string;
  stats: StatMetric[];
  accent: AccentKey;
  themeId: ThemeId;
  backgroundStyle: BackgroundStyle;
}

export interface ArchitectureSpec {
  layer: string;
  choice: string;
  detail: string;
}

export type ProjectVisualVariant = 'terminal-grid' | 'mediverse' | 'itantra';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  role: string;
  timeline: string;
  outcome: string;
  stack: string[];
  imageUrl?: string;
  visualVariant?: ProjectVisualVariant;
  featured?: boolean;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  specs: ArchitectureSpec[];
  codeSnippet: {
    filename: string;
    language: string;
    code: string;
  };
  liveUrl: string;
  repoUrl: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  technologies: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  location: string;
  summary: string;
  outcomes: string[];
}

export interface HighlightItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  meta: string;
}

export interface PersonalStatementData {
  paragraphs: string[];
  focusAreas: string[];
  resumeUpdated: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  code?: {
    filename: string;
    snippet: string;
  };
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  sections: ArticleSection[];
}

export interface InquiryInput {
  name: string;
  email: string;
  scope: string;
  budget: string;
  message: string;
}

export interface SavedInquiry extends InquiryInput {
  id: string;
  submittedAt: string;
}

export interface InquiryValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}
