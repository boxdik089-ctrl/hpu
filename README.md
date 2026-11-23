# HPU (Herbal Pelangsing Ultimate) — Landing Page Resmi

Landing page modern dan responsif untuk produk **HPU (Herbal Pelangsing Ultimate)**, dibangun menggunakan **Next.js 16 (App Router)**, **Tailwind CSS v4**, dan animasi interaktif **Motion**.

---

## 📂 Struktur Layout & Komponen Proyek

Seluruh tampilan layout website ini berada di dalam folder `src/`:

```text
src/
├── app/
│   ├── layout.tsx         # [LAYOUT UTAMA] Mengatur font Poppins, metadata SEO, dan wrapper halaman
│   ├── page.tsx           # [HALAMAN UTAMA] Menyusun urutan seluruh section landing page
│   └── globals.css        # Konfigurasi Tailwind CSS v4, tema warna pink, dan animasi
├── components/
│   └── hpu/               # [KOMPONEN LAYOUT SECTION]
│       ├── Navbar.tsx             # Header sticky & scroll progress bar
│       ├── Hero.tsx               # Headline utama & tombol CTA
│       ├── AboutProduct.tsx       # Foto resmi produk & spesifikasi
│       ├── Certificates.tsx       # Dokumen Izin BPOM RI & Halal MUI (dengan modal zoom)
│       ├── Benefits.tsx           # 7 Manfaat utama HPU
│       ├── Testimonials.tsx       # Galeri foto testimoni asli pelanggan (dengan modal zoom)
│       ├── Dosage.tsx             # Aturan minum & pantangan konsumsi
│       ├── Footer.tsx             # Kontak WhatsApp, Facebook, dan Shopee
│       └── FloatingWhatsApp.tsx   # Tombol WhatsApp melayang di pojok kanan bawah
├── config/
│   └── site.ts            # Data kontak, link Shopee, nomor WhatsApp, dan teks produk
└── public/
    ├── certificates/      # Foto dokumen izin resmi BPOM & sertifikat Halal MUI
    ├── images/            # Foto kemasan botol resmi HPU
    └── testimonials/      # Foto testimoni pelanggan asli
```

---

## 🚀 Cara Menjalankan di Lokal

1. **Install dependensi:**
   ```bash
   npm install
   ```

2. **Jalankan development server:**
   ```bash
   npm run dev
   ```

3. Buka browser di **`http://localhost:3001`** (atau port yang aktif).

---

## 🌐 Deployment (Hosting)
Proyek ini otomatis terhubung dan ter-deploy secara live melalui **Vercel** setiap kali ada commit/push ke branch `main`.
