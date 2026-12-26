"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Mail, ExternalLink, Send, Lock, Code2, Sun, Moon } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import type { Profile, Project, Skill, Certificate } from "@/lib/types";

function img(src: string) {
  if (!src) return "";
  if (src.startsWith("data:") || src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }
  return encodeURI(src);
}

type Props = {
  profile: Profile;
  projects: Project[];
  certificates: Certificate[];
  skills: Skill[];
  softSkills: string[];
};

type CanvasSpot = {
  left: string;
  top: string;
  size: number;
  darkLabel?: boolean;
};

// Koordinat organik mengikuti komposisi bychudy.com (mengelilingi & melapisi potret tengah)
const CANVAS_SPOTS: CanvasSpot[] = [
  // Cluster kiri atas / wajah kiri
  { left: "22%", top: "22%", size: 60, darkLabel: true },
  { left: "30%", top: "23%", size: 64 },
  { left: "37%", top: "28%", size: 68 },
  { left: "19%", top: "33%", size: 60, darkLabel: true },
  { left: "27%", top: "36%", size: 62 },
  { left: "24%", top: "43%", size: 64 },
  // Cluster tengah atas (sekitar topi / kepala)
  { left: "57%", top: "20%", size: 60 },
  { left: "64%", top: "17%", size: 62, darkLabel: true },
  { left: "60%", top: "33%", size: 60 },
  { left: "46%", top: "36%", size: 68 },
  { left: "38%", top: "42%", size: 62 },
  { left: "53%", top: "42%", size: 66 },
  // Cluster tengah bawah
  { left: "42%", top: "51%", size: 64 },
  { left: "39%", top: "53%", size: 60 },
  { left: "29%", top: "54%", size: 62 },
  { left: "17%", top: "56%", size: 62, darkLabel: true },
  { left: "23%", top: "61%", size: 60 },
  { left: "37%", top: "62%", size: 62 },
  { left: "52%", top: "66%", size: 60 },
  { left: "45%", top: "72%", size: 62 },
  { left: "56%", top: "72%", size: 60 },
  // Cluster kanan (di area putih kanan potret)
  { left: "62%", top: "67%", size: 66 },
  { left: "76%", top: "36%", size: 64, darkLabel: true },
  { left: "81%", top: "39%", size: 64, darkLabel: true },
  { left: "70%", top: "52%", size: 62, darkLabel: true },
  { left: "79%", top: "57%", size: 60, darkLabel: true },
  { left: "89%", top: "47%", size: 62, darkLabel: true },
];

type DeskEntry =
  | { kind: "project"; key: string; title: string; image: string; item: Project; spot: CanvasSpot; z: number }
  | { kind: "cert"; key: string; title: string; image: string; item: Certificate; spot: CanvasSpot; z: number };

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

