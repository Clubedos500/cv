export enum UserRole {
  CANDIDATE = 'candidate',
  EMPLOYER = 'employer',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  birthdate: string; // YYYY-MM-DD
  is_minor: boolean;
  consent_status?: 'pending' | 'approved' | 'rejected';
}

export interface Experience {
  id: string;
  title: string;
  company?: string;
  type: 'work' | 'volunteering' | 'project' | 'education';
  startDate: string;
  endDate?: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate?: string;
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  summary: string;
  skills: string[];
  languages: string[];
  education: Education[];
  experience: Experience[];
  coverLetter?: string;
  template: 'clean' | 'modern' | 'professional';
}

export interface Job {
  id: string;
  title: string;
  company: string;
  city: string;
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Apprentice';
  salary_min: number;
  salary_max: number;
  min_age: number;
  description: string;
  tags: string[];
  posted_at: string;
}

export interface GeneratedContent {
  summary: string;
  skills: string[];
  cover_letter: string;
  enhanced_experiences: {
    id: string;
    description: string;
  }[];
}