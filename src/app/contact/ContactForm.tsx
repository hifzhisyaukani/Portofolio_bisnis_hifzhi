"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm({
  initialService = "",
  whatsappUrl = "",
}: {
  initialService?: string;
  whatsappUrl?: string;
}) {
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
      setMsg("Pesan berhasil dikirim. Membuka WhatsApp untuk melanjutkan percakapan...");

      if (whatsappUrl) {
        const text = [
          "Halo, saya tertarik menggunakan jasa Hifzhi.",
          `Nama: ${String(data.name || "-")}`,
          `Email: ${String(data.email || "-")}`,
          `Layanan: ${String(data.service || "Belum ditentukan")}`,
          `Budget: ${String(data.budget || "Belum ditentukan")}`,
          `Deadline: ${String(data.deadline || "Belum ditentukan")}`,
          `Subjek: ${String(data.subject || "-")}`,
          `Pesan: ${String(data.message || "-")}`,
        ].join("\n");
        const separator = whatsappUrl.includes("?") ? "&" : "?";
        window.open(
          `${whatsappUrl}${separator}text=${encodeURIComponent(text)}`,
          "_blank",
          "noopener,noreferrer"
        );
      }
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="service">Jenis layanan</label>
          <select className="input" id="service" name="service" defaultValue={initialService}>
            <option value="">Tentukan nanti</option>
            <option value="Website Company Profile">Website Company Profile</option>
            <option value="Landing Page">Landing Page</option>
            <option value="Website Portfolio">Website Portfolio</option>
            <option value="Custom / Aplikasi">Custom / Aplikasi</option>
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="budget">Estimasi budget</label>
          <select className="input" id="budget" name="budget">
            <option value="">Belum ditentukan</option>
            <option value="< Rp 1 juta">&lt; Rp 1 juta</option>
            <option value="Rp 1-3 juta">Rp 1-3 juta</option>
            <option value="Rp 3-5 juta">Rp 3-5 juta</option>
            <option value="> Rp 5 juta">&gt; Rp 5 juta</option>
          </select>
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="deadline">Target selesai (opsional)</label>
        <input className="input" id="deadline" name="deadline" placeholder="Contoh: akhir Januari 2027" />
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
        {status === "loading" ? "Mengirim..." : "Kirim & Chat WhatsApp"} <Send size={16} />
      </button>
      {msg && (
        <p className={`text-sm ${status === "ok" ? "text-emerald-700" : "text-rose-600"}`}>{msg}</p>
      )}
    </form>
  );
}
