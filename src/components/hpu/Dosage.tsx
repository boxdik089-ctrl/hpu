"use client";

import React from "react";
import { motion } from "motion/react";
import { Clock, AlertTriangle, Ban } from "lucide-react";

const dosageCards = [
  {
    num: "01",
    audience: "Untuk Pemula",
    dose: "1",
    unit: "Kapsul / Hari",
    timing: "Diminum 30 menit sebelum makan pagi dengan air putih hangat.",
  },
  {
    num: "02",
    audience: "Ibu Menyusui",
    dose: "1",
    unit: "Kapsul / Hari",
    timing: "Diminum setelah makan pagi dengan air putih hangat.",
  },
];

const pantanganList = [
  "Minuman Dingin / Es",
  "Kopi & Kafein",
  "Minuman Bersoda",
  "Buah Durian",
  "Air Kelapa",
  "Makanan & Minuman Manis",
];

export function Dosage() {
  return (
    <section
      id="aturan-minum"
      className="bg-[#4A0E2E] text-[#FFFBF9] py-16 sm:py-24 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EE9BBD]">
            Panduan Konsumsi
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FFFBF9] mt-2">
            Aturan Minum{" "}
            <span className="italic font-normal text-[#F7C9DC]">
              &amp; Dosis
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#FCE7F0]/80 mt-3 leading-relaxed">
            Ikuti jadwal konsumsi berikut secara teratur agar penyerapan herbal
            bekerja maksimal.
          </p>
        </motion.div>

        {/* 2 Editorial Ritual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {dosageCards.map((card, idx) => (
            <motion.div
              key={card.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-[#FFFBF9] text-[#2D1221] rounded-3xl p-7 sm:p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif italic text-2xl text-[#D6336C]">
                    {card.num}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9D174D] bg-[#FDF4F6] border border-[#F3DCE4] px-3 py-1 rounded-full">
                    Dosis Harian
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#2D1221] mb-4">
                  {card.audience}
                </h3>

                <div className="flex items-baseline gap-2.5 pb-5 mb-5 border-b border-[#F3DCE4]">
                  <span className="font-serif text-5xl font-bold text-[#BE185D] leading-none">
                    {card.dose}
                  </span>
                  <span className="text-base font-semibold text-[#5A3649]">
                    {card.unit}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-sm text-[#5A3649] leading-relaxed">
                <Clock className="w-4 h-4 text-[#BE185D] shrink-0 mt-0.5" />
                <p>{card.timing}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pantangan Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-[#360921] border border-[#7A2450] rounded-3xl p-6 sm:p-8"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <AlertTriangle className="w-5 h-5 text-[#F7C9DC] shrink-0" />
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FFFBF9]">
              Pantangan Khusus Selama Konsumsi
            </h3>
          </div>

          <p className="text-sm text-[#FCE7F0]/80 leading-relaxed mb-6">
            Selama mengonsumsi HPU,{" "}
            <strong className="text-[#FFFBF9] underline decoration-[#E06396] underline-offset-4">
              hindari sepenuhnya
            </strong>{" "}
            makanan dan minuman di bawah ini agar hasil penurunan berat badan
            tidak terhambat:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {pantanganList.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 bg-[#4A0E2E]/80 border border-[#6E1E47] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#FCE7F0]"
              >
                <Ban className="w-3.5 h-3.5 text-[#EE9BBD] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
