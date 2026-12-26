"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import type { Certificate } from "@/lib/types";

const img = (s: string) => encodeURI(s);

export function CertificatesClient({ certificates }: { certificates: Certificate[] }) {
  const [active, setActive] = useState("Semua");
  const [selected, setSelected] = useState<Certificate | null>(null);

  const categories = useMemo(() => ["Semua", ...Array.from(new Set(certificates.map((c) => c.category)))], [certificates]);
  const filtered = active === "Semua" ? certificates : certificates.filter((c) => c.category === active);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full px-4 py-2 text-sm font-600 transition ${
              active === cat
                ? "bg-[#1a1a1a] text-white"
                : "border border-black/10 bg-white text-[#555] hover:border-black/30 hover:text-[#1a1a1a]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-[#888]">Menampilkan {filtered.length} sertifikat</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelected(c)}
            className="soft-card group overflow-hidden rounded-2xl text-left"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#eceae6]">
              <Image
                src={img(c.image)}
                alt={c.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
                sizes="(max-width:768px) 100vw, 33vw"
              />
            </div>
            <div className="p-5">
              <p className="text-[11px] font-700 tracking-[0.12em] text-[#e85d4a] uppercase">{c.issuer}</p>
              <h3 className="mt-2 font-display text-base font-700 leading-7 text-[#1a1a1a]">{c.title}</h3>
              <span className="mt-3 inline-block rounded-full border border-black/10 px-3 py-1 text-[11px] text-[#666]">{c.category}</span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/40 p-5 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="max-h-[90vh] w-full max-w-5xl overflow-auto rounded-2xl border border-black/10 bg-[#f5f2ee] p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-start justify-between gap-4 px-2">
              <div>
                <p className="text-xs font-700 tracking-[0.12em] text-[#e85d4a] uppercase">{selected.issuer}</p>
                <h3 className="mt-1 font-display text-xl font-700 text-[#1a1a1a]">{selected.title}</h3>
              </div>
              <button onClick={() => setSelected(null)} className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-2 text-sm font-600 text-[#333] hover:border-black/30">
                <X size={16} /> Tutup
              </button>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
              <Image src={img(selected.image)} alt={selected.title} fill className="object-contain" sizes="100vw" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
