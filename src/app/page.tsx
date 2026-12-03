import { HpuNavbar } from "@/components/hpu/Navbar";
import { Hero } from "@/components/hpu/Hero";
import { AboutProduct } from "@/components/hpu/AboutProduct";
import { Certificates } from "@/components/hpu/Certificates";
import { Benefits } from "@/components/hpu/Benefits";
import { Testimonials } from "@/components/hpu/Testimonials";
import { Dosage } from "@/components/hpu/Dosage";
import { HpuFooter } from "@/components/hpu/Footer";
import { FloatingWhatsApp } from "@/components/hpu/FloatingWhatsApp";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF9] text-[#2D1221] font-sans">
      <HpuNavbar />

      <main className="flex-1">
        <Hero />
        <AboutProduct />
        <Certificates />
        <Benefits />
        <Testimonials />
        <Dosage />
      </main>

      <HpuFooter />
      <FloatingWhatsApp />
    </div>
  );
}
