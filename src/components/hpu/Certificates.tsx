"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, ZoomIn, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CertificateDoc {
  id: string;
  tag: string;
  title: string;
  institution: string;
  docNumber: string;
  image: string;
  aspect: "portrait" | "landscape";
}

const certificateList: CertificateDoc[] = [
  {
    id: "halal-mui",
    tag: "Sertifikasi Halal",
    title: "Ketetapan Halal MUI",
    institution: "Majelis Ulama Indonesia (LPPOM MUI)",
    docNumber: "No. LPPOM-0013023793012",
    image: "/certificates/sertifikat-halal-mui.jpg",
    aspect: "portrait",
  },
  {
    id: "bpom-ri",
    tag: "Izin Edar Resmi",
    title: "Surat Keputusan BPOM RI",
    institution: "Badan Pengawas Obat dan Makanan RI",
    docNumber: "POM TR253007261",
    image: "/certificates/izin-resmi-bpom.jpg",
    aspect: "landscape",
  },
];

export function Certificates() {
  const [selectedDoc, setSelectedDoc] = useState<CertificateDoc | null>(null);

  useEffect(() => {
    if (!selectedDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDoc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDoc]);

  return (
    <section
      id="legalitas"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FFFBF9] border-b border-[#F3DCE4]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1F6E43] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Legalitas &amp; Keamanan
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2D1221] mt-2">
              Dokumen{" "}
              <span className="italic font-normal text-[#BE185D]">
                Resmi Terdaftar
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#5A3649] max-w-md leading-relaxed">
            Setiap kapsul HPU telah melewati uji kelayakan dan mengantongi izin
            edar <strong>BPOM RI</strong> serta ketetapan{" "}
            <strong>Halal MUI</strong>. Klik dokumen untuk membaca secara jelas.
          </p>
        </motion.div>

        {/* Gallery Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {certificateList.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-[#F0D3DF] hover:border-[#D6336C] transition-colors duration-200 flex flex-col justify-between shadow-[0_12px_32px_-20px_rgba(74,14,46,0.16)]"
            >
              <div>
                {/* Document Frame */}
                <button
                  type="button"
                  onClick={() => setSelectedDoc(doc)}
                  className="relative w-full h-72 sm:h-80 rounded-xl overflow-hidden bg-[#F7EFF2] border border-[#EED9E2] cursor-pointer mb-5 flex items-center justify-center p-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D]"
                  aria-label={`Perbesar ${doc.title}`}
                >
                  <div className="relative max-w-full max-h-full bg-white rounded-md shadow-md border border-slate-200/80 overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.02]">
                    <Image
                      src={doc.image}
                      alt={doc.title}
                      width={doc.aspect === "landscape" ? 520 : 360}
                      height={doc.aspect === "landscape" ? 375 : 540}
                      className="w-auto h-auto max-h-64 sm:max-h-72 max-w-full object-contain"
                      sizes="(max-width: 768px) 100vw, 500px"
                    />
                  </div>

                  <div className="absolute inset-0 bg-[#2D1221]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <span className="text-xs font-semibold text-[#FFFBF9] bg-[#4A0E2E] px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5">
                      <ZoomIn className="w-3.5 h-3.5" />
                      Perbesar Dokumen
                    </span>
                  </div>
                </button>

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F6E43]">
                      {doc.tag}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#2D1221] mt-0.5">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-[#7A5267] mt-1">
                      {doc.institution}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#9D174D] bg-[#FDF4F6] border border-[#F3DCE4] px-2.5 py-1 rounded-lg shrink-0">
                    {doc.docNumber}
                  </span>
                </div>
              </div>

              <div className="pt-4 mt-5 border-t border-[#F6E4EB] flex items-center justify-between">
                <span className="text-xs text-[#1F6E43] font-medium">
                  Dokumen Asli Terverifikasi
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(doc)}
                  className="text-xs font-semibold text-[#4A0E2E] hover:text-[#BE185D] transition-colors cursor-pointer"
                >
                  Buka Surat Lengkap →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#2D1221]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
            onClick={() => setSelectedDoc(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedDoc.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="bg-[#FFFBF9] rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-[#F0D3DF]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-4 border-b border-[#F3DCE4] flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-semibold text-base sm:text-lg text-[#2D1221]">
                    {selectedDoc.title}
                  </h3>
                  <p className="text-xs text-[#9D174D] font-mono">
                    {selectedDoc.docNumber}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
                  className="w-8 h-8 rounded-full bg-[#FDF4F6] hover:bg-[#FCE7F0] text-[#4A0E2E] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Tutup pratinjau"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative w-full flex-1 min-h-[50vh] max-h-[72vh] bg-[#F4ECEF] p-3 sm:p-6 overflow-y-auto flex items-center justify-center">
                <div className="relative bg-white shadow-lg rounded-lg p-2 sm:p-4 border border-slate-200 max-w-full">
                  <Image
                    src={selectedDoc.image}
                    alt={selectedDoc.title}
                    width={selectedDoc.aspect === "landscape" ? 650 : 520}
                    height={selectedDoc.aspect === "landscape" ? 470 : 790}
                    className="w-auto h-auto max-h-[60vh] max-w-full object-contain"
                    priority
                  />
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#FFFBF9] border-t border-[#F3DCE4] flex items-center justify-between">
                <span className="text-xs text-[#5A3649]">
                  {selectedDoc.institution}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
                  className="px-4 py-1.5 text-xs font-semibold text-[#FFFBF9] bg-[#4A0E2E] hover:bg-[#7A123E] rounded-full transition-colors cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