function WindowChrome({
  title,
  onClose,
  wide,
  isNight,
  children,
}: {
  title: string;
  onClose: () => void;
  wide?: boolean;
  isNight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 16 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`os-window relative z-[70] mx-3 flex max-h-[82vh] flex-col overflow-hidden rounded-2xl ${
        wide ? "w-full max-w-4xl" : "w-full max-w-xl"
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="window-titlebar relative flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela"
            className="h-3 w-3 cursor-pointer rounded-full bg-[#ff5f57] hover:brightness-90"
          />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <p
          className={`pointer-events-none absolute left-1/2 max-w-[60%] -translate-x-1/2 truncate text-[12px] font-bold ${
            isNight ? "text-[#e5e7eb]" : "text-[#4a4a4a]"
          }`}
        >
          {title}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className={`cursor-pointer rounded-md p-1 ${
            isNight
              ? "text-[#b8bcc8] hover:bg-white/10"
              : "text-[#666] hover:bg-black/5"
          }`}
        >
          <X size={16} />
        </button>
      </div>
      <div className="overflow-auto p-5 sm:p-6">{children}</div>
    </motion.div>
  );
}

export function DesktopHome({
  profile,
  projects,
  certificates,
  skills,
  softSkills,
}: Props) {
  const isDesktop = useIsDesktop();
  const [openWindow, setOpenWindow] = useState<
    "about" | "projects" | "certificates" | "contact" | null
  >(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [certFilter, setCertFilter] = useState("Semua");
  const [layoutVersion, setLayoutVersion] = useState(0);
  const [theme, setTheme] = useState<"light" | "night">("light");
  const draggedRef = useRef(false);
  const isNight = theme === "night";

  // contact form state
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("portfolio-theme");
      if (saved === "night" || saved === "light") setTheme(saved);
      const p = new URLSearchParams(window.location.search);
      if (p.get("about") === "1") setOpenWindow("about");
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "night" : "light";
      if (typeof window !== "undefined") {
        window.localStorage.setItem("portfolio-theme", next);
      }
      return next;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedCert) {
          setSelectedCert(null);
        } else if (selectedProject) {
          setSelectedProject(null);
        } else if (openWindow) {
          setOpenWindow(null);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openWindow, selectedProject, selectedCert]);

  // Gabungkan semua proyek + sertifikat ke kanvas ikon seperti bychudy.com
  const entries = useMemo<DeskEntry[]>(() => {
    const combined: Array<
      | { kind: "project"; key: string; title: string; image: string; item: Project }
      | { kind: "cert"; key: string; title: string; image: string; item: Certificate }
    > = [
      ...projects.map((p) => ({
        kind: "project" as const,
        key: `p-${p.id}`,
        title: p.title,
        image: p.image,
        item: p,
      })),
      ...certificates.slice(0, Math.max(0, CANVAS_SPOTS.length - projects.length)).map((c) => ({
        kind: "cert" as const,
        key: `c-${c.id}`,
        title: c.title,
        image: c.image,
        item: c,
      })),
    ];

    return combined.map((entry, i) => ({
      ...entry,
      spot: CANVAS_SPOTS[i % CANVAS_SPOTS.length],
      z: 10 + i,
    }));
  }, [projects, certificates]);

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(certificates.map((c) => c.category)))],
    [certificates]
  );
  const filteredCerts =
    certFilter === "Semua"
      ? certificates
      : certificates.filter((c) => c.category === certFilter);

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
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Gagal mengirim pesan.");
      form.reset();
      setStatus("ok");
      setMsg("Pesan terkirim. Terima kasih!");
    } catch (err) {
      setStatus("error");
      setMsg(err instanceof Error ? err.message : "Terjadi kesalahan.");
    }
  }

  const closeAll = () => {
    setOpenWindow(null);
    setSelectedProject(null);
    setSelectedCert(null);
  };

  return (
    <main
      className={`desktop-canvas relative min-h-screen w-full overflow-x-hidden md:h-screen md:overflow-hidden ${
        isNight ? "theme-night" : ""
      }`}
    >
      {/* Potret besar hitam-putih / sketsa memudar ke background (gaya bychudy.com) */}
      <div className="desktop-portrait-bg pointer-events-none fixed inset-0 flex items-end justify-center overflow-hidden bg-[#f5f5f5] transition-colors duration-300">
        <div className="desktop-portrait-wrap relative h-[96vh] w-[96vw] max-w-[920px] sm:h-[100vh]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img((() => { const h = profile.heroImage || ""; if (!h || h.includes("foto Hifzhi") || h.includes("foto hifzhi.") || h.includes("foto%20Hifzhi") || h.includes("foto%20hifzhi.")) return "/assets/images/foto-hifzhi.jpg"; return h; })())}
            alt={profile.name}
            className="desktop-bg absolute inset-0 h-full w-full object-cover object-top"
          />
          <div className="desktop-sketch-grain pointer-events-none absolute inset-0" />
        </div>
      </div>

      {/* Toggle Light / Night Mode di pojok kanan atas */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isNight ? "Ganti ke Light Mode" : "Ganti ke Night Mode"}
        title={isNight ? "Light Mode" : "Night Mode"}
        className={`fixed top-4 right-4 z-[95] inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isNight
            ? "border-white/15 bg-white/10 text-[#f5c946] hover:bg-white/15 focus-visible:outline-white"
            : "border-black/10 bg-white/70 text-[#1a1a1a] hover:bg-white focus-visible:outline-[#1a1a1a]"
        }`}
      >
        {isNight ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Desktop: konstelasi ikon kotak yang bisa di-drag & diklik */}
      <div
        key={layoutVersion}
        className="relative z-10 hidden h-full w-full md:block"
      >
        {entries.map((entry, i) => (
          <motion.button
            key={entry.key}
            type="button"
            drag={isDesktop}
            dragMomentum={false}
            onDragStart={() => {
              draggedRef.current = true;
            }}
            onDragEnd={() => {
              setTimeout(() => {
                draggedRef.current = false;
              }, 80);
            }}
            whileDrag={{ scale: 1.08, zIndex: 60, cursor: "grabbing" }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.35,
              delay: Math.min(i * 0.025, 0.45),
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={() => {
              if (draggedRef.current) return;
              if (entry.kind === "project") {
                setSelectedProject(entry.item);
              } else {
                setSelectedCert(entry.item);
              }
            }}
            className="desk-item group absolute flex -translate-x-1/2 -translate-y-1/2 cursor-grab flex-col items-center gap-1.5 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a1a1a]"
            style={{
              left: entry.spot.left,
              top: entry.spot.top,
              zIndex: entry.z,
              width: entry.spot.size + 42,
            }}
            aria-label={`Buka ${entry.kind === "project" ? "proyek" : "sertifikat"} ${entry.title}`}
          >
            <div
              className="desk-item-thumb relative overflow-hidden rounded-[6px] bg-white"
              style={{ width: entry.spot.size, height: entry.spot.size }}
            >
              <Image unoptimized
                src={img(entry.image)}
                alt={entry.title}
                fill
                draggable={false}
                className="object-cover object-[50%_20%]"
                sizes="96px"
              />
            </div>
            <span
              className={`max-w-[110px] line-clamp-2 text-[10px] font-bold leading-[1.15] tracking-[0.02em] uppercase ${
                entry.spot.darkLabel ? "desk-item-label-dark" : "desk-item-label-light"
              }`}
            >
              {entry.title}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Mobile: grid ikon kotak rapi di atas potret */}
      <div className="relative z-10 px-4 pb-28 pt-10 md:hidden">
        <div className="grid grid-cols-3 gap-x-3 gap-y-5">
          {entries.map((entry) => (
            <button
              key={entry.key}
              type="button"
              onClick={() => {
                if (entry.kind === "project") {
                  setSelectedProject(entry.item);
                } else {
                  setSelectedCert(entry.item);
                }
              }}
              className="desk-item flex flex-col items-center gap-1.5 text-center"
            >
              <div className="desk-item-thumb relative aspect-square w-full max-w-[82px] overflow-hidden rounded-[8px] bg-white">
                <Image unoptimized
                  src={img(entry.image)}
                  alt={entry.title}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <span className="desk-item-label-light line-clamp-2 max-w-[96px] text-[9.5px] font-bold leading-[1.15] tracking-[0.02em] uppercase">
                {entry.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Tombol kecil tersembunyi untuk login Admin */}
      <Link
        href="/admin/login"
        aria-label="Admin"
        title="Admin"
        className={`fixed bottom-3 right-3 z-[90] inline-flex h-6 w-6 items-center justify-center rounded-md transition ${
          isNight
            ? "text-white/20 hover:text-white/80"
            : "text-[#1a1a1a]/15 hover:text-[#1a1a1a]/75"
        }`}
      >
        <Lock size={11} />
      </Link>

      {/* ABOUT window */}
      <AnimatePresence>
        {openWindow === "about" && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/20 p-4 backdrop-blur-[2px]"
            onClick={closeAll}
          >
            <WindowChrome title={`Tentang ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â ${profile.name}`} onClose={closeAll} wide isNight={isNight}>
              <div className="grid gap-6 sm:grid-cols-[170px_1fr]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#eee]">
                  <Image unoptimized
                    src={img((() => { const pick = (v: string, fallback: string) => { if (!v) return fallback; if (v.includes("foto Hifzhi") || v.includes("foto hifzhi.") || v.includes("foto formal.") || v.includes("foto%20Hifzhi") || v.includes("foto%20hifzhi.") || v.includes("foto%20formal.")) return fallback; return v; }; const about = pick(profile.aboutImage || "", "/assets/images/foto-formal.jpg"); return about || pick(profile.heroImage || "", "/assets/images/foto-hifzhi.jpg"); })())}
                    alt={profile.name}
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
                <div>
                  <h2 className="heading text-2xl font-extrabold tracking-tight text-[#1a1a1a]">
                    {profile.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#e85d4a]">{profile.role}</p>
                  <p className="mt-4 text-sm leading-7 text-[#4a4a4a]">{profile.bio}</p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#666]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} />
                      {profile.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Mail size={13} />
                      {profile.email}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-6 border-t border-black/10 pt-5">
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#777] uppercase">
                  Keahlian
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <span
                      key={s.name}
                      className="rounded-full border border-black/10 bg-[#f6f6f6] px-3 py-1.5 text-xs font-semibold text-[#222]"
                    >
                      {s.name} <span className="text-[#888]">{s.level}%</span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-5">
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#777] uppercase">
                  Soft Skills
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {softSkills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-[#1a1a1a] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </WindowChrome>
          </div>
        )}
      </AnimatePresence>

      {/* PROJECTS window */}
      <AnimatePresence>
        {openWindow === "projects" && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/20 p-4 backdrop-blur-[2px]"
            onClick={closeAll}
          >
            <WindowChrome title="Proyek" onClose={closeAll} wide isNight={isNight}>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(p);
                      setOpenWindow(null);
                    }}
                    className="soft-card cursor-pointer overflow-hidden rounded-xl text-left"
                  >
                    <div className="relative aspect-[4/3] bg-[#eceae6]">
                      <Image unoptimized
                        src={img(p.image)}
                        alt={p.title}
                        fill
                        className="object-cover"
                        sizes="300px"
                      />
                    </div>
                    <div className="p-4">
                      <p className="font-display text-sm font-bold text-[#1a1a1a]">
                        {p.title}
                      </p>
                      <p className="mt-1 text-[11px] text-[#777]">
                        {p.tags.join(" Ãƒâ€šÃ‚Â· ")}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </WindowChrome>
          </div>
        )}
      </AnimatePresence>

      {/* CERTIFICATES window */}
      <AnimatePresence>
        {openWindow === "certificates" && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/20 p-4 backdrop-blur-[2px]"
            onClick={closeAll}
          >
            <WindowChrome title="Sertifikat" onClose={closeAll} wide isNight={isNight}>
              <div className="mb-4 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCertFilter(cat);
                    }}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold ${
                      certFilter === cat
                        ? "bg-[#1a1a1a] text-white"
                        : "border border-black/10 bg-white text-[#555]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCerts.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCert(c);
                    }}
                    className="soft-card cursor-pointer overflow-hidden rounded-xl text-left"
                  >
                    <div className="relative aspect-[4/3] bg-[#eceae6]">
                      <Image unoptimized
                        src={img(c.image)}
                        alt={c.title}
                        fill
                        className="object-cover"
                        sizes="300px"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-bold tracking-[0.1em] text-[#e85d4a] uppercase">
                        {c.issuer}
                      </p>
                      <p className="mt-1 font-display text-sm font-bold leading-5 text-[#1a1a1a]">
                        {c.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </WindowChrome>
          </div>
        )}
      </AnimatePresence>

      {/* CONTACT window */}
      <AnimatePresence>
        {openWindow === "contact" && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/20 p-4 backdrop-blur-[2px]"
            onClick={closeAll}
          >
            <WindowChrome title="Kontak" onClose={closeAll} isNight={isNight}>
              <p className="text-sm leading-7 text-[#555]">
                Punya proyek atau kolaborasi? Kirim pesan langsung lewat form ini.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#666]">
                <span className="inline-flex items-center gap-1.5">
                  <Mail size={13} />
                  {profile.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} />
                  {profile.location}
                </span>
              </div>
              <form
                onSubmit={onSubmit}
                className="mt-5 space-y-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="desk-name">
                      Nama
                    </label>
                    <input
                      className="input"
                      id="desk-name"
                      name="name"
                      required
                      placeholder="Nama kamu"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="desk-email">
                      Email
                    </label>
                    <input
                      className="input"
                      id="desk-email"
                      name="email"
                      type="email"
                      required
                      placeholder="email@contoh.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="field-label" htmlFor="desk-subject">
                    Subjek
                  </label>
                  <input
                    className="input"
                    id="desk-subject"
                    name="subject"
                    required
                    placeholder="Subjek pesan"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="desk-message">
                    Pesan
                  </label>
                  <textarea
                    className="input min-h-[120px] resize-y"
                    id="desk-message"
                    name="message"
                    required
                    placeholder="Tulis pesan..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-primary !px-5 !py-3 !text-sm disabled:opacity-60"
                >
                  {status === "loading" ? "Mengirim..." : "Kirim Pesan"} <Send size={15} />
                </button>
                {msg && (
                  <p
                    className={`text-sm ${
                      status === "ok" ? "text-emerald-700" : "text-rose-600"
                    }`}
                  >
                    {msg}
                  </p>
                )}
              </form>
            </WindowChrome>
          </div>
        )}
      </AnimatePresence>

      {/* Project detail window */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/25 p-4 backdrop-blur-[2px]"
            onClick={() => setSelectedProject(null)}
          >
            <WindowChrome
              title={selectedProject.title}
              onClose={() => setSelectedProject(null)}
              wide
              isNight={isNight}
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#eee]">
                  <Image unoptimized
                    src={img(selectedProject.image)}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                    sizes="420px"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((t) => (
                      <span key={t} className="tag tag-accent">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="heading mt-4 text-2xl font-extrabold tracking-tight text-[#1a1a1a]">
                    {selectedProject.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#555]">
                    {selectedProject.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary !px-5 !py-3 !text-sm"
                      >
                        Live Demo <ExternalLink size={15} />
                      </a>
                    )}
                    {selectedProject.repoUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-outline !px-5 !py-3 !text-sm"
                      >
                        Source Code <Code2 size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </WindowChrome>
          </div>
        )}
      </AnimatePresence>

      {/* Certificate detail window */}
      <AnimatePresence>
        {selectedCert && (
          <div
            className="fixed inset-0 z-[125] flex items-center justify-center bg-black/30 p-4 backdrop-blur-[2px]"
            onClick={() => setSelectedCert(null)}
          >
            <WindowChrome
              title={selectedCert.title}
              onClose={() => setSelectedCert(null)}
              wide
              isNight={isNight}
            >
              <p className="mb-3 text-[11px] font-bold tracking-[0.12em] text-[#e85d4a] uppercase">
                {selectedCert.issuer} Ãƒâ€šÃ‚Â· {selectedCert.category}
                {selectedCert.date ? ` Ãƒâ€šÃ‚Â· ${selectedCert.date}` : ""}
              </p>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                <Image unoptimized
                  src={img(selectedCert.image)}
                  alt={selectedCert.title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
            </WindowChrome>
          </div>
        )}
      </AnimatePresence>

      <Navbar
        profile={profile}
        onAboutClick={() => {
          setSelectedProject(null);
          setSelectedCert(null);
          setOpenWindow("about");
        }}
        onProjectsClick={() => {
          setSelectedProject(null);
          setSelectedCert(null);
          setOpenWindow("projects");
        }}
        onCertificatesClick={() => {
          setSelectedProject(null);
          setSelectedCert(null);
          setOpenWindow("certificates");
        }}
        onContactClick={() => {
          setSelectedProject(null);
          setSelectedCert(null);
          setOpenWindow("contact");
        }}
        onResetLayout={() => {
          setSelectedProject(null);
          setSelectedCert(null);
          setOpenWindow(null);
          setLayoutVersion((v) => v + 1);
        }}
      />
    </main>
  );
}

