import { NextResponse } from "next/server";
import { getMessages, saveMessages, StorageConfigError } from "@/lib/content";
import {
  checkRateLimit,
  getClientIp,
  isAdmin,
  recordRateHit,
} from "@/lib/auth";
import type { ContactMessage } from "@/lib/types";

const CONTACT_WINDOW_MS = 10 * 60 * 1000; // 10 menit
const MAX_CONTACT_PER_WINDOW = 5;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const messages = await getMessages();
  return NextResponse.json(messages, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rateKey = `contact:${ip}`;
  const rate = checkRateLimit(rateKey, MAX_CONTACT_PER_WINDOW, CONTACT_WINDOW_MS);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak pesan dikirim. Coba lagi beberapa menit lagi." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const { name, email, subject, message, budget, deadline, service } = body || {};
    const cleanEmail = String(email || "").trim().slice(0, 160);
    if (!name || !cleanEmail || !message) {
      return NextResponse.json({ error: "Data tidak lengkap." }, { status: 400 });
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      return NextResponse.json({ error: "Format email tidak valid." }, { status: 400 });
    }

    const messages = await getMessages();
    const item: ContactMessage = {
      id: `m_${Date.now()}`,
      name: String(name).trim().slice(0, 120),
      email: cleanEmail,
      subject: String(subject || "").trim().slice(0, 160),
      message: String(message).trim().slice(0, 4000),
      createdAt: new Date().toISOString(),
      read: false,
      budget: String(budget || "").trim().slice(0, 160),
      deadline: String(deadline || "").trim().slice(0, 160),
      service: String(service || "").trim().slice(0, 160),
      status: "baru",
    };
    messages.unshift(item);
    await saveMessages(messages);
    recordRateHit(rateKey, CONTACT_WINDOW_MS);
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof StorageConfigError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id, read, status } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "ID diperlukan." }, { status: 400 });
    }
    const messages = await getMessages();
    const allowedStatuses = ["baru", "dikontak", "negosiasi", "deal", "selesai"];
    const updated = messages.map((m) =>
      m.id === id
        ? {
            ...m,
            read: typeof read === "boolean" ? read : m.read,
            status: allowedStatuses.includes(String(status || ""))
              ? status
              : m.status || "baru",
          }
        : m
    );
    await saveMessages(updated);
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof StorageConfigError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "ID diperlukan." }, { status: 400 });
    }
    const messages = await getMessages();
    await saveMessages(messages.filter((m) => m.id !== id));
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof StorageConfigError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
