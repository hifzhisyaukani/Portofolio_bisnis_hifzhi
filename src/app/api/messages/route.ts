import { NextResponse } from "next/server";
import { getMessages, saveMessages } from "@/lib/content";
import { isAdmin } from "@/lib/auth";
import type { ContactMessage } from "@/lib/types";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const messages = await getMessages();
  return NextResponse.json(messages);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body || {};
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Data tidak lengkap" }, { status: 400 });
    }
    const messages = await getMessages();
    const item: ContactMessage = {
      id: `m_${Date.now()}`,
      name: String(name).slice(0, 120),
      email: String(email).slice(0, 160),
      subject: String(subject || "").slice(0, 160),
      message: String(message).slice(0, 4000),
      createdAt: new Date().toISOString(),
      read: false,
    };
    messages.unshift(item);
    await saveMessages(messages);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id, read } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "ID diperlukan" }, { status: 400 });
    }
    const messages = await getMessages();
    const updated = messages.map((m) =>
      m.id === id ? { ...m, read: Boolean(read) } : m
    );
    await saveMessages(updated);
    return NextResponse.json({ ok: true });
  } catch {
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
      return NextResponse.json({ error: "ID diperlukan" }, { status: 400 });
    }
    const messages = await getMessages();
    await saveMessages(messages.filter((m) => m.id !== id));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
