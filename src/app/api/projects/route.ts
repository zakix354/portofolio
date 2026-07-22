import { NextResponse } from "next/server";
import { z } from "zod";
import { createProject, getProjects } from "@/lib/db";
import { getSession } from "@/lib/session";

const projectSchema = z.object({
  title: z.string().min(2).max(120),
  description: z.string().min(10).max(1000),
  imageUrl: z.string().url(),
  tags: z.array(z.string().min(1)).max(10),
  liveUrl: z.string().url().optional().or(z.literal("")),
  repoUrl: z.string().url().optional().or(z.literal("")),
  featured: z.boolean().default(false),
});

// Publik: dipakai oleh halaman utama untuk menampilkan daftar proyek.
export async function GET() {
  const projects = await getProjects();
  return NextResponse.json({ projects });
}

// Khusus admin: menambah proyek baru.
export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }

  const json = await request.json().catch(() => null);
  const parsed = projectSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Data proyek tidak valid.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const project = await createProject({
    ...parsed.data,
    liveUrl: parsed.data.liveUrl || undefined,
    repoUrl: parsed.data.repoUrl || undefined,
  });

  return NextResponse.json({ project }, { status: 201 });
}
