"use client";

import Header from "@/components/ui/header";
import {
  HeroVideoDialogWrapper,
  ToolsMarqueeWrapper,
} from "@/components/modules/landing/client-wrapper";
import Faq from "@/components/modules/landing/Faq";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { Shield, Globe, Users, Bot } from "lucide-react";

const mobileServices = [
  {
    title: "Ebook Panduan Forex",
    description: "Materi terstruktur dari dasar price action hingga manajemen risiko.",
    href: "/services",
    image: "/images/ebook1.webp",
  },
  {
    title: "Daily Market Outlook",
    description: "Analisis teknikal dan fundamental harian untuk pair utama.",
    href: "/daily-outlook",
    image: "/images/outlook.webp",
  },
  {
    title: "Forum Diskusi Trader",
    description: "Ruang diskusi aktif untuk evaluasi setup dan strategi trading.",
    href: "/register",
    image: "/images/diskusi.webp",
  },
];

export default function Page() {
  return (
    <div className="relative w-full bg-[#09090b] text-zinc-50">
      <Header />

      {/* Hero Section: Asymmetric editorial layout */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/trading_dashboard_hero.png"
            alt="Tampilan dashboard trading ArchiTrade"
            fill
            priority
            className="object-cover object-center md:object-right opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/85 to-[#09090b]/60" />
        </div>

        <div className="container relative mx-auto px-4 sm:px-6 max-w-6xl z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08] mb-6">
                Eksekusi Trading Terstruktur dengan{" "}
                <span className="text-appPrimaryText">EA Copytrade</span> dan
                Analisis Harian
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed mb-8">
                ArchiTrade menggabungkan sistem EA otomatis, panduan risiko
                terukur, dan komunitas trader aktif dalam satu platform kerja.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  href="/register"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-12 px-7 text-base font-semibold bg-appPrimary hover:bg-appPrimary/90 text-white rounded-lg transition-colors",
                  )}
                >
                  Daftar Akun Trading
                </Link>
                <Link
                  href="/services"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-12 px-7 text-base font-semibold border-zinc-700 hover:bg-zinc-800/80 text-zinc-100 rounded-lg transition-colors",
                  )}
                >
                  Lihat Layanan EA
                </Link>
              </div>
            </div>

            {/* Structured Capability List (replaces uniform 3-card row) */}
            <div className="lg:col-span-5 bg-[#111116] border border-white/10 rounded-xl p-6 space-y-5">
              <div className="flex items-start gap-4 pb-4 border-b border-white/10">
                <Bot className="w-5 h-5 text-appPrimaryText mt-0.5 shrink-0" />
                <div>
                  <h2 className="text-base font-semibold text-white">
                    EA Copytrade Otomatis
                  </h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Sinkronisasi eksekusi langsung ke akun MT5 dengan manajemen
                    risiko dan dukungan VPS.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pb-4 border-b border-white/10">
                <Globe className="w-5 h-5 text-appPrimaryText mt-0.5 shrink-0" />
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Daily Market Outlook
                  </h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Pemetaan skenario harian untuk pair utama sebelum sesi
                    market aktif.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Users className="w-5 h-5 text-appPrimaryText mt-0.5 shrink-0" />
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Diskusi Komunitas
                  </h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Evaluasi setup dan manajemen modal bersama trader aktif
                    lainnya.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Preview */}
      <section className="py-12 md:py-20 bg-[#09090b]">
        <div className="container mx-auto px-4 max-w-6xl">
          <HeroVideoDialogWrapper />
        </div>
      </section>

      {/* Global Market Coverage (lightweight native grid, zero SVG/JS lag) */}
      <section className="py-16 md:py-24 bg-[#09090b] border-t border-white/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
              Akses Pasar Lintas Sesi
            </h2>
            <p className="text-zinc-400 text-base">
              Mendukung pemantauan sesi Asia, London, hingga New York untuk
              eksekusi yang konsisten.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 rounded-xl bg-[#111116] border border-white/10">
              <p className="text-base font-semibold text-white">Sesi Asia</p>
              <p className="text-sm text-zinc-400 mt-1.5">
                Persiapan level kunci dan pemetaan outlook pagi hari sebelum
                pembukaan Eropa.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#111116] border border-white/10">
              <p className="text-base font-semibold text-white">Sesi London</p>
              <p className="text-sm text-zinc-400 mt-1.5">
                Pemantauan likuiditas dan konfirmasi struktur arah di awal sesi
                Eropa.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#111116] border border-white/10">
              <p className="text-base font-semibold text-white">Sesi New York</p>
              <p className="text-sm text-zinc-400 mt-1.5">
                Eksekusi overlap sesi dengan volatilitas utama dan manajemen
                risiko terukur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Infrastructure Highlights (varied 2-column split) */}
      <section className="py-16 md:py-24 bg-[#0d0d14] border-y border-white/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                Dirancang untuk Keamanan Akun dan Kejelasan Data
              </h2>
              <p className="text-zinc-400 text-base leading-relaxed">
                Setiap akun MT5 terhubung dengan enkripsi kredensial dan
                pemantauan status langganan langsung dari dashboard.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-xl bg-[#111116] border border-white/10">
                <Shield className="w-5 h-5 text-appPrimaryText mb-3" />
                <h3 className="text-base font-bold text-white mb-1.5">
                  Kredensial Terenkripsi
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Data koneksi MT5 disimpan terenkripsi dan hanya digunakan
                  untuk sinkronisasi layanan EA.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-[#111116] border border-white/10">
                <Users className="w-5 h-5 text-appAccent mb-3" />
                <h3 className="text-base font-bold text-white mb-1.5">
                  Pendampingan Komunitas
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Bantuan setup awal, diskusi risk management, dan pusat bantuan
                  terintegrasi di dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Showcase (native scroll, zero Lenis/Framer scroll-jacking) */}
      <section className="py-16 md:py-24 bg-[#09090b]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-2 tracking-tight">
              Layanan ArchiTrade
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Fasilitas edukasi dan eksekusi untuk mendukung aktivitas trading
              Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mobileServices.map((item) => (
              <div
                key={item.title}
                className="bg-[#111116] border border-white/10 p-5 rounded-xl flex flex-col"
              >
                <div className="relative h-44 w-full mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm mb-4 flex-1">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="inline-flex items-center min-h-[44px] text-appPrimaryText hover:underline text-sm font-semibold"
                >
                  Buka Layanan
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Partner */}
      <section className="py-16 md:py-24 border-t border-white/10 bg-[#0d0d14]">
        <div className="container mx-auto px-4 max-w-6xl mb-10 md:mb-14">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-2 tracking-tight">
            Tools & Ekosistem Trading
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Platform dan perangkat pendukung yang digunakan dalam alur kerja
            ArchiTrade.
          </p>
        </div>
        <ToolsMarqueeWrapper />
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-[#09090b]">
        <Faq />
      </section>
    </div>
  );
}
