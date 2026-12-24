"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/projects", label: "Proyek" },
  { href: "/certificates", label: "Sertifikat" },
  { href: "/contact", label: "Kontak" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-[#08142c]/70 px-5 py-4 backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f2c46d] font-display text-lg font-800 text-[#13203a]">
              H
            </div>
            <div className="leading-tight">
              <p className="font-display text-sm font-700 tracking-wide text-white">Hifzhi Syaukani</p>
              <p className="text-[11px] text-[#a9b7d6]">Software & Game Dev</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`text-sm font-600 transition-colors hover:text-[#f2c46d] ${active ? "text-[#f2c46d]" : "text-[#d7e3ff]"}`}
                >
                  {l.label}
                </Link>
              );
            })}
            <Link href="/contact" className="btn-primary !px-5 !py-2.5 !text-sm">
              Hire Me
            </Link>
          </nav>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="mt-2 rounded-2xl border border-white/10 bg-[#0f2042]/95 p-4 backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-2">
              {links.map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-600 ${active ? "bg-white/5 text-[#f2c46d]" : "text-[#d7e3ff] hover:bg-white/5"}`}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2 justify-center !text-sm">
                Hire Me
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
