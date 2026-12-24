import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { getContent } from "@/lib/content";
import { CertificatesClient } from "./CertificatesClient";

export const instant = false;

export default async function CertificatesPage() {
  const { certificates, profile } = await getContent();
  return (
    <div className="min-h-full bg-[#08142c] text-[#eaf0ff]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8">
        <Reveal>
          <span className="section-label">Sertifikat</span>
          <h1 className="heading mt-4 text-4xl font-800 text-white sm:text-5xl">Sertifikat & pencapaian</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#a9b7d6]">
            Koleksi sertifikat pembelajaran dan pencapaian yang saya kumpulkan sebagai bukti perkembangan skill.
          </p>
        </Reveal>
        <CertificatesClient certificates={certificates} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}

