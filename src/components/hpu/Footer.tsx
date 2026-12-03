"use client";

import React from "react";
import { hpuConfig } from "@/config/site";
import { motion } from "motion/react";
import { ArrowUpRight, ShoppingBag, Leaf } from "lucide-react";

export function HpuFooter() {
  return (
    <footer id="kontak" className="bg-[#FFFBF9] border-t border-[#F3DCE4]">
      {/* Closing Editorial Call-to-Action Band */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="bg-[#FDF4F6] border border-[#F0D3DF] rounded-3xl p-8 sm:p-12 lg:p-14 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9D174D]">
            Pemesanan Resmi
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#2D1221] leading-tight mt-2.5 mb-4 max-w-2xl mx-auto">
            Siap mulai langkah menuju{" "}
            <span className="italic font-normal text-[#BE185D]">
              tubuh ideal Anda?
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#5A3649] max-w-xl mx-auto mb-8 leading-relaxed">
            Konsultasikan kebutuhan Anda langsung dengan admin kami via WhatsApp
            atau pesan produk asli langsung di toko resmi Shopee.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={hpuConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#4A0E2E] hover:bg-[#7A123E] text-[#FFFBF9] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-[0_12px_28px_-8px_rgba(74,14,46,0.4)] transition-colors duration-200 cursor-pointer"
            >
              <span>Pesan via WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {hpuConfig.contact.shopeeUrl && (
              <a
                href={hpuConfig.contact.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#FFFBF9] text-[#4A0E2E] border border-[#EBC0D1] hover:border-[#BE185D] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full transition-colors duration-200 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#EE4D2D]" />
                <span>{hpuConfig.contact.shopeeName}</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Contact Channels & Copyright */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 pt-4">
        <div className="pt-8 border-t border-[#F3DCE4] flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-[#4A0E2E] text-[#FFFBF9] flex items-center justify-center">
              <Leaf className="w-4 h-4 text-[#D7EFE2]" />
            </span>
            <span className="font-serif font-bold text-lg text-[#4A0E2E]">
              HPU{" "}
              <span className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#9D174D]">
                Ultimate
              </span>
            </span>
          </div>

          {/* Direct Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-sm font-medium text-[#5A3649]">
            <a
              href={hpuConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#1F6E43] transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4 text-[#1F6E43] fill-current shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              <span>{hpuConfig.contact.phone}</span>
            </a>

            <a
              href={hpuConfig.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-blue-700 transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4 text-blue-600 fill-current shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>{hpuConfig.contact.facebookName}</span>
            </a>

            {hpuConfig.contact.shopeeUrl && (
              <a
                href={hpuConfig.contact.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#EE4D2D] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#EE4D2D] shrink-0" />
                <span>{hpuConfig.contact.shopeeName}</span>
              </a>
            )}
          </div>
        </div>

        <p className="text-center md:text-left text-xs text-[#7A5267] mt-6">
          &copy; 2026 {hpuConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
