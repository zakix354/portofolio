import { NextResponse } from "next/server";
import { z } from "zod";
import { deleteProject, getProjectById, updateProject } from "@/lib/db";
import { getSession } from "@/lib/session";

const updateSchema = z.object({
  title: z.string().min(2).max(120).optional(),
  description: z.string().min(10).max(1000).optional(),
  imageUrl: z.string().url().optional(),
  tags: z.array(z.string().min(1)).max(10).optional(),
  liveUrl: z.string().url().optional().or(z.literal("")),
  repoUrl: z.string().url().optional().or(z.literal("")),
  featured: z.boolean().optional(),
});

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const project = await getProjectById(params.id);
  if (!project) {
    return NextResponse.json({ error: "Proyek tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ project });
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }

  const json = await request.json().catch(() => null);
  const parsed = updateSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Data proyek tidak valid.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const project = await updateProject(params.id, {
    ...parsed.data,
    liveUrl: parsed.data.liveUrl || undefined,
    repoUrl: parsed.data.repoUrl || undefined,
  });

  if (!project) {
    return NextResponse.json({ error: "Proyek tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ project });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }

  const deleted = await deleteProject(params.id);
  if (!deleted) {
    return NextResponse.json({ error: "Proyek tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
