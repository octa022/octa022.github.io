// Tipos del portafolio bilingüe
export type Locale = 'es' | 'en';

export interface SocialLink {
  label: string;
  ariaLabel: string;
  href: string;
  icon: string;
}

export interface KpiItem {
  value: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  stack: string[];
  href?: string;
  privateLabel?: string;
  previewType: 'analytics' | 'operations' | 'fintech' | 'commerce';
}

export interface ExperienceItem {
  date: string;
  role: string;
  company: string;
  bullets: string[];
  stack: string[];
  branch?: 'main' | 'parallel';
  branchLabel?: string;
  isPriorEngineering?: boolean;
}

export interface CoreSkill {
  name: string;
  icon: string;
  tone: 'blue' | 'violet' | 'emerald' | 'amber' | 'pink' | 'cyan';
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  tone: 'blue' | 'violet' | 'emerald' | 'amber' | 'pink' | 'cyan';
  items: string[];
  defaultOpen?: boolean;
}

export interface EducationItem {
  date: string;
  degree: string;
  institution: string;
  description: string;
  icon: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface PortfolioData {
  locale: Locale;
  features: {
    showProjects: boolean;
  };
  seo: {
    title: string;
    description: string;
    ogLocale: string;
    ogImageAlt: string;
    canonical: string;
    alternateHref: string;
    alternateLocale: Locale;
  };
  skipLink: string;
  nav: {
    ariaLabel: string;
    home: string;
    projects: string;
    experience: string;
    skills: string;
    education: string;
    contact: string;
    openMenu: string;
    toggleTheme: string;
    langSwitchHref: string;
    langSwitchLabel: string;
  };
  quickNav: {
    ariaLabel: string;
    items: Array<{ id: string; num: string; label: string; requiresProjects?: boolean }>;
  };
  hero: {
    badge: string;
    greeting: string;
    name: string;
    positioningPrefix: string;
    positioningWords: string[];
    pillars: string[];
    description: string;
    downloadCv: string;
    cvHref: string;
    contactCta: string;
    profileName: string;
    location: string;
    phone: string;
    whatsappHref: string;
    whatsappAriaLabel: string;
    photoAlt: string;
  };
  socials: SocialLink[];
  kpis: KpiItem[];
  projectsSection: {
    tagline: string;
    title: string;
    items: ProjectItem[];
  };
  experienceSection: {
    tagline: string;
    title: string;
    priorToggleShow: string;
    priorToggleHide: string;
    priorHeading: string;
    items: ExperienceItem[];
  };
  skillsSection: {
    tagline: string;
    title: string;
    coreLabel: string;
    coreStack: CoreSkill[];
    groups: SkillGroup[];
  };
  educationSection: {
    tagline: string;
    title: string;
    items: EducationItem[];
  };
  certificationsSection: {
    tagline: string;
    title: string;
    showMoreLabel: string;
    showLessLabel: string;
    initialCount: number;
    items: CertificationItem[];
  };
  contactSection: {
    tagline: string;
    title: string;
    subtitle: string;
    email: string;
    copyLabel: string;
    copiedLabel: string;
    downloadCvLabel: string;
    backToTopLabel: string;
  };
  footer: {
    copyright: string;
    builtWith: string;
  };
}
