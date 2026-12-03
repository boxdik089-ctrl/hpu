"use client";

import React from "react";
import { hpuConfig } from "@/config/site";
import { motion } from "motion/react";
import { Check, ArrowUpRight } from "lucide-react";

export function Benefits() {
  const [featuredBenefit, ...otherBenefits] = hpuConfig.benefits;

  return (
    <section
      id="manfaat"
      className="bg-[#FDF4F6] py-16 sm:py-24 px-4 sm:px-6 border-b border-[#F3DCE4]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9D174D]">
            7 Khasiat Utama
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2D1221] mt-2">
            Manfaat{" "}
            <span className="italic font-normal text-[#BE185D]">
              HPU Ultimate
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#5A3649] mt-3 leading-relaxed">
            Bekerja alami membantu tubuh terasa lebih ringan, proporsional, dan
            tetap bugar sepanjang hari.
          </p>
        </motion.div>

        {/* Balanced Editorial Grid: 1 Featured Dark Card + 6 Clean Cream Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Featured Card #01 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-[#4A0E2E] text-[#FFFBF9] rounded-3xl p-7 sm:p-9 flex flex-col justify-between shadow-[0_20px_50px_-20px_rgba(74,14,46,0.45)]"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-serif italic text-4xl text-[#EE9bbd]">
                  01
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#FCE7F0]/80 border border-[#FCE7F0]/25 px-3 py-1 rounded-full">
                  Fokus Utama
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug mb-4">
                {featuredBenefit}
              </h3>
              <p className="text-sm text-[#FCE7F0]/80 leading-relaxed">
                Membantu mengoptimalkan metabolisme tubuh agar pembakaran lemak
                berjalan lebih efektif meski di tengah aktivitas harian yang
                padat.
              </p>
            </div>

            <div className="pt-8 mt-8 border-t border-white/15">
              <a
                href={hpuConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFFBF9] hover:text-[#F7C9DC] transition-colors cursor-pointer"
              >
                <span>Konsultasi Gratis via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Remaining 6 Benefits in a Perfectly Balanced 2x3 Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherBenefits.map((benefit, index) => {
              const num = String(index + 2).padStart(2, "0");
              return (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="bg-[#FFFBF9] rounded-2xl p-5 sm:p-6 border border-[#F0D3DF] hover:border-[#BE185D] transition-colors duration-200 flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif italic text-xl text-[#D6336C]">
                      {num}
                    </span>
                    <span className="w-6 h-6 rounded-full bg-[#FDF4F6] border border-[#F3DCE4] text-[#BE185D] flex items-center justify-center group-hover:bg-[#BE185D] group-hover:text-white group-hover:border-[#BE185D] transition-colors duration-200">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                  </div>
                  <p className="font-medium text-base text-[#2D1221] leading-snug">
                    {benefit}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
