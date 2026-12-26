import { promises as fs } from "fs";
import path from "path";
import type { ContactMessage, SiteContent } from "./types";
import seed from "../../data/content.json";

const dataPath = path.join(process.cwd(), "data", "content.json");
const messagesPath = path.join(process.cwd(), "data", "messages.json");

const KV_CONTENT_KEY = "portfolio:content:v1";
const KV_MESSAGES_KEY = "portfolio:messages:v1";

export class StorageConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageConfigError";
  }
}

function getKvConfig(): { url: string; token: string } | null {
  let url =
    process.env.KV_REST_API_URL?.trim() ||
    process.env.UPSTASH_REDIS_REST_URL?.trim() ||
    process.env.PORTFOLIO_DB_KV_REST_API_URL?.trim();
  let token =
    process.env.KV_REST_API_TOKEN?.trim() ||
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ||
    process.env.PORTFOLIO_DB_KV_REST_API_TOKEN?.trim();

  // Otomatis deteksi prefix custom dari Vercel Storage (mis. <NAMA>_KV_REST_API_URL)
  if (!url || !token) {
    for (const [k, v] of Object.entries(process.env)) {
      if (!v) continue;
      if (!url && k.endsWith("_KV_REST_API_URL")) url = v.trim();
      if (!token && k.endsWith("_KV_REST_API_TOKEN")) token = v.trim();
    }
  }

  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

export function isKvConfigured(): boolean {
  return getKvConfig() !== null;
}

export function isVercelEnv(): boolean {
  return Boolean(process.env.VERCEL);
}

async function kvGet<T>(key: string): Promise<T | null> {
  const cfg = getKvConfig();
  if (!cfg) return null;
  const res = await fetch(`${cfg.url}/get/${encodeURIComponent(key)}`, {
    headers: { Authorization: `Bearer ${cfg.token}` },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { result: string | null };
  if (!data?.result) return null;
  return JSON.parse(data.result) as T;
}

async function kvSet(key: string, value: unknown): Promise<void> {
  const cfg = getKvConfig();
  if (!cfg) {
    throw new StorageConfigError("Database KV/Redis belum dikonfigurasi.");
  }
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["SET", key, JSON.stringify(value)]),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Gagal menyimpan ke database KV/Redis.");
  }
}

function isReadOnlyFsError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as { code?: string }).code;
  return code === "EROFS" || code === "EACCES" || code === "EPERM";
}

export async function getContent(): Promise<SiteContent> {
  let content: SiteContent | undefined;
  if (isKvConfigured()) {
    try {
      const fromKv = await kvGet<SiteContent>(KV_CONTENT_KEY);
      if (fromKv) content = fromKv;
    } catch {
      // fallback ke file lokal / seed
    }
  }
  if (!content) {
    try {
      const raw = await fs.readFile(dataPath, "utf-8");
      content = JSON.parse(raw) as SiteContent;
    } catch {
      content = seed as unknown as SiteContent;
    }
  }
  if (!Array.isArray(content.services)) {
    content = { ...content, services: (seed as unknown as SiteContent).services || [] };
  }
  return content;
}

export async function saveContent(content: SiteContent): Promise<void> {
  if (isKvConfigured()) {
    await kvSet(KV_CONTENT_KEY, content);
    return;
  }
  try {
    await fs.mkdir(path.dirname(dataPath), { recursive: true });
    await fs.writeFile(dataPath, JSON.stringify(content, null, 2), "utf-8");
  } catch (err) {
    if (isReadOnlyFsError(err) || isVercelEnv()) {
      throw new StorageConfigError(
        "Penyimpanan file Vercel bersifat read-only. Tambahkan Upstash Redis / Vercel KV (666 & KV_REST_API_TOKEN) di Environment Variables Vercel agar perubahan tersimpan permanen."
      );
    }
    throw err;
  }
}

export async function getMessages(): Promise<ContactMessage[]> {
  if (isKvConfigured()) {
    try {
      const fromKv = await kvGet<ContactMessage[]>(KV_MESSAGES_KEY);
      if (Array.isArray(fromKv)) return fromKv;
    } catch {
      // fallback ke file lokal
    }
  }
  try {
    const raw = await fs.readFile(messagesPath, "utf-8");
    return JSON.parse(raw) as ContactMessage[];
  } catch {
    return [];
  }
}

export async function saveMessages(messages: ContactMessage[]): Promise<void> {
  if (isKvConfigured()) {
    await kvSet(KV_MESSAGES_KEY, messages);
    return;
  }
  try {
    await fs.mkdir(path.dirname(messagesPath), { recursive: true });
    await fs.writeFile(messagesPath, JSON.stringify(messages, null, 2), "utf-8");
  } catch (err) {
    if (isReadOnlyFsError(err) || isVercelEnv()) {
      throw new StorageConfigError(
        "Penyimpanan file Vercel bersifat read-only. Tambahkan Upstash Redis / Vercel KV di Environment Variables Vercel untuk menyimpan pesan."
      );
    }
    throw err;
  }
}
