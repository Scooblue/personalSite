export interface Project {
  id: number;
  slug: string;
  type: string;
  title: string;
  desc: string;
  tech: string[];
  tags: string[];
  content: string;
  link?: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
}

export interface BlogPost {
  id: string;
  slug: string;
  type: string;
  title: string;
  excerpt: string;
  date: string;
  category: "Network Security" | "Vulnerability Assessment" | "Cloud Hardening" | "Automation" | "Threat Intel";
  content: string;
  tags: string[];
}

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  date: string;
  idCode?: string; // e.g., CompTIA ID or License #
  icon?: string;   // Optional URL to badge image
}

export type ContentItem = Project | BlogPost;