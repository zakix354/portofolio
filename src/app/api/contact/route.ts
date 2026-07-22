import { NextResponse } from "next/server";
import { z } from "zod";
import { createMessage } from "@/lib/db";

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(150),
  message: z.string().min(10).max(2000),
});

// Publik: dipakai oleh form kontak di halaman utama.
export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = schema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Mohon lengkapi form dengan benar.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const message = await createMessage(parsed.data);
  return NextResponse.json({ ok: true, message }, { status: 201 });
}
