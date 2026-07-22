/**
 * Lapisan penyimpanan data (dev-mode file JSON).
 *
 * PENTING: Ini menyimpan data ke src/data/*.json di disk. Cocok untuk
 * development lokal, TIDAK cocok untuk hosting serverless (filesystem
 * ephemeral/read-only). Untuk production, ganti isi fungsi di bawah ini
 * dengan query ke database sungguhan (Prisma + Postgres, Supabase, dsb).
 * Karena semua pemanggil (API routes) hanya bergantung pada fungsi-fungsi
 * ini, mengganti implementasinya tidak memengaruhi kode lain.
 */
import { promises as fs } from "fs";
import path from "path";
import type { ContactMessage, NewContactMessage, NewProject, Project } from "@/types";

const DATA_DIR = path.join(process.cwd(), "src", "data");
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

async function readJson<T>(file: string): Promise<T> {
  const raw = await fs.readFile(file, "utf-8");
  return JSON.parse(raw) as T;
}

async function writeJson<T>(file: string, data: T): Promise<void> {
  await fs.writeFile(file, JSON.stringify(data, null, 2), "utf-8");
}

function genId(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

// ---------- Projects ----------

export async function getProjects(): Promise<Project[]> {
  const projects = await readJson<Project[]>(PROJECTS_FILE);
  return projects.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getProjectById(id: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((p) => p.id === id) ?? null;
}

export async function createProject(input: NewProject): Promise<Project> {
  const projects = await getProjects();
  const project: Project = {
    ...input,
    id: genId("p"),
    createdAt: new Date().toISOString(),
  };
  projects.push(project);
  await writeJson(PROJECTS_FILE, projects);
  return project;
}

export async function updateProject(
  id: string,
  input: Partial<NewProject>
): Promise<Project | null> {
  const projects = await getProjects();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  projects[idx] = { ...projects[idx], ...input };
  await writeJson(PROJECTS_FILE, projects);
  return projects[idx];
}

export async function deleteProject(id: string): Promise<boolean> {
  const projects = await getProjects();
  const next = projects.filter((p) => p.id !== id);
  if (next.length === projects.length) return false;
  await writeJson(PROJECTS_FILE, next);
  return true;
}

// ---------- Contact Messages ----------

export async function getMessages(): Promise<ContactMessage[]> {
  const messages = await readJson<ContactMessage[]>(MESSAGES_FILE);
  return messages.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function createMessage(input: NewContactMessage): Promise<ContactMessage> {
  const messages = await getMessages();
  const message: ContactMessage = {
    ...input,
    id: genId("m"),
    read: false,
    createdAt: new Date().toISOString(),
  };
  messages.push(message);
  await writeJson(MESSAGES_FILE, messages);
  return message;
}

export async function markMessageRead(id: string, read = true): Promise<ContactMessage | null> {
  const messages = await getMessages();
  const idx = messages.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  messages[idx].read = read;
  await writeJson(MESSAGES_FILE, messages);
  return messages[idx];
}

export async function deleteMessage(id: string): Promise<boolean> {
  const messages = await getMessages();
  const next = messages.filter((m) => m.id !== id);
  if (next.length === messages.length) return false;
  await writeJson(MESSAGES_FILE, next);
  return true;
}
