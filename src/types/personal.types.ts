import { Language } from "./types";

export interface Skill {
  name: string;
  icon?: string; // Path or url
}

export interface SkillCategory {
  category: string;
  items: Skill[];
}

export interface ExternalProfile {
  platform: string;
  username: string;
  url: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  socials: {
    github: string;
    linkedin: string;
    blog?: string;
    email: string;
  };
  skills: SkillCategory[];
  profiles: ExternalProfile[];
  content: Record<Language, {
    aboutDescription: string;
    experiences: {
      role: string;
      company: string;
      period: string;
      description: string;
    }[];
    interestsDescription: string;
  }>;
}
