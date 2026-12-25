"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Password salah.");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#08142c] px-5 text-[#eaf0ff]">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#11264d]/70 p-8 backdrop-blur">
        <div className="flex items-center gap-2 text-xs font-700 tracking-[0.18em] text-[#f2c46d] uppercase">
          <Lock size={14} /> Admin Panel
        </div>
        <h1 className="heading mt-3 text-3xl font-800 text-white">Masuk</h1>
        <p className="mt-3 text-sm leading-7 text-[#a9b7d6]">
          Area khusus pemilik website untuk mengelola konten portofolio.
        </p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label className="field-label" htmlFor="password">Password</label>
            <input
              className="input"
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password admin"
              required
            />
          </div>
          {error && (
            <p className="rounded-xl border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 text-xs text-[#7f8fb3] transition hover:text-[#f2c46d]"
        >
          <ArrowLeft size={14} /> Kembali ke website
        </Link>
      </div>
    </div>
  );
}
