export interface PersonalInfo {
  name: string;
  summary: string;
  email: string;
  phone?: string;
  profilePhoto?: string;
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  date: string;
  description: string[];
  skills: string[];
  link?: string;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  image?: string;
}

export interface Skills {
  frontend: string[];
  backend: string[];
  databases: string[];
  versionControl: string[];
  tools: string[];
  other: string[];
}

export interface Education {
  degree: string;
  school: string;
  location: string;
  duration: string;
  score: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  experience: Experience[];
  projects: Project[];
  skills: Skills;
  education: Education[];
} 