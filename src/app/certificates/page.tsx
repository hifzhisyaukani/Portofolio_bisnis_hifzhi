import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getContent } from "@/lib/content";
import { CertificatesClient } from "./CertificatesClient";

export const instant = false;

export default async function CertificatesPage() {
  const { certificates, profile } = await getContent();
  return (
    <div className="page-wrap">
      <Navbar profile={profile} />
      <main className="mx-auto max-w-7xl px-5 pb-28 pt-14 sm:px-8 sm:pt-20">
        <div className="max-w-3xl">
          <span className="section-label">Sertifikat</span>
          <h1 className="heading mt-5 text-4xl font-800 tracking-tight text-[#1a1a1a] sm:text-6xl">
            Sertifikat & pencapaian.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#666]">
            Koleksi sertifikat pembelajaran dan pencapaian yang saya kumpulkan sebagai bukti perkembangan skill.
          </p>
        </div>
        <CertificatesClient certificates={certificates} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
