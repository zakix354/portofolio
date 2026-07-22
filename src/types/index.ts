export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  createdAt: string;
}

export type NewProject = Omit<Project, "id" | "createdAt">;

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export type NewContactMessage = Omit<ContactMessage, "id" | "read" | "createdAt">;

export interface AdminSession {
  email: string;
  role: "admin";
}

export type Theme = "day" | "night";
