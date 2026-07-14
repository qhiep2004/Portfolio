export interface BilingualText {
  en: string;
  vi: string;
}

export interface BilingualArray {
  en: string[];
  vi: string[];
}

export interface Skill {
  name: string;
  category: "Language" | "Frontend" | "Backend" | "Database" | "Tools";
}

export interface Project {
  id: string;
  title: BilingualText;
  role: BilingualText;
  date: string;
  teamSize: number;
  description: BilingualText;
  responsibilities: BilingualArray;
  techStack: string[];
  githubUrl?: string;
  liveUrl: string | null;
  image?: string;
}

export interface Experience {
  id: string;
  role: BilingualText;
  company: string;
  date: string;
  description: BilingualArray;
}

export interface Education {
  id: string;
  university: BilingualText;
  major: BilingualText;
  year: string;
  gpa?: string;
  graduationProject?: BilingualText;
  coursework: string[];
}

export interface PersonalInfo {
  dob: string;
  hometown: BilingualText;
  currentLocation: BilingualText;
  gender: BilingualText;
  phone: string;
  email: string;
}

export interface PortfolioData {
  name: string;
  title: BilingualText;
  bio: BilingualText;
  avatar: string;
  resumeUrl: string;
  personal: PersonalInfo;
  contact: {
    email: string;
    github: string;
    linkedin?: string;
    facebook?: string;
    phone: string;
  };
  education: Education;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
}
