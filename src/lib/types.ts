export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  category: string;
  image: string;
  date?: string;
};

export type Skill = {
  name: string;
  level: number;
  color: string;
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  status: string;
  headline: string;
  bio: string;
  email: string;
  whatsapp: string;
  github: string;
  linkedin: string;
  instagram: string;
  heroImage: string;
  aboutImage: string;
  cvUrl: string;
};

export type SiteContent = {
  profile: Profile;
  skills: Skill[];
  softSkills: string[];
  mainSkills: string[];
  projects: Project[];
  certificates: Certificate[];
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
};
