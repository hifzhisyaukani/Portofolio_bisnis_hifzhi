import { NextResponse } from "next/server";
import {
  checkRateLimit,
  clearRateLimit,
  getAdminPassword,
  getClientIp,
  recordRateHit,
  setAdminSession,
  verifyPassword,
} from "@/lib/auth";

const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 menit
const MAX_ATTEMPTS = 5;

export async function POST(request: Request) {
  if (!getAdminPassword()) {
    return NextResponse.json(
      { error: "ADMIN_PASSWORD belum diatur di environment server." },
      { status: 503 }
    );
  }

  const ip = getClientIp(request);
  const rateKey = `login:${ip}`;
  const rate = checkRateLimit(rateKey, MAX_ATTEMPTS, LOGIN_WINDOW_MS);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Terlalu banyak percobaan gagal. Coba lagi dalam ${Math.ceil(
          rate.retryAfterSec / 60
        )} menit.`,
      },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const password = String(body.password || "");
  if (!verifyPassword(password)) {
    recordRateHit(rateKey, LOGIN_WINDOW_MS);
    return NextResponse.json({ error: "Password salah." }, { status: 401 });
  }

  clearRateLimit(rateKey);
  const ok = await setAdminSession();
  if (!ok) {
    return NextResponse.json(
      { error: "Gagal membuat sesi admin." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, role: "admin" });
}
