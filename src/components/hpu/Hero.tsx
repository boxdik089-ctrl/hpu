"use client";

import React from "react";
import Image from "next/image";
import { hpuConfig } from "@/config/site";
import { motion } from "motion/react";
import { ArrowUpRight, ShieldCheck, Leaf, ShoppingBag } from "lucide-react";

const marqueeItems = [
  "BPOM TR253007261",
  "100% Halal MUI",
  "Jamu Herbal Alami",
  "Tanpa Olahraga Berat",
  "Bebas Diare",
  "Aman untuk Ibu Menyusui",
  "Isi 30 Kapsul @500mg",
];

export function Hero() {
  return (
    <section id="hero" className="relative bg-[#FFFBF9] pt-24 sm:pt-28 lg:pt-32">
      {/* Main Editorial Split Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="h-[1px] w-8 bg-[#BE185D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9D174D]">
                Herbal Pelangsing Ultimate
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.1] tracking-[-0.02em] text-[#2D1221] mb-6"
            >
              Turun{" "}
              <span className="italic font-normal text-[#BE185D]">
                1–5 kg dalam 1 botol,
              </span>{" "}
              <br className="hidden sm:block" />
              tanpa olahraga.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: "easeOut" }}
              className="text-base sm:text-lg text-[#5A3649] leading-relaxed max-w-xl mb-8"
            >
              Jamu herbal alami berbentuk kapsul untuk membantu meluruhkan lemak
              tubuh secara nyaman — terdaftar resmi di BPOM RI dan bersertifikat
              Halal MUI.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-3.5 mb-10"
            >
              <motion.a
                href={hpuConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 bg-[#4A0E2E] hover:bg-[#7A123E] text-[#FFFBF9] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-[0_12px_28px_-8px_rgba(74,14,46,0.45)] transition-colors duration-200 cursor-pointer"
              >
                <span>Pesan Sekarang</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>

              {hpuConfig.contact.shopeeUrl && (
                <motion.a
                  href={hpuConfig.contact.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#FDF4F6] text-[#4A0E2E] border border-[#EBC0D1] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full transition-colors duration-200 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#EE4D2D]" />
                  <span>Order di Shopee</span>
                </motion.a>
              )}
            </motion.div>

            {/* Editorial Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="pt-6 border-t border-[#F3DCE4] grid grid-cols-3 gap-4 max-w-lg"
            >
              <div>
                <div className="flex items-center gap-1.5 text-[#1F6E43] text-xs font-semibold mb-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Resmi BPOM</span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#2D1221] font-mono">
                  TR253007261
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[#1F6E43] text-xs font-semibold mb-0.5">
                  <Leaf className="w-3.5 h-3.5 shrink-0" />
                  <span>Sertifikasi</span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#2D1221]">
                  100% Halal MUI
                </p>
              </div>
              <div>
                <div className="text-[#9D174D] text-xs font-semibold mb-0.5">
                  Kemasan
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#2D1221]">
                  30 Kapsul Herbal
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Editorial Product Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-none">
              {/* Decorative Offset Hairline Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 sm:-inset-3.5 rounded-t-[160px] sm:rounded-t-[200px] rounded-b-3xl border border-[#EBC0D1] pointer-events-none"
              />

              {/* Arched Editorial Image Showcase */}
              <div className="relative rounded-t-[150px] sm:rounded-t-[190px] rounded-b-2xl overflow-hidden bg-[#FDF4F6] aspect-[4/5] shadow-[0_24px_60px_-20px_rgba(74,14,46,0.22)]">
                <Image
                  src="/images/hpu-product.jpg"
                  alt="HPU - Herbal Pelangsing Ultimate BPOM RI"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 90vw, 440px"
                  priority
                />
              </div>

              {/* Quiet Editorial Caption Tag */}
              <a
                href="#legalitas"
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#FFFBF9] border border-[#EBC0D1] shadow-md rounded-full px-4 py-1.5 flex items-center gap-2 whitespace-nowrap text-xs font-medium text-[#4A0E2E] hover:border-[#BE185D] transition-colors cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-[#1F6E43]" />
                <span>Teruji Resmi BPOM &amp; Halal MUI</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Rich Deep Burgundy Editorial Ticker Bar */}
      <div className="bg-[#4A0E2E] text-[#FFFBF9] py-3.5 overflow-hidden border-y border-[#6B1843]">
        <div className="animate-marquee flex items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {marqueeItems.map((item, idx) => (
                <div
                  key={`${dup}-${idx}`}
                  className="flex items-center gap-6 px-6 text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#FCE7F0]"
                >
                  <span>{item}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E06396]" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
