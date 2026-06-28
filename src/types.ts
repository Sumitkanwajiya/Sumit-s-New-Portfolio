export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tech: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  yearRange?: string;
  MonthRange?: string;
  role: string;
  company: string;
  tech: string[];
  achievements: string[];
  icon: string;
}

export interface SkillItem {
  name: string;
  percentage: number;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: SkillItem[];
}
