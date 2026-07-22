import { NextResponse } from "next/server";
import { getMessages } from "@/lib/db";
import { getSession } from "@/lib/session";

// Khusus admin: daftar pesan masuk untuk inbox.
export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }

  const messages = await getMessages();
  return NextResponse.json({ messages });
}
