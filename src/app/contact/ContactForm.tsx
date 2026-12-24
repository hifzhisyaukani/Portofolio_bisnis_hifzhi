"use client";
import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMsg("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Gagal mengirim pesan");
      form.reset();
      setStatus("ok");
      setMsg("Pesan berhasil dikirim. Terima kasih, saya akan segera membalas!");
    } catch (err) {
      setStatus("error");
      setMsg(err instanceof Error ? err.message : "Terjadi kesalahan.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="name">Nama</label>
          <input className="input" id="name" name="name" required placeholder="Nama kamu" />
        </div>
        <div>
          <label className="field-label" htmlFor="email">Email</label>
          <input className="input" id="email" name="email" type="email" required placeholder="email@contoh.com" />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="subject">Subjek</label>
        <input className="input" id="subject" name="subject" required placeholder="Mis. Butuh website landing page" />
      </div>
      <div>
        <label className="field-label" htmlFor="message">Pesan</label>
        <textarea className="input min-h-[160px] resize-y" id="message" name="message" required placeholder="Ceritakan kebutuhan proyekmu..." />
      </div>
      <button type="submit" disabled={status === "loading"} className="btn-primary disabled:opacity-60">
        {status === "loading" ? "Mengirim..." : "Kirim Pesan"} <Send size={16} />
      </button>
      {msg && (
        <p className={`text-sm ${status === "ok" ? "text-emerald-300" : "text-rose-300"}`}>{msg}</p>
      )}
    </form>
  );
}
