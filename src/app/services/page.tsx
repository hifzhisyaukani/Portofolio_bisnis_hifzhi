import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check, Clock3 } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Jasa Pengembangan Website | Hifzhi",
  description: "Layanan pembuatan website company profile, landing page, dan portfolio personal.",
};

export const instant = false;

export default async function ServicesPage() {
  const { profile, services } = await getContent();
  const activeServices = services.filter((service) => service.active);

  return (
    <div className="page-wrap">
      <Navbar profile={profile} />
      <main className="mx-auto max-w-7xl px-5 pb-28 pt-14 sm:px-8 sm:pt-20">
        <div className="max-w-3xl">
          <span className="section-label">Jasa Freelance</span>
          <h1 className="heading mt-5 text-4xl font-800 tracking-tight text-[#1a1a1a] sm:text-6xl">
            Website yang siap membantu bisnismu tumbuh.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#666]">
            Pilih paket sesuai kebutuhan, atau diskusikan solusi custom untuk proyek yang lebih spesifik.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {activeServices.map((service) => (
            <article key={service.id} className={`soft-card relative flex h-full flex-col rounded-3xl p-7 ${service.popular ? "border-[#e85d4a]/40" : ""}`}>
              {service.popular && (
                <span className="absolute right-5 top-5 rounded-full bg-[#e85d4a] px-3 py-1 text-[11px] font-800 text-white">
                  POPULER
                </span>
              )}
              <h2 className="pr-20 font-display text-2xl font-800 tracking-tight text-[#1a1a1a]">{service.title}</h2>
              <p className="mt-4 min-h-[84px] text-sm leading-7 text-[#666]">{service.shortDescription}</p>
              <div className="mt-6">
                <p className="text-xs font-700 uppercase tracking-[0.14em] text-[#999]">Mulai dari</p>
                <p className="mt-1 font-display text-2xl font-800 text-[#1a1a1a]">{service.startingPrice}</p>
              </div>
              <div className="mt-5 flex items-center gap-2 text-sm text-[#666]">
                <Clock3 size={16} /> Estimasi {service.deliveryTime}
              </div>
              <ul className="mt-6 space-y-3">
                {service.features.slice(0, 5).map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-[#555]">
                    <Check size={16} className="mt-0.5 shrink-0 text-[#e85d4a]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href={`/services/${service.slug}`} className="btn-primary mt-8 justify-center">
                Lihat Detail <ArrowRight size={17} />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-black/10 bg-[#1a1a1a] p-8 text-center text-white sm:p-10">
          <h2 className="heading text-3xl font-800">Butuh solusi yang berbeda?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/70">
            Ceritakan kebutuhanmu. Saya akan bantu menentukan scope, estimasi waktu, dan solusi yang paling sesuai.
          </p>
          <Link href="/contact?service=Custom%20%2F%20Aplikasi" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-800 text-[#1a1a1a]">
            Diskusikan Proyek <ArrowRight size={17} />
          </Link>
        </div>
      </main>
      <Footer profile={profile} />
    </div>
  );
}
