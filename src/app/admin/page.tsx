"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Certificate, ContactMessage, Project, Service, SiteContent } from "@/lib/types";
import { Check, LogOut, Plus, Save, Trash2, Upload } from "lucide-react";

type Tab = "profil" | "skills" | "proyek" | "sertifikat" | "layanan" | "pesan";

const emptyProject: Project = { id: "", title: "", description: "", image: "/assets/project/projek portofolio.png", tags: ["Web"], demoUrl: "", repoUrl: "", featured: false };
const emptyCert: Certificate = { id: "", title: "", issuer: "", category: "General", image: "", date: "" };
const emptyService: Service = {
  id: "",
  slug: "",
  title: "",
  shortDescription: "",
  description: "",
  startingPrice: "",
  deliveryTime: "",
  features: [],
  faqs: [],
  popular: false,
  active: true,
};

export default function AdminPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("profil");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [storageMode, setStorageMode] = useState<"kv" | "readonly" | "local">("local");

  useEffect(() => {
    (async () => {
      const me = await fetch("/api/auth/me", { cache: "no-store" }).then((r) => r.json());
      if (!me.admin) { router.push("/admin/login"); return; }
      if (me.storage) setStorageMode(me.storage);
      const [cRes, mRes] = await Promise.all([
        fetch("/api/content", { cache: "no-store" }),
        fetch("/api/messages", { cache: "no-store" }),
      ]);
      if (mRes.status === 401) { router.push("/admin/login"); return; }
      const c = await cRes.json();
      const m = await mRes.json();
      setContent(c);
      setMessages(Array.isArray(m) ? m : []);
    })();
  }, [router]);

  async function save() {
    if (!content) return;
    setSaving(true);
    setNotice("");
    const res = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (res.status === 401) {
      setNotice(data.error || "Sesi admin berakhir. Mengarahkan ke login...");
      router.push("/admin/login");
      return;
    }
    if (!res.ok) {
      setNotice(data.error || "Gagal menyimpan perubahan.");
      return;
    }
    setNotice("Tersimpan! Perubahan akan tampil di website.");
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function toggleReadMessage(id: string, currentRead: boolean) {
    const res = await fetch("/api/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read: !currentRead }),
    });
    if (res.ok) {
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: !currentRead } : m)));
    }
  }

  async function updateMessageStatus(id: string, status: NonNullable<ContactMessage["status"]>) {
    const res = await fetch("/api/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setMessages((prev) => prev.map((message) => (
        message.id === id ? { ...message, status } : message
      )));
    }
  }

  async function deleteMessage(id: string) {
    const res = await fetch("/api/messages", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
    }
  }

  async function handleUpload(
    file: File | undefined,
    folder: "project" | "certificate" | "profile",
    key: string,
    onUrl: (url: string) => void
  ) {
    if (!file) return;
    setUploadingKey(key);
    setNotice("");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json().catch(() => ({}));
    setUploadingKey(null);
    if (!res.ok || !data.url) {
      setNotice(data.error || "Gagal upload gambar.");
      return;
    }
    onUrl(data.url);
    setNotice("Gambar berhasil diupload! Jangan lupa klik Simpan Perubahan.");
  }

  if (!content) {
    return <div className="flex min-h-screen items-center justify-center bg-[#08142c] text-[#a9b7d6]">Memuat dashboard...</div>;
  }

  const setProfile = (key: string, value: string) => setContent({ ...content, profile: { ...content.profile, [key]: value } });

  return (
    <div className="min-h-screen bg-[#08142c] text-[#eaf0ff]">
      <div className="border-b border-white/10 bg-[#0b1b3a]/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <p className="text-xs font-700 tracking-[0.18em] text-[#f2c46d] uppercase">Portfolio Admin</p>
            <h1 className="font-display text-xl font-700 text-white">Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" className="rounded-xl border border-white/10 px-4 py-2 text-sm text-[#d7e3ff] hover:border-[#f2c46d]/40">Lihat Website</a>
            <button onClick={logout} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-[#d7e3ff] hover:border-rose-400/40">
              <LogOut size={16} /> Keluar
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "Proyek", value: content.projects.length },
            { label: "Sertifikat", value: content.certificates.length },
            { label: "Skill", value: content.skills.length },
            { label: "Layanan", value: content.services?.length || 0 },
            { label: "Pesan", value: messages.length },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 bg-[#11264d]/50 p-5">
              <p className="text-sm text-[#a9b7d6]">{s.label}</p>
              <p className="mt-2 font-display text-3xl font-800 text-[#f2c46d]">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {(["profil", "skills", "proyek", "sertifikat", "layanan", "pesan"] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-full px-5 py-2.5 text-sm font-700 capitalize ${tab === t ? "bg-[#f2c46d] text-[#13203a]" : "border border-white/10 bg-white/[0.03] text-[#d7e3ff]"}`}>
              {t}
            </button>
          ))}
          {tab !== "pesan" && (
            <button onClick={save} disabled={saving} className="ml-auto inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-700 text-[#062016] disabled:opacity-60">
              <Save size={16} /> {saving ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          )}
        </div>
        {storageMode === "readonly" && (
          <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-amber-200">
            <strong>Perhatian (Mode Vercel):</strong> Penyimpanan file di Vercel bersifat read-only. Agar perubahan profil, proyek, sertifikat, dan pesan tersimpan permanen di public link, tambahkan <strong>Upstash Redis / Vercel KV</strong> (<code>KV_REST_API_URL</code> &amp; <code>KV_REST_API_TOKEN</code>) di <em>Settings → Environment Variables</em> Vercel, lalu redeploy.
          </div>
        )}
        {notice && <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#d7e3ff]">{notice}</p>}

        {tab === "profil" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#11264d]/40 p-6">
              <h2 className="font-display text-lg font-700 text-white">Profil utama</h2>
              <div className="mt-5 space-y-4">
                {([
                  ["name", "Nama"], ["role", "Role/Jurusan"], ["location", "Lokasi"], ["status", "Status"],
                  ["email", "Email"], ["whatsapp", "WhatsApp URL"], ["github", "GitHub URL"], ["linkedin", "LinkedIn URL"], ["instagram", "Instagram URL"],
                  ["heroImage", "Path Foto Hero"], ["aboutImage", "Path Foto About"], ["cvUrl", "Link CV"],
                ] as const).map(([key, label]) => (
                  <div key={key}>
                    <label className="field-label">{label}</label>
                    <div className="flex items-center gap-2">
                      <input className="input" value={(content.profile as any)[key] || ""} onChange={(e) => setProfile(key, e.target.value)} />
                      {(key === "heroImage" || key === "aboutImage") && (
                        <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#f2c46d] px-3.5 py-2.5 text-xs font-700 text-[#13203a] hover:opacity-90">
                          <Upload size={14} />
                          {uploadingKey === `prof-${key}` ? "Uploading..." : "Upload"}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              handleUpload(file, "profile", `prof-${key}`, (url) => setProfile(key, url));
                              e.target.value = "";
                            }}
                          />
                        </label>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-[#11264d]/40 p-6">
                <h2 className="font-display text-lg font-700 text-white">Headline & Bio</h2>
                <div className="mt-5 space-y-4">
                  <div>
                    <label className="field-label">Headline</label>
                    <input className="input" value={content.profile.headline} onChange={(e) => setProfile("headline", e.target.value)} />
                  </div>
                  <div>
                    <label className="field-label">Bio</label>
                    <textarea className="input min-h-[160px]" value={content.profile.bio} onChange={(e) => setProfile("bio", e.target.value)} />
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#11264d]/40 p-6">
                <h2 className="font-display text-lg font-700 text-white">Soft skills (pisahkan dengan koma)</h2>
                <textarea className="input mt-4 min-h-[100px]" value={content.softSkills.join(", ")} onChange={(e) => setContent({ ...content, softSkills: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} />
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#11264d]/40 p-6">
                <h2 className="font-display text-lg font-700 text-white">Software skills</h2>
                <div className="mt-4 space-y-3">
                  {content.skills.map((s, i) => (
                    <div key={i} className="grid grid-cols-[1fr_90px_44px] gap-3">
                      <input className="input" value={s.name} placeholder="Nama skill" onChange={(e) => { const skills = [...content.skills]; skills[i] = { ...s, name: e.target.value }; setContent({ ...content, skills }); }} />
                      <input className="input" type="number" min={0} max={100} value={s.level} onChange={(e) => { const skills = [...content.skills]; skills[i] = { ...s, level: Number(e.target.value) }; setContent({ ...content, skills }); }} />
                      <button onClick={() => setContent({ ...content, skills: content.skills.filter((_, idx) => idx !== i) })} className="inline-flex items-center justify-center rounded-xl border border-white/10 text-rose-300 hover:bg-rose-500/10"><Trash2 size={16} /></button>
                    </div>
                  ))}
                  <button onClick={() => setContent({ ...content, skills: [...content.skills, { name: "Skill baru", level: 70, color: "#F2C46D" }] })} className="inline-flex items-center gap-2 text-sm font-700 text-[#f2c46d]"><Plus size={16} /> Tambah skill</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "proyek" && (
          <div className="mt-6 space-y-5">
            <button onClick={() => setContent({ ...content, projects: [{ ...emptyProject, id: `p_${Date.now()}` }, ...content.projects] })} className="inline-flex items-center gap-2 rounded-xl bg-[#f2c46d] px-4 py-2.5 text-sm font-700 text-[#13203a]"><Plus size={16} /> Tambah Proyek</button>
            {content.projects.map((p, i) => (
              <div key={p.id} className="rounded-3xl border border-white/10 bg-[#11264d]/40 p-6">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <p className="font-display font-700 text-white">Proyek #{i + 1}</p>
                  <button onClick={() => setContent({ ...content, projects: content.projects.filter((x) => x.id !== p.id) })} className="inline-flex items-center gap-2 rounded-xl border border-rose-400/20 px-3 py-2 text-sm text-rose-300 hover:bg-rose-500/10"><Trash2 size={15} /> Hapus</button>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div><label className="field-label">Judul</label><input className="input" value={p.title} onChange={(e) => { const projects = [...content.projects]; projects[i] = { ...p, title: e.target.value }; setContent({ ...content, projects }); }} /></div>
                  <div>
                    <label className="field-label">Gambar Proyek</label>
                    <div className="flex items-center gap-2">
                      <input className="input" value={p.image} onChange={(e) => { const projects = [...content.projects]; projects[i] = { ...p, image: e.target.value }; setContent({ ...content, projects }); }} placeholder="Upload atau masukkan URL/path" />
                      <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#f2c46d] px-3.5 py-2.5 text-xs font-700 text-[#13203a] hover:opacity-90">
                        <Upload size={14} />
                        {uploadingKey === `proj-${p.id}` ? "Uploading..." : "Upload"}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            handleUpload(file, "project", `proj-${p.id}`, (url) => {
                              const projects = [...content.projects];
                              projects[i] = { ...p, image: url };
                              setContent({ ...content, projects });
                            });
                            e.target.value = "";
                          }}
                        />
                      </label>
                    </div>
                  </div>
                  <div className="md:col-span-2"><label className="field-label">Deskripsi</label><textarea className="input min-h-[90px]" value={p.description} onChange={(e) => { const projects = [...content.projects]; projects[i] = { ...p, description: e.target.value }; setContent({ ...content, projects }); }} /></div>
                  <div><label className="field-label">Tags (pisahkan koma)</label><input className="input" value={p.tags.join(", ")} onChange={(e) => { const projects = [...content.projects]; projects[i] = { ...p, tags: e.target.value.split(",").map(s=>s.trim()).filter(Boolean) }; setContent({ ...content, projects }); }} /></div>
                  <div><label className="field-label">Demo URL</label><input className="input" value={p.demoUrl || ""} onChange={(e) => { const projects = [...content.projects]; projects[i] = { ...p, demoUrl: e.target.value }; setContent({ ...content, projects }); }} /></div>
                  <div><label className="field-label">Repo URL</label><input className="input" value={p.repoUrl || ""} onChange={(e) => { const projects = [...content.projects]; projects[i] = { ...p, repoUrl: e.target.value }; setContent({ ...content, projects }); }} /></div>
                  <div><label className="field-label">Peran dalam proyek</label><input className="input" value={p.role || ""} onChange={(e) => { const projects = [...content.projects]; projects[i] = { ...p, role: e.target.value }; setContent({ ...content, projects }); }} /></div>
                  <div><label className="field-label">Tantangan</label><textarea className="input min-h-[90px]" value={p.challenge || ""} onChange={(e) => { const projects = [...content.projects]; projects[i] = { ...p, challenge: e.target.value }; setContent({ ...content, projects }); }} /></div>
                  <div><label className="field-label">Solusi</label><textarea className="input min-h-[90px]" value={p.solution || ""} onChange={(e) => { const projects = [...content.projects]; projects[i] = { ...p, solution: e.target.value }; setContent({ ...content, projects }); }} /></div>
                  <div><label className="field-label">Hasil</label><textarea className="input min-h-[90px]" value={p.result || ""} onChange={(e) => { const projects = [...content.projects]; projects[i] = { ...p, result: e.target.value }; setContent({ ...content, projects }); }} /></div>
                  <label className="flex items-center gap-3 text-sm text-[#d7e3ff]"><input type="checkbox" checked={p.featured} onChange={(e) => { const projects = [...content.projects]; projects[i] = { ...p, featured: e.target.checked }; setContent({ ...content, projects }); }} /> Tampilkan sebagai featured di Home</label>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "sertifikat" && (
          <div className="mt-6 space-y-5">
            <button onClick={() => setContent({ ...content, certificates: [{ ...emptyCert, id: `c_${Date.now()}` }, ...content.certificates] })} className="inline-flex items-center gap-2 rounded-xl bg-[#f2c46d] px-4 py-2.5 text-sm font-700 text-[#13203a]"><Plus size={16} /> Tambah Sertifikat</button>
            {content.certificates.map((c, i) => (
              <div key={c.id} className="rounded-3xl border border-white/10 bg-[#11264d]/40 p-6">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <p className="font-display font-700 text-white">Sertifikat #{i + 1}</p>
                  <button onClick={() => setContent({ ...content, certificates: content.certificates.filter((x) => x.id !== c.id) })} className="inline-flex items-center gap-2 rounded-xl border border-rose-400/20 px-3 py-2 text-sm text-rose-300 hover:bg-rose-500/10"><Trash2 size={15} /> Hapus</button>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div><label className="field-label">Judul</label><input className="input" value={c.title} onChange={(e) => { const certificates = [...content.certificates]; certificates[i] = { ...c, title: e.target.value }; setContent({ ...content, certificates }); }} /></div>
                  <div><label className="field-label">Penerbit</label><input className="input" value={c.issuer} onChange={(e) => { const certificates = [...content.certificates]; certificates[i] = { ...c, issuer: e.target.value }; setContent({ ...content, certificates }); }} /></div>
                  <div><label className="field-label">Kategori</label><input className="input" value={c.category} onChange={(e) => { const certificates = [...content.certificates]; certificates[i] = { ...c, category: e.target.value }; setContent({ ...content, certificates }); }} /></div>
                  <div><label className="field-label">Tanggal (opsional)</label><input className="input" value={c.date || ""} onChange={(e) => { const certificates = [...content.certificates]; certificates[i] = { ...c, date: e.target.value }; setContent({ ...content, certificates }); }} /></div>
                  <div className="md:col-span-2">
                    <label className="field-label">Gambar Sertifikat</label>
                    <div className="flex items-center gap-2">
                      <input className="input" value={c.image} onChange={(e) => { const certificates = [...content.certificates]; certificates[i] = { ...c, image: e.target.value }; setContent({ ...content, certificates }); }} placeholder="Upload atau masukkan URL/path" />
                      <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#f2c46d] px-3.5 py-2.5 text-xs font-700 text-[#13203a] hover:opacity-90">
                        <Upload size={14} />
                        {uploadingKey === `cert-${c.id}` ? "Uploading..." : "Upload"}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            handleUpload(file, "certificate", `cert-${c.id}`, (url) => {
                              const certificates = [...content.certificates];
                              certificates[i] = { ...c, image: url };
                              setContent({ ...content, certificates });
                            });
                            e.target.value = "";
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "layanan" && (
          <div className="mt-6 space-y-5">
            <button
              onClick={() => setContent({
                ...content,
                services: [{ ...emptyService, id: `s_${Date.now()}`, slug: `layanan-baru-${Date.now()}`, title: "Layanan Baru" }, ...content.services],
              })}
              className="inline-flex items-center gap-2 rounded-xl bg-[#f2c46d] px-4 py-2.5 text-sm font-700 text-[#13203a]"
            >
              <Plus size={16} /> Tambah Layanan
            </button>
            {(content.services || []).map((service, i) => (
              <div key={service.id} className="rounded-3xl border border-white/10 bg-[#11264d]/40 p-6">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <p className="font-display font-700 text-white">Layanan #{i + 1}</p>
                  <button
                    onClick={() => setContent({ ...content, services: content.services.filter((item) => item.id !== service.id) })}
                    className="inline-flex items-center gap-2 rounded-xl border border-rose-400/20 px-3 py-2 text-sm text-rose-300 hover:bg-rose-500/10"
                  >
                    <Trash2 size={15} /> Hapus
                  </button>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div><label className="field-label">Nama layanan</label><input className="input" value={service.title} onChange={(e) => { const services = [...content.services]; services[i] = { ...service, title: e.target.value }; setContent({ ...content, services }); }} /></div>
                  <div><label className="field-label">Slug URL</label><input className="input" value={service.slug} onChange={(e) => { const services = [...content.services]; services[i] = { ...service, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") }; setContent({ ...content, services }); }} /></div>
                  <div className="md:col-span-2"><label className="field-label">Ringkasan singkat</label><textarea className="input min-h-[80px]" value={service.shortDescription} onChange={(e) => { const services = [...content.services]; services[i] = { ...service, shortDescription: e.target.value }; setContent({ ...content, services }); }} /></div>
                  <div className="md:col-span-2"><label className="field-label">Deskripsi</label><textarea className="input min-h-[100px]" value={service.description} onChange={(e) => { const services = [...content.services]; services[i] = { ...service, description: e.target.value }; setContent({ ...content, services }); }} /></div>
                  <div><label className="field-label">Harga mulai</label><input className="input" value={service.startingPrice} onChange={(e) => { const services = [...content.services]; services[i] = { ...service, startingPrice: e.target.value }; setContent({ ...content, services }); }} /></div>
                  <div><label className="field-label">Estimasi pengerjaan</label><input className="input" value={service.deliveryTime} onChange={(e) => { const services = [...content.services]; services[i] = { ...service, deliveryTime: e.target.value }; setContent({ ...content, services }); }} /></div>
                  <div className="md:col-span-2"><label className="field-label">Fitur (pisahkan dengan koma)</label><textarea className="input min-h-[80px]" value={service.features.join(", ")} onChange={(e) => { const services = [...content.services]; services[i] = { ...service, features: e.target.value.split(",").map((item) => item.trim()).filter(Boolean) }; setContent({ ...content, services }); }} /></div>
                  <div className="md:col-span-2"><label className="field-label">FAQ (format: Pertanyaan | Jawaban, pisahkan tiap FAQ dengan baris baru)</label><textarea className="input min-h-[120px]" value={service.faqs.map((faq) => `${faq.question} | ${faq.answer}`).join("\n")} onChange={(e) => { const faqs = e.target.value.split("\n").map((line) => { const [question, ...answerParts] = line.split("|"); return { question: question?.trim() || "", answer: answerParts.join("|").trim() }; }).filter((faq) => faq.question); const services = [...content.services]; services[i] = { ...service, faqs }; setContent({ ...content, services }); }} /></div>
                  <label className="flex items-center gap-3 text-sm text-[#d7e3ff]"><input type="checkbox" checked={service.popular} onChange={(e) => { const services = [...content.services]; services[i] = { ...service, popular: e.target.checked }; setContent({ ...content, services }); }} /> Tandai sebagai populer</label>
                  <label className="flex items-center gap-3 text-sm text-[#d7e3ff]"><input type="checkbox" checked={service.active} onChange={(e) => { const services = [...content.services]; services[i] = { ...service, active: e.target.checked }; setContent({ ...content, services }); }} /> Tampilkan di halaman jasa</label>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "skills" && (
          <div className="mt-6 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-[#11264d]/40 p-6">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="font-display text-lg font-700 text-white">Technical Skills</h2>
                <button
                  onClick={() => setContent({ ...content, skills: [...content.skills, { name: "Skill Baru", level: 80, color: "#f2c46d" }] })}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#f2c46d] px-4 py-2 text-sm font-700 text-[#13203a]"
                >
                  <Plus size={16} /> Tambah Skill
                </button>
              </div>
              <div className="space-y-3">
                {content.skills.map((s, i) => (
                  <div key={i} className="grid items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 md:grid-cols-4">
                    <input className="input" placeholder="Nama Skill" value={s.name} onChange={(e) => { const skills = [...content.skills]; skills[i] = { ...s, name: e.target.value }; setContent({ ...content, skills }); }} />
                    <input className="input" type="number" min={0} max={100} placeholder="Level (0-100)" value={s.level} onChange={(e) => { const skills = [...content.skills]; skills[i] = { ...s, level: Number(e.target.value) }; setContent({ ...content, skills }); }} />
                    <input className="input" placeholder="Warna (#hex)" value={s.color} onChange={(e) => { const skills = [...content.skills]; skills[i] = { ...s, color: e.target.value }; setContent({ ...content, skills }); }} />
                    <button onClick={() => setContent({ ...content, skills: content.skills.filter((_, idx) => idx !== i) })} className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-400/20 px-3 py-2 text-sm text-rose-300 hover:bg-rose-500/10">
                      <Trash2 size={15} /> Hapus
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-[#11264d]/40 p-6">
                <label className="field-label">Main Skills (pisahkan dengan koma)</label>
                <textarea className="input min-h-[100px]" value={content.mainSkills.join(", ")} onChange={(e) => setContent({ ...content, mainSkills: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) })} />
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#11264d]/40 p-6">
                <label className="field-label">Soft Skills (pisahkan dengan koma)</label>
                <textarea className="input min-h-[100px]" value={content.softSkills.join(", ")} onChange={(e) => setContent({ ...content, softSkills: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) })} />
              </div>
            </div>
          </div>
        )}

        {tab === "pesan" && (
          <div className="mt-6 space-y-4">
            {messages.length === 0 && <p className="rounded-2xl border border-white/10 bg-[#11264d]/40 p-6 text-[#a9b7d6]">Belum ada pesan masuk.</p>}
            {messages.map((m) => (
              <div key={m.id} className="rounded-2xl border border-white/10 bg-[#11264d]/40 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display font-700 text-white">{m.name} <span className="font-sans text-sm font-500 text-[#a9b7d6]">&lt;{m.email}&gt;</span></p>
                    <p className="mt-1 text-sm text-[#f2c46d]">{m.subject}</p>
                        {(m.service || m.budget || m.deadline) && (
                          <div className="mt-2 flex flex-wrap gap-2 text-xs text-[#a9b7d6]">
                            {m.service && <span className="rounded-full border border-white/10 px-2.5 py-1">Layanan: {m.service}</span>}
                            {m.budget && <span className="rounded-full border border-white/10 px-2.5 py-1">Budget: {m.budget}</span>}
                            {m.deadline && <span className="rounded-full border border-white/10 px-2.5 py-1">Deadline: {m.deadline}</span>}
                          </div>
                        )}
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-[#7f8fb3]">{new Date(m.createdAt).toLocaleString("id-ID")}</p>
                        <select
                          className="rounded-xl border border-white/10 bg-[#08142c] px-3 py-1.5 text-xs text-[#d7e3ff]"
                          value={m.status || "baru"}
                          onChange={(e) => updateMessageStatus(m.id, e.target.value as NonNullable<ContactMessage["status"]>)}
                          aria-label={`Status inquiry ${m.name}`}
                        >
                          <option value="baru">Baru</option>
                          <option value="dikontak">Dikontak</option>
                          <option value="negosiasi">Negosiasi</option>
                          <option value="deal">Deal</option>
                          <option value="selesai">Selesai</option>
                        </select>
                    <button
                      onClick={() => toggleReadMessage(m.id, m.read)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-600 ${m.read ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300" : "border-white/10 text-[#d7e3ff] hover:border-[#f2c46d]/40"}`}
                    >
                      <Check size={14} /> {m.read ? "Sudah dibaca" : "Tandai dibaca"}
                    </button>
                    <button
                      onClick={() => deleteMessage(m.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/20 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/10"
                    >
                      <Trash2 size={14} /> Hapus
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#d7e3ff] whitespace-pre-wrap">{m.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
