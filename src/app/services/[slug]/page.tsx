import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock3 } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getContent } from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { services } = await getContent();
  const service = services.find((item) => item.slug === slug && item.active);
  return {
    title: service ? `${service.title} | Jasa Hifzhi` : "Layanan Tidak Ditemukan",
    description: service?.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const { profile, services } = await getContent();
  const service = services.find((item) => item.slug === slug && item.active);
  if (!service) notFound();

  return (
    <div className="page-wrap">
      <Navbar profile={profile} />
      <main className="mx-auto max-w-6xl px-5 pb-28 pt-14 sm:px-8 sm:pt-20">
        <Link href="/services" className="inline-flex items-center gap-2 text-sm font-700 text-[#666] hover:text-[#1a1a1a]">
          <ArrowLeft size={16} /> Semua layanan
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <section>
            <span className="section-label">Jasa Freelance</span>
            <h1 className="heading mt-5 text-4xl font-800 tracking-tight text-[#1a1a1a] sm:text-6xl">{service.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#666]">{service.description}</p>

            <div className="mt-10">
              <h2 className="font-display text-2xl font-800 text-[#1a1a1a]">Yang akan kamu dapatkan</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <div key={feature} className="soft-card flex items-start gap-3 rounded-2xl p-4">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e85d4a] text-white">
                      <Check size={14} />
                    </span>
                    <span className="text-sm leading-6 text-[#555]">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {service.faqs.length > 0 && (
              <div className="mt-12">
                <h2 className="font-display text-2xl font-800 text-[#1a1a1a]">Pertanyaan umum</h2>
                <div className="mt-5 space-y-3">
                  {service.faqs.map((faq) => (
                    <details key={faq.question} className="soft-card rounded-2xl px-5 py-4">
                      <summary className="cursor-pointer font-700 text-[#1a1a1a]">{faq.question}</summary>
                      <p className="mt-3 text-sm leading-7 text-[#666]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </section>

          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="soft-card rounded-3xl p-7">
              <p className="text-xs font-800 uppercase tracking-[0.14em] text-[#999]">Investasi mulai dari</p>
              <p className="mt-2 font-display text-3xl font-800 text-[#1a1a1a]">{service.startingPrice}</p>
              <div className="mt-5 flex items-center gap-2 border-t border-black/10 pt-5 text-sm text-[#666]">
                <Clock3 size={17} /> Estimasi pengerjaan {service.deliveryTime}
              </div>
              <Link href={`/contact?service=${encodeURIComponent(service.title)}`} className="btn-primary mt-6 w-full justify-center">
                Ajukan Paket Ini <ArrowRight size={17} />
              </Link>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="btn-outline mt-3 w-full justify-center">
                Chat WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </main>
      <Footer profile={profile} />
    </div>
  );
}
