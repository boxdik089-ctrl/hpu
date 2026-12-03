import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "HPU — Herbal Pelangsing Ultimate | BPOM & Halal MUI",
  description:
    "Menurunkan berat badan 1-5 kg dalam 1 botol tanpa olahraga. Jamu herbal alami terdaftar resmi BPOM TR253007261 & Halal MUI.",
  keywords: [
    "HPU",
    "Herbal Pelangsing Ultimate",
    "pelangsing herbal",
    "diet tanpa olahraga",
    "penurun berat badan alami",
    "POM TR253007261",
  ],
  authors: [{ name: "Herbal Pelangsing Ultimate" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="bg-[#FFFBF9] text-[#2D1221] antialiased font-sans relative selection:bg-rose-200 selection:text-[#4A0E2E] min-h-screen flex flex-col overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
