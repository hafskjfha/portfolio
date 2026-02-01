import { Language } from "./types";

export interface ProjectContent {
  title: string;
  description: string;
  purpose: string;
  painPoints: string[]; // List of pain points
  solutionFeatures: string[]; // List of solutions
  technicalChallenges: string[]; // List of tech challenges
  outcome: string; // Project outcome
  learned: string[]; // List of learned items
}

export interface Project {
  id: string; // Folder name
  status: 'In Progress' | 'Completed';
  techStack: string[];
  role: string;
  startDate: string; // ISO date string
  endDate?: string; // ISO date string, optional for ongoing projects
  teamSize: number;
  websiteUrl?: string;
  repositoryUrl?: string;
  content: Record<Language, ProjectContent>;
}