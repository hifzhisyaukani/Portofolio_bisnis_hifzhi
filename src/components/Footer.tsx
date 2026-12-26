import Link from "next/link";
import { Lock, Mail } from "lucide-react";
import type { Profile } from "@/lib/types";

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>);
}
function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z" /></svg>);
}
function InstagramIcon({ size = 18 }: { size?: number }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm4.25 4a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5Zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Zm5.2-3.55a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" /></svg>);
}

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="border-t border-black/10 bg-[#f0eeea]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-xl font-800 tracking-tight text-[#1a1a1a]">{profile.name}</p>
          <p className="mt-1 text-sm text-[#666]">{profile.role}</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#666]">
            {profile.headline}
          </p>
          <div className="mt-5 flex gap-3">
            {profile.github && profile.github !== "https://github.com/" && (
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 text-[#333] transition hover:bg-[#1a1a1a] hover:text-white"><GitHubIcon size={18} /></a>
            )}
            {profile.linkedin && profile.linkedin !== "https://www.linkedin.com/" && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 text-[#333] transition hover:bg-[#1a1a1a] hover:text-white"><LinkedInIcon size={18} /></a>
            )}
            {profile.instagram && profile.instagram !== "https://www.instagram.com/" && (
              <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 text-[#333] transition hover:bg-[#1a1a1a] hover:text-white"><InstagramIcon size={18} /></a>
            )}
            <a href={`mailto:${profile.email}`} aria-label="Email" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 text-[#333] transition hover:bg-[#1a1a1a] hover:text-white"><Mail size={18} /></a>
          </div>
        </div>

        <div>
          <p className="font-display text-sm font-700 text-[#1a1a1a]">Navigasi</p>
          <ul className="mt-4 space-y-3 text-sm text-[#666]">
            <li><Link href="/" className="hover:text-[#1a1a1a]">Beranda</Link></li>
            <li><Link href="/projects" className="hover:text-[#1a1a1a]">Proyek</Link></li>
            <li><Link href="/services" className="hover:text-[#1a1a1a]">Jasa</Link></li>
            <li><Link href="/certificates" className="hover:text-[#1a1a1a]">Sertifikat</Link></li>
            <li><Link href="/contact" className="hover:text-[#1a1a1a]">Kontak</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-700 text-[#1a1a1a]">Kontak</p>
          <ul className="mt-4 space-y-3 text-sm text-[#666]">
            <li>{profile.location}</li>
            <li><a href={`mailto:${profile.email}`} className="hover:text-[#1a1a1a] break-all">{profile.email}</a></li>
            <li className="text-[#e85d4a] font-600">Tersedia untuk freelance</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-black/10 px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-xs text-[#888]">
          <span>© {new Date().getFullYear()} {profile.name}. Dibuat dengan Next.js.</span>
          <Link
            href="/admin/login"
            aria-label="Admin"
            title="Admin"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[#888]/40 transition hover:text-[#1a1a1a]"
          >
            <Lock size={11} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
