import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getContent } from "@/lib/content";

export const instant = false;

const img = (s: string) => encodeURI(s);

export default async function ProjectsPage() {
  const { projects, profile } = await getContent();
  return (
    <div className="page-wrap">
      <Navbar profile={profile} />
      <main className="mx-auto max-w-7xl px-5 pb-28 pt-14 sm:px-8 sm:pt-20">
        <div className="max-w-3xl">
          <span className="section-label">Proyek</span>
          <h1 className="heading mt-5 text-4xl font-800 tracking-tight text-[#1a1a1a] sm:text-6xl">
            Karya & proyek.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#666]">
            Kumpulan proyek yang pernah saya kerjakan selama belajar dan berkembang di bidang pengembangan perangkat lunak.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p) => (
            <article key={p.id} className="soft-card group flex h-full flex-col overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e7e3]">
                <Image
                  src={img(p.image)}
                  alt={p.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="tag tag-accent">{t}</span>
                  ))}
                </div>
                <h2 className="font-display text-xl font-700 tracking-tight text-[#1a1a1a]">{p.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-7 text-[#666]">{p.description}</p>
                <div className="mt-5 flex items-center gap-4">
                  <Link href={`/projects/${p.id}`} className="inline-flex items-center gap-2 text-sm font-700 text-[#1a1a1a] underline underline-offset-4">
                    Lihat Studi Kasus <ArrowUpRight size={14} />
                  </Link>
                  {p.demoUrl ? (
                    <a href={p.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-700 text-[#1a1a1a] underline underline-offset-4">
                      Live Demo <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="text-sm text-[#999]">Studi kasus / dokumentasi</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-black/10 bg-white p-8 text-center sm:p-10">
          <h2 className="heading text-2xl font-800 tracking-tight text-[#1a1a1a]">Punya ide proyek?</h2>
          <p className="mt-3 text-[#666]">Saya bisa bantu membangun website atau aplikasi sesuai kebutuhanmu.</p>
          <Link href="/contact" className="btn-primary mt-6">
            Diskusi Proyek <ArrowUpRight size={18} />
          </Link>
        </div>
      </main>
      <Footer profile={profile} />
    </div>
  );
}
