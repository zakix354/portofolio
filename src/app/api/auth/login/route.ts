import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminCredentials } from "@/lib/auth";
import { setSessionCookie } from "@/lib/session";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = schema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ error: "Email atau password tidak valid." }, { status: 400 });
  }

  const { email, password } = parsed.data;

  let valid = false;
  try {
    valid = await verifyAdminCredentials(email, password);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Konfigurasi server admin belum lengkap." },
      { status: 500 }
    );
  }

  if (!valid) {
    return NextResponse.json({ error: "Email atau password salah." }, { status: 401 });
  }

  await setSessionCookie({ email, role: "admin" });
  return NextResponse.json({ ok: true });
}
