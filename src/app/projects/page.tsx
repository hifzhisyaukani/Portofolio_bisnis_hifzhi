import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { getContent } from "@/lib/content";

export const instant = false;

const img = (s: string) => encodeURI(s);

export default async function ProjectsPage() {
  const { projects, profile } = await getContent();
  return (
    <div className="min-h-full bg-[#08142c] text-[#eaf0ff]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8">
        <Reveal>
          <span className="section-label">Proyek</span>
          <h1 className="heading mt-4 text-4xl font-800 text-white sm:text-5xl">Karya & proyek</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#a9b7d6]">
            Kumpulan proyek yang pernah saya kerjakan selama belajar dan berkembang di bidang pengembangan perangkat lunak.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <article className="card-hover group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#11264d]/60">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={img(p.image)} alt={p.title} fill className="object-cover transition duration-500 group-hover:scale-[1.03]" sizes="(max-width:768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b3a]/60 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full bg-[#f2c46d]/10 px-3 py-1 text-[11px] font-700 text-[#f2c46d]">{t}</span>
                    ))}
                  </div>
                  <h2 className="font-display text-xl font-700 text-white">{p.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#a9b7d6]">{p.description}</p>
                  <div className="mt-5 flex items-center gap-4">
                    {p.demoUrl ? (
                      <a href={p.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-700 text-[#f2c46d] hover:underline">
                        Live Demo <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <span className="text-sm text-[#7f8fb3]">Dokumentasi proyek</span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <h2 className="heading text-2xl font-700 text-white">Ingin proyek seperti ini?</h2>
          <p className="mt-3 text-[#a9b7d6]">Saya bisa bantu membangun website atau aplikasi sesuai kebutuhanmu.</p>
          <Link href="/contact" className="btn-primary mt-6">Diskusi Proyek</Link>
        </Reveal>
      </main>
      <Footer profile={profile} />
    </div>
  );
}

