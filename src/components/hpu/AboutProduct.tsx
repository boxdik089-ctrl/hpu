"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const productSpecs = [
  { label: "Nama Produk", value: "HPU (Herbal Pelangsing Ultimate)" },
  { label: "Kategori", value: "Jamu Herbal Tradisional" },
  { label: "Nomor BPOM", value: "POM TR253007261" },
  { label: "Ketetapan Halal", value: "LPPOM-0013023793012 (MUI)" },
  { label: "Isi Kemasan", value: "30 Kapsul @ 500 mg (1 Bulan)" },
  { label: "Konsumsi", value: "1 Kapsul / Hari" },
];

const pillars = [
  {
    num: "01",
    title: "Terdaftar Resmi BPOM RI",
    desc: "Memiliki izin edar resmi POM TR253007261 dari Direktorat Registrasi Obat Tradisional BPOM.",
  },
  {
    num: "02",
    title: "100% Sertifikasi Halal MUI",
    desc: "Diracik dari bahan herbal alami yang telah melalui pemeriksaan LPH LPPOM MUI.",
  },
  {
    num: "03",
    title: "Nyaman Tanpa Efek Samping",
    desc: "Tidak memicu jantung berdebar, tidak membuat lemas, dan bebas rasa mulas atau diare berlebihan.",
  },
  {
    num: "04",
    title: "Praktis untuk Keseharian",
    desc: "Cukup 1 kapsul setiap pagi. Satu botol berisi 30 kapsul untuk pemakaian rutin selama 1 bulan penuh.",
  },
];

export function AboutProduct() {
  return (
    <section
      id="tentang"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FDF4F6] border-b border-[#F3DCE4]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Intro + Specification Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9D174D]">
              Tentang HPU
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2D1221] leading-tight mt-2 mb-4">
              Diracik alami untuk{" "}
              <span className="italic font-normal text-[#BE185D]">
                hasil yang nyata.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#5A3649] leading-relaxed mb-8">
              HPU diformulasikan dari rempah-rempah herbal pilihan dalam bentuk
              kapsul praktis untuk membantu mengurangi lemak tubuh secara
              bertahap, tanpa diet menyiksa maupun olahraga berat.
            </p>

            {/* Apothecary-style Specification Dossier Card */}
            <div className="bg-[#FFFBF9] rounded-2xl border border-[#F0D3DF] p-6 shadow-[0_12px_30px_-15px_rgba(74,14,46,0.12)]">
              <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#F3DCE4]">
                <span className="font-serif text-base font-semibold text-[#4A0E2E]">
                  Spesifikasi Produk
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1F6E43] bg-[#EFF8F3] px-2.5 py-0.5 rounded-full">
                  Original
                </span>
              </div>

              <dl className="divide-y divide-[#F6E4EB]">
                {productSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex items-baseline justify-between gap-4 text-xs sm:text-sm"
                  >
                    <dt className="text-[#7A5267] shrink-0">{spec.label}</dt>
                    <dd className="font-semibold text-[#2D1221] text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="pt-4 mt-2 border-t border-[#F3DCE4]">
                <a
                  href="#legalitas"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE185D] hover:text-[#4A0E2E] transition-colors cursor-pointer"
                >
                  <span>Lihat salinan surat izin BPOM &amp; Halal MUI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Numbered Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bg-[#FFFBF9] rounded-2xl p-6 sm:p-7 border border-[#F0D3DF] hover:border-[#D6336C] transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif italic text-3xl text-[#E06396] block mb-4">
                    {item.num}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#2D1221] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5A3649] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
