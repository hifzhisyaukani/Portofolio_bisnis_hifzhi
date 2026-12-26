import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  getContent,
  isKvConfigured,
  isVercelEnv,
  saveContent,
  StorageConfigError,
} from "@/lib/content";
import { isAdmin } from "@/lib/auth";
import type { SiteContent } from "@/lib/types";

function isValidContent(body: unknown): body is SiteContent {
  if (!body || typeof body !== "object") return false;
  const c = body as Record<string, unknown>;
  return (
    Boolean(c.profile && typeof c.profile === "object") &&
    Array.isArray(c.skills) &&
    Array.isArray(c.softSkills) &&
    Array.isArray(c.mainSkills) &&
    Array.isArray(c.projects) &&
    Array.isArray(c.certificates) &&
    Array.isArray(c.services)
  );
}

export async function GET() {
  const content = await getContent();
  return NextResponse.json(content, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json(
      { error: "Sesi admin tidak valid atau sudah berakhir. Silakan login ulang." },
      { status: 401 }
    );
  }
  try {
    const body = await request.json();
    if (!isValidContent(body)) {
      return NextResponse.json(
        { error: "Format data konten tidak valid." },
        { status: 400 }
      );
    }
    await saveContent(body);
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/certificates");
    revalidatePath("/contact");
    revalidatePath("/services");
    revalidatePath("/projects");
    return NextResponse.json({
      ok: true,
      storage: isKvConfigured() ? "kv" : isVercelEnv() ? "readonly" : "local",
    });
  } catch (err) {
    if (err instanceof StorageConfigError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    return NextResponse.json(
      { error: "Gagal menyimpan perubahan konten." },
      { status: 500 }
    );
  }
}
