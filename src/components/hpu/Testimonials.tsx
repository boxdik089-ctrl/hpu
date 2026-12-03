"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TestimonialPhoto {
  id: number;
  image: string;
  alt: string;
}

const customerPhotos: TestimonialPhoto[] = [
  { id: 1, image: "/testimonials/testi-1.jpg", alt: "Testimoni HPU 1" },
  { id: 2, image: "/testimonials/testi-2.jpg", alt: "Testimoni HPU 2" },
  { id: 3, image: "/testimonials/testi-3.jpg", alt: "Testimoni HPU 3" },
  { id: 4, image: "/testimonials/testi-4.jpg", alt: "Testimoni HPU 4" },
  { id: 5, image: "/testimonials/testi-5.jpg", alt: "Testimoni HPU 5" },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + customerPhotos.length) % customerPhotos.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % customerPhotos.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, handlePrev, handleNext]);

  const activePhoto = activeIndex !== null ? customerPhotos[activeIndex] : null;

  return (
    <section
      id="testimoni"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FFFBF9] border-b border-[#F3DCE4]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9D174D]">
              Bukti Nyata
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2D1221] mt-2">
              Testimoni{" "}
              <span className="italic font-normal text-[#BE185D]">
                Pelanggan HPU
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#5A3649] max-w-md leading-relaxed">
            Dokumentasi asli dari konsumen HPU Ultimate tanpa rekayasa. Klik
            foto mana saja untuk melihat lebih dekat.
          </p>
        </motion.div>

        {/* Editorial Lookbook Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {customerPhotos.map((item, idx) => (
            <motion.button
              type="button"
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setActiveIndex(idx)}
              className="text-left bg-white rounded-2xl overflow-hidden border border-[#F0D3DF] hover:border-[#BE185D] shadow-[0_10px_28px_-18px_rgba(74,14,46,0.2)] cursor-pointer group transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D]"
              aria-label={`Lihat ${item.alt}`}
            >
              {/* Clean Uncropped Photo Container */}
              <div className="relative w-full aspect-[9/14] bg-[#1B1016] flex items-center justify-center overflow-hidden">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover blur-sm opacity-20 scale-110 pointer-events-none"
                  aria-hidden="true"
                />

                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-contain relative z-10 transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />

                <div className="absolute inset-0 bg-[#2D1221]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20 flex items-center justify-center">
                  <span className="text-xs font-semibold text-[#FFFBF9] bg-[#4A0E2E]/90 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5" />
                    Perbesar
                  </span>
                </div>
              </div>

              {/* Minimal Editorial Index Footer */}
              <div className="px-3.5 py-2.5 flex items-center justify-between text-[11px] text-[#7A5267] bg-[#FFFBF9] border-t border-[#F6E4EB]">
                <span className="font-mono font-semibold text-[#9D174D]">
                  {String(idx + 1).padStart(2, "0")} / 05
                </span>
                <span className="group-hover:text-[#BE185D] transition-colors">
                  Lihat →
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Prev/Next Gallery Navigation */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#1B0913]/90 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
          >
            {/* Prev Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="hidden sm:flex absolute left-4 lg:left-8 z-30 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 items-center justify-center transition-colors cursor-pointer"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative bg-[#12080D] rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-white/15"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Bar */}
              <div className="px-4 py-3 flex items-center justify-between border-b border-white/10 text-xs text-[#FCE7F0]">
                <span className="font-mono">
                  Foto {activeIndex + 1} dari {customerPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Tutup foto"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Photo */}
              <div className="relative w-full h-[70vh] flex items-center justify-center p-2">
                <Image
                  src={activePhoto.image}
                  alt={activePhoto.alt}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Mobile Prev/Next Controls */}
              <div className="sm:hidden px-4 py-3 border-t border-white/10 flex items-center justify-between text-xs text-white">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  Berikutnya
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="hidden sm:flex absolute right-4 lg:right-8 z-30 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 items-center justify-center transition-colors cursor-pointer"
              aria-label="Foto berikutnya"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
