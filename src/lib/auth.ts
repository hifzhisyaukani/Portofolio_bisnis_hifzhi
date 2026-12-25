import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 hari

export type UserRole = "public" | "admin";

export function getAdminPassword(): string | null {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  if (configured) return configured;
  // Di production (Vercel), wajib pakai env ADMIN_PASSWORD (fail-closed)
  if (process.env.NODE_ENV === "production") return null;
  return "admin123";
}

function getSigningKey(): string | null {
  const password = getAdminPassword();
  if (!password) return null;
  const secret = process.env.SESSION_SECRET?.trim() || "";
  return crypto
    .createHash("sha256")
    .update(`${secret}:${password}:portfolio-admin-v2`)
    .digest("hex");
}

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value).digest();
}

export function verifyPassword(input: string): boolean {
  const expected = getAdminPassword();
  if (!expected || !input) return false;
  return crypto.timingSafeEqual(sha256(input), sha256(expected));
}

function signSession(expiresAt: number, key: string): string {
  const payload = String(expiresAt);
  const sig = crypto
    .createHmac("sha256", key)
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export async function isAdmin(): Promise<boolean> {
  const key = getSigningKey();
  if (!key) return false;

  const store = await cookies();
  const raw = store.get(COOKIE)?.value;
  if (!raw) return false;

  const dotIdx = raw.indexOf(".");
  if (dotIdx <= 0) return false;

  const payload = raw.slice(0, dotIdx);
  const sig = raw.slice(dotIdx + 1);
  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return false;

  const expectedSig = crypto
    .createHmac("sha256", key)
    .update(payload)
    .digest("hex");

  if (sig.length !== expectedSig.length) return false;
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig));
}

export async function getRole(): Promise<UserRole> {
  return (await isAdmin()) ? "admin" : "public";
}

export async function setAdminSession(): Promise<boolean> {
  const key = getSigningKey();
  if (!key) return false;

  const expiresAt = Date.now() + SESSION_TTL_MS;
  const store = await cookies();
  store.set(COOKIE, signSession(expiresAt, key), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
  return true;
}

export async function clearAdminSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE);
}

// Rate limiter sederhana in-memory (per IP)
type RateEntry = { count: number; resetAt: number };
const rateMap = new Map<string, RateEntry>();

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = rateMap.get(key);
  if (!entry || entry.resetAt <= now) {
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfterSec: 0 };
}

export function recordRateHit(key: string, windowMs: number): void {
  const now = Date.now();
  const entry = rateMap.get(key);
  if (!entry || entry.resetAt <= now) {
    rateMap.set(key, { count: 1, resetAt: now + windowMs });
  } else {
    entry.count += 1;
  }
}

export function clearRateLimit(key: string): void {
  rateMap.delete(key);
}
