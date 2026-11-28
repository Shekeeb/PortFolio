export type IconName =
  | 'github'
  | 'linkedin'
  | 'mail'
  | 'phone'
  | 'pin'
  | 'download'
  | 'external'
  | 'arrow'
  | 'sun'
  | 'moon'
  | 'menu';

export interface Link {
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
}

export interface Profile {
  readonly name: string;
  readonly headline: string;
  readonly stacks: readonly string[];
  readonly location: string;
  readonly email: string;
  readonly phone: string;
  readonly photo: string;
  readonly resumeUrl: string;
  readonly githubUrl: string;
  readonly summary: string;
  readonly about: readonly string[];
  readonly domains: readonly string[];
  readonly links: readonly Link[];
}

export interface Role {
  readonly company: string;
  readonly title: string;
  readonly location: string;
  /** ISO month, e.g. '2024-12'. */
  readonly start: string;
  /** ISO month; omitted while the role is current. */
  readonly end?: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
}

export interface Project {
  readonly name: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly liveUrl?: string;
  readonly sourceUrl?: string;
}

export interface SkillGroup {
  readonly name: string;
  readonly skills: readonly string[];
}

export interface Education {
  readonly degree: string;
  readonly institution: string;
  readonly period: string;
  readonly grade: string;
}

export interface Award {
  readonly name: string;
  readonly issuer: string;
  readonly detail: string;
}

export interface Certification {
  readonly name: string;
  readonly issuer: string;
  readonly date: string;
}
