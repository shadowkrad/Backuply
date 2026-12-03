import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { COOKIE_SESSIONE, valoreSessione } from "@/lib/segreti";

export async function POST(req: NextRequest) {
  const password = process.env.BACKUPLY_ADMIN_PASSWORD || "";
  if (password.length < 8) {
    return NextResponse.json(
      { ok: false, error: "Password di accesso non impostata sul NAS (BACKUPLY_ADMIN_PASSWORD, almeno 8 caratteri)." },
      { status: 503 }
    );
  }
  const body = await req.json().catch(() => ({}));
  const inserita = typeof body?.password === "string" ? body.password : "";
  const a = Buffer.from(inserita);
  const b = Buffer.from(password);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    await new Promise((r) => setTimeout(r, 800)); // rallenta i tentativi a raffica
    return NextResponse.json({ ok: false, error: "Password errata" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_SESSIONE, await valoreSessione(password), {
    httpOnly: true,
    sameSite: "strict",
    secure: req.nextUrl.protocol === "https:",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
