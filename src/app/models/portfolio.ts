export interface Profile {
  name: string;
  shortName: string;
  brand: { initials: string; surname: string };
  role: string;
  location: string;
  headline: string;
  summary: string;
  focus: string[];
  portrait: string;
  about: string;
}
export interface Skill {
  name: string;
  note?: string;
  icon: string;
  lightIcon?: boolean;
}
export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: Skill[];
}
export interface PersonalProject {
  id: string;
  name: string;
  description: string;
  status: 'Em desenvolvimento' | 'Planejado';
  tags: string[];
  image: string;
  imageAlt: string;
}
export interface Experience {
  title: string;
  organization: string;
  highlights: string[];
  period: string;
  description: string;
}
export interface Education {
  title: string;
  institution: string;
  status: string;
}
export interface Portfolio {
  profile: Profile;
  skills: SkillCategory[];
  projects: PersonalProject[];
  experience: Experience[];
  professionalAreas: { title: string; description: string }[];
  education: Education[];
  contact: { message: string; email: string; linkedin: string; github: string; whatsapp: { number: string; message: string }; resume?: string };
}
