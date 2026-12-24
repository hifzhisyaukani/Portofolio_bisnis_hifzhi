import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "admin_session";

export type UserRole = "public" | "admin";

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "admin123";
}

function getSessionToken() {
  return crypto
    .createHmac("sha256", getAdminPassword())
    .update("portfolio-admin-session")
    .digest("hex");
}

export async function isAdmin() {
  const store = await cookies();
  const value = store.get(COOKIE)?.value;
  if (!value) return false;
  const expected = getSessionToken();
  if (value.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(value), Buffer.from(expected));
}

export async function getRole(): Promise<UserRole> {
  return (await isAdmin()) ? "admin" : "public";
}

export async function setAdminSession() {
  const store = await cookies();
  store.set(COOKIE, getSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(COOKIE);
}
