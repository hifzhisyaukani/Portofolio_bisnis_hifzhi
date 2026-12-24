import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, Database, Globe, Mail, MapPin, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { getContent } from "@/lib/content";

export const instant = false;

function img(src: string) {
  return encodeURI(src);
}

export default async function Home() {
  const content = await getContent();
  const { profile, skills, softSkills, mainSkills, projects, certificates } = content;
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const certPreview = certificates.slice(0, 6);

  return (
    <div className="bg-[#08142c] text-[#eaf0ff]">
      <Navbar />

      {/* HERO */}
      <section className="bg-grid relative overflow-hidden pt-32 pb-10 sm:pt-36">
        <div className="pointer-events-none absolute top-20 left-[-120px] h-72 w-72 rounded-full bg-[#2f66d0]/20 blur-3xl" />
        <div className="pointer-events-none absolute top-40 right-[-80px] h-80 w-80 rounded-full bg-[#f2c46d]/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f2c46d]/25 bg-[#f2c46d]/10 px-4 py-2 text-xs font-700 tracking-wide text-[#f2c46d]">
                <Sparkles size={14} /> Tersedia untuk freelance
              </span>
              <p className="mt-6 text-sm font-600 tracking-[0.2em] text-[#8fb3ff] uppercase">Halo, saya</p>
              <h1 className="heading mt-3 text-4xl leading-tight font-800 text-white sm:text-5xl lg:text-6xl">
                {profile.name.split(" ").slice(0, 2).join(" ")}{" "}
                <span className="text-[#f2c46d]">{profile.name.split(" ").slice(2).join(" ")}</span>
              </h1>
              <p className="mt-4 text-lg font-600 text-[#d7e3ff]">{profile.role}</p>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#a9b7d6]">{profile.headline}</p>
              <p className="mt-3 max-w-xl text-base leading-8 text-[#a9b7d6]">{profile.bio}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/projects" className="btn-primary">
                  Lihat Proyek <ArrowRight size={18} />
                </Link>
                <Link href="/contact" className="btn-outline">
                  Hubungi Saya
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-6 text-sm text-[#a9b7d6]">
                <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-[#f2c46d]" />{profile.location}</span>
                <span className="inline-flex items-center gap-2"><Mail size={16} className="text-[#f2c46d]" />{profile.email}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#f2c46d]/20 via-transparent to-[#7aa7ff]/20 blur-1xl" />
            <div className="glass relative overflow-hidden rounded-[2rem] p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem]">
                <Image
                  src={img(profile.heroImage)}
                  alt={`Foto ${profile.name}`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 90vw, 480px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08142c]/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-[#08142c]/70 p-4 backdrop-blur-md">
                  <p className="font-display text-sm font-700 text-white">{profile.status}</p>
                  <p className="mt-1 text-xs text-[#c8d5ee]">Fokus: Web Development â€¢ Software â€¢ AI</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* STATS STRIP */}
        <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
          <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Nama", value: profile.name },
              { label: "Jurusan", value: "PPLG" },
              { label: "Lokasi", value: profile.location },
              { label: "Status", value: "Open to Work" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl px-2 py-2">
                <p className="text-xs font-700 tracking-[0.14em] text-[#8fb3ff] uppercase">{item.label}</p>
                <p className="mt-2 text-sm font-600 text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT & SKILLS */}
      <section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="section-label">Tentang Saya</span>
            <h2 className="heading mt-4 text-3xl font-800 text-white sm:text-4xl">
              Riwayat, keahlian, <span className="text-[#f2c46d]">dan arah karier</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#a9b7d6]">{profile.bio}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {mainSkills.map((s, i) => {
                const icons = [Globe, Code2, Database];
                const Icon = icons[i % icons.length];
                return (
                  <div key={s} className="glass rounded-2xl p-5">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#f2c46d]/12 text-[#f2c46d]">
                      <Icon size={20} />
                    </div>
                    <p className="text-sm font-700 leading-6 text-white">{s}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <p className="mb-4 text-sm font-700 text-white">Soft Skills</p>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((s) => (
                  <span key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-[#d7e3ff]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass rounded-3xl p-7 sm:p-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-700 tracking-[0.14em] text-[#8fb3ff] uppercase">Software Skills</p>
                  <h3 className="heading mt-2 text-2xl font-700 text-white">Kemampuan teknis</h3>
                </div>
              </div>
              <div className="mt-8 space-y-6">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-600 text-[#eaf0ff]">{skill.name}</span>
                      <span className="font-700 text-[#f2c46d]">{skill.level}%</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-white/8">
                      <div
                        className="h-2.5 rounded-full"
                        style={{ width: `${skill.level}%`, background: `linear-gradient(90deg, ${skill.color}, #f2c46d)` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-8 rounded-2xl border border-[#f2c46d]/15 bg-[#f2c46d]/5 p-4 text-sm leading-7 text-[#d9c89a]">
                *Level skill adalah estimasi perkembangan diri saat ini â€” dan terus bertumbuh lewat proyek nyata.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="border-y border-white/6 bg-[#071327] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="section-label">Proyek</span>
              <h2 className="heading mt-4 text-3xl font-800 text-white sm:text-4xl">Proyek pilihan</h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[#a9b7d6]">
                Beberapa karya yang pernah saya kerjakan â€” dari web, sistem, hingga desain UI/UX.
              </p>
            </div>
            <Link href="/projects" className="btn-outline !py-3">
              Semua Proyek <ArrowUpRight size={18} />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <article className="card-hover group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#11264d]/60">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={img(p.image)} alt={p.title} fill className="object-cover transition duration-500 group-hover:scale-[1.03]" sizes="(max-width: 768px) 100vw, 33vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b3a]/60 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full bg-[#f2c46d]/10 px-3 py-1 text-[11px] font-700 text-[#f2c46d]">{t}</span>
                      ))}
                    </div>
                    <h3 className="font-display text-xl font-700 text-white">{p.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-[#a9b7d6]">{p.description}</p>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-sm font-600 text-[#8fb3ff]">Case study</span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#f2c46d] transition group-hover:bg-[#f2c46d] group-hover:text-[#13203a]">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="section-label">Sertifikat</span>
              <h2 className="heading mt-4 text-3xl font-800 text-white sm:text-4xl">Sertifikat & pembelajaran</h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[#a9b7d6]">
                Bukti komitmen belajar berkelanjutan di bidang software, AI, cloud, dan soft skill.
              </p>
            </div>
            <Link href="/certificates" className="btn-outline !py-3">
              Lihat Semua <ArrowUpRight size={18} />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certPreview.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.05}>
                <div className="card-hover group overflow-hidden rounded-2xl border border-white/10 bg-[#11264d]/50">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0b1b3a]">
                    <Image src={img(c.image)} alt={c.title} fill className="object-cover transition duration-500 group-hover:scale-[1.02]" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-700 tracking-[0.12em] text-[#f2c46d] uppercase">{c.issuer}</p>
                    <h3 className="mt-2 font-display text-base font-700 leading-7 text-white">{c.title}</h3>
                    <span className="mt-3 inline-block rounded-full border border-white/10 px-3 py-1 text-[11px] text-[#a9b7d6]">{c.category}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#f2c46d]/20 bg-gradient-to-r from-[#11264d] via-[#163568] to-[#11264d] p-8 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="section-label">Mari bekerja sama</p>
              <h2 className="heading mt-4 max-w-2xl text-3xl font-800 text-white sm:text-4xl">
                Punya ide atau butuh website? <span className="text-[#f2c46d]">Ayo wujudkan.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[#c8d5ee]">
                Saya terbuka untuk proyek freelance, kolaborasi, dan peluang belajar. Ceritakan kebutuhanmu â€” saya siap membantu.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              Kontak Saya <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer profile={profile} />
    </div>
  );
}

