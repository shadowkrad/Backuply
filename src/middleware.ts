import { NextRequest, NextResponse } from "next/server";
import { COOKIE_SESSIONE, valoreSessione } from "@/lib/segreti";

// Tutta l'app (pagine e API) richiede l'accesso con la password BACKUPLY_ADMIN_PASSWORD.
// Eccezioni: la pagina di accesso e /api/cron, che ha il suo controllo con la chiave dei backup.
const LIBERI = ["/login", "/api/login", "/api/cron"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (LIBERI.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return NextResponse.next();
  }

  const password = process.env.BACKUPLY_ADMIN_PASSWORD || "";
  const cookie = req.cookies.get(COOKIE_SESSIONE)?.value || "";
  const valido = password.length >= 8 && cookie.length > 0 && cookie === (await valoreSessione(password));
  if (valido) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ ok: false, error: "Accesso richiesto" }, { status: 401 });
  }
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|svg|ico|webmanifest)$).*)"],
};
