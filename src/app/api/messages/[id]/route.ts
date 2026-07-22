import { NextResponse } from "next/server";
import { z } from "zod";
import { deleteMessage, markMessageRead } from "@/lib/db";
import { getSession } from "@/lib/session";

const patchSchema = z.object({ read: z.boolean() });

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }

  const json = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });
  }

  const message = await markMessageRead(params.id, parsed.data.read);
  if (!message) {
    return NextResponse.json({ error: "Pesan tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ message });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }

  const deleted = await deleteMessage(params.id);
  if (!deleted) {
    return NextResponse.json({ error: "Pesan tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
