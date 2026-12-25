import { NextResponse } from "next/server";
import { getRole } from "@/lib/auth";
import { isKvConfigured, isVercelEnv } from "@/lib/content";

export async function GET() {
  const role = await getRole();
  return NextResponse.json(
    {
      role,
      admin: role === "admin",
      storage: isKvConfigured() ? "kv" : isVercelEnv() ? "readonly" : "local",
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
