import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { isAdmin } from "@/lib/auth";
import { isVercelEnv } from "@/lib/content";

const ALLOWED_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif"]);
const ALLOWED_FOLDERS = new Set(["project", "certificate", "profile"]);
const MAX_SIZE = 5 * 1024 * 1024; // 5MB (lokal)
const MAX_DATA_URL_SIZE = 1.5 * 1024 * 1024; // 1.5MB (fallback Vercel KV)

function detectImageMime(buf: Buffer): { mime: string; ext: string } | null {
  if (buf.length < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return { mime: "image/png", ext: ".png" };
  }
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { mime: "image/jpeg", ext: ".jpg" };
  }
  // GIF: GIF87a / GIF89a
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46) {
    return { mime: "image/gif", ext: ".gif" };
  }
  // WEBP: RIFF....WEBP
  if (
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    return { mime: "image/webp", ext: ".webp" };
  }
  return null;
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json(
      { error: "Sesi admin tidak valid atau sudah berakhir. Silakan login ulang." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const rawFolder = String(formData.get("folder") || "project");
    const folder = ALLOWED_FOLDERS.has(rawFolder) ? rawFolder : "project";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File tidak ditemukan." }, { status: 400 });
    }
    if (file.size === 0) {
      return NextResponse.json({ error: "File kosong." }, { status: 400 });
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 5MB." },
        { status: 413 }
      );
    }

    const rawExt = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXT.has(rawExt)) {
      return NextResponse.json(
        { error: "Format file harus PNG, JPG, JPEG, WEBP, atau GIF." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const detected = detectImageMime(buffer);
    if (!detected) {
      return NextResponse.json(
        { error: "Isi file bukan gambar yang valid." },
        { status: 400 }
      );
    }

    // Di Vercel, filesystem read-only -> gunakan data URL (maks 1.5MB)
    if (isVercelEnv()) {
      if (file.size > MAX_DATA_URL_SIZE) {
        return NextResponse.json(
          {
            error:
              "Di Vercel, ukuran gambar maksimal 1.5MB. Kompres gambar terlebih dahulu atau gunakan link gambar eksternal.",
          },
          { status: 413 }
        );
      }
      const dataUrl = `data:${detected.mime};base64,${buffer.toString("base64")}`;
      return NextResponse.json({ url: dataUrl, mode: "data-url" });
    }

    const baseName = path
      .basename(file.name, rawExt)
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 60);
    const fileName = `${Date.now()}-${baseName || "image"}${detected.ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads", folder);

    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, fileName), buffer);

    return NextResponse.json({ url: `/uploads/${folder}/${fileName}`, mode: "local" });
  } catch (err) {
    const code =
      err && typeof err === "object" ? (err as { code?: string }).code : undefined;
    if (code === "EROFS" || code === "EACCES") {
      return NextResponse.json(
        {
          error:
            "Server bersifat read-only. Kompres gambar di bawah 1.5MB atau gunakan link gambar eksternal.",
        },
        { status: 503 }
      );
    }
    return NextResponse.json({ error: "Gagal mengunggah file." }, { status: 500 });
  }
}
