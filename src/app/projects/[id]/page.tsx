import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getContent } from "@/lib/content";

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

type Props = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { projects } = await getContent();
  const project = projects.find((item) => item.id === id);
  return {
    title: project ? `${project.title} | Studi Kasus` : "Proyek Tidak Ditemukan",
    description: project?.description,
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { id } = await params;
  const { profile, projects } = await getContent();
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();

  const sections = [
    { label: "Peran", value: project.role },
    { label: "Tantangan", value: project.challenge },
    { label: "Solusi", value: project.solution },
    { label: "Hasil", value: project.result },
  ].filter((section) => section.value);

  return (
    <div className="page-wrap">
      <Navbar profile={profile} />
      <main className="mx-auto max-w-6xl px-5 pb-28 pt-14 sm:px-8 sm:pt-20">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-700 text-[#666] hover:text-[#1a1a1a]">
          <ArrowLeft size={16} /> Semua proyek
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <span className="section-label">Studi Kasus</span>
            <h1 className="heading mt-5 text-4xl font-800 tracking-tight text-[#1a1a1a] sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#666]">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="tag tag-accent">{tag}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-primary">
                  Buka Live Demo <ExternalLink size={16} />
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-outline">
                  Lihat Repository <GitHubIcon size={16} />
                </a>
              )}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-black/10 bg-[#e9e7e3]">
            <Image
              src={encodeURI(project.image)}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 40vw"
            />
          </div>
        </div>

        {sections.length > 0 ? (
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {sections.map((section) => (
              <section key={section.label} className="soft-card rounded-3xl p-7">
                <h2 className="font-display text-xl font-800 text-[#1a1a1a]">{section.label}</h2>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-[#666]">{section.value}</p>
              </section>
            ))}
          </div>
        ) : (
          <div className="mt-14 rounded-3xl border border-dashed border-black/15 p-8 text-center text-sm text-[#777]">
            Detail studi kasus belum ditambahkan.
          </div>
        )}

        <div className="mt-14 rounded-3xl bg-[#1a1a1a] p-8 text-center text-white sm:p-10">
          <h2 className="heading text-3xl font-800">Punya proyek serupa?</h2>
          <p className="mt-3 text-sm leading-7 text-white/70">Mari diskusikan kebutuhan, solusi, dan estimasi pengembangannya.</p>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-800 text-[#1a1a1a]">
            Diskusikan Proyek
          </Link>
        </div>
      </main>
      <Footer profile={profile} />
    </div>
  );
}
