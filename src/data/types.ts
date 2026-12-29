export type Lang = 'id' | 'en';
export type L10n = Record<Lang, string>;

export interface SampleFlag {
  placeholder?: boolean;
}

export interface Profile {
  fullName: string;
  brandName: string;
  firstName: string;
  lastName: string;
  shortName: string;
  role: L10n;
  bio: L10n;
  aboutHeadingLine1: L10n;
  aboutHeadingLine2: L10n;
  aboutLead: L10n;
  aboutBody: L10n[];
  location: L10n;
  available: boolean;
  email: string;
  emailPlaceholder?: boolean;
  cvUrl: string | null;
  portraitSrc: string;
  portraitWidth: number;
  portraitHeight: number;
  heroSkillSummary: string[];
  socials: {
    github?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export type TechIconKey =
  | 'flutter'
  | 'dart'
  | 'firebase'
  | 'sqlite'
  | 'python'
  | 'pandas'
  | 'sql'
  | 'react'
  | 'typescript'
  | 'tailwind'
  | 'gsap'
  | 'git'
  | 'figma';

export interface SkillItem {
  name: string;
  iconKey?: TechIconKey;
}

export interface ToolkitItem {
  id: TechIconKey;
  name: string;
  category: L10n;
  usage: L10n;
}

export interface SkillGroup {
  id: 'mobile' | 'data' | 'web';
  title: L10n;
  description: L10n;
  featured?: boolean;
  items: SkillItem[];
}

export type ProjectCategory = 'mobile' | 'data' | 'web';

export interface Project extends SampleFlag {
  slug: string;
  title: L10n;
  summary: L10n;
  description: L10n;
  highlights: L10n[];
  category: ProjectCategory;
  tech: string[];
  image?: string;
  repoUrl?: string;
  demoUrl?: string;
  year: number;
}

export type CertificateCategory = 'ai' | 'cloud' | 'mobile' | 'data' | 'web';

export interface Certificate extends SampleFlag {
  id: string;
  title: L10n;
  issuer: L10n;
  year: number;
  category: CertificateCategory;
  image?: string;
  credentialUrl?: string;
}

export type ExperienceKind = 'organisasi' | 'magang' | 'asisten' | 'kepanitiaan';

export interface Experience extends SampleFlag {
  id: string;
  role: L10n;
  org: L10n;
  start: string;
  end?: string;
  description: L10n;
  kind: ExperienceKind;
}
