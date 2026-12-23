"use client";

import { PackageBuilder } from "@/modules/catalog/components/PackageBuilder";
import Link from "next/link";
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useEffect, useState } from "react";
import { CheckCircle2, Wallet, Sparkles, MoonStar } from "lucide-react";
import packagesData from "@/contents/packages/packages.json";
import { getWhatsAppFallbackUrl, handleWhatsAppClick } from "@/lib/whatsapp";


const PagodaIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2L12 4" />
    <path d="M10 4L14 4" />
    <path d="M11 4L11 8" />
    <path d="M13 4L13 8" />
    <path d="M7 8L17 8" />
    <path d="M9 8L9 13" />
    <path d="M15 8L15 13" />
    <path d="M4 13L20 13" />
    <path d="M7 13L7 21" />
    <path d="M17 13L17 21" />
    <path d="M3 21L21 21" />
  </svg>
);

export default function PackagesPage() {
  return (
    <main className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-white">
      <Header />

      <div className="flex-1 w-full max-w-[1600px] mx-auto px-4 md:px-6 xl:px-8 pt-6 pb-12 min-h-screen">
        {/* Pre-made Packages Section */}
        <div className="mb-12">
          <header className="mb-10 text-center">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3 font-heading">
              Paket Land Arrangement Umrah Siap Berangkat
            </h1>
            <p className="text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Pilihan paket Land Arrangement komprehensif yang dirancang khusus untuk kenyamanan, efisiensi biaya, dan kemudahan operasional travel agent Anda.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mx-auto">
            {packagesData.readyPackages.map((pkg: any) => {
              const theme = pkg.isOnTrip ? {
                border: "border-slate-300 dark:border-slate-700",
                hoverBorder: "",
                shadow: "",
                textPrimary: "text-slate-400 dark:text-slate-500",
                textCheck: "text-slate-400 dark:text-slate-500",
                bgButton: "bg-slate-300 dark:bg-slate-800",
                hoverBgButton: "",
              } : pkg.theme === 'amber' ? {
                border: "border-amber-500",
                hoverBorder: "hover:border-amber-500",
                shadow: "hover:shadow-amber-500/20",
                textPrimary: "text-amber-600 dark:text-amber-400",
                textCheck: "text-amber-500",
                bgButton: "bg-amber-600",
                hoverBgButton: "hover:bg-amber-700",
              } : {
                border: "border-emerald-500",
                hoverBorder: "hover:border-emerald-500",
                shadow: "hover:shadow-emerald-500/10",
                textPrimary: "text-emerald-600 dark:text-emerald-400",
                textCheck: "text-emerald-500",
                bgButton: "bg-emerald-600",
                hoverBgButton: "hover:bg-emerald-700",
              };

              const iconTheme = pkg.isOnTrip ? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500"
                : pkg.iconColor === 'amber' ? "bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400"
                : pkg.iconColor === 'orange' ? "bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400"
                  : pkg.iconColor === 'red' ? "bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400"
                    : "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400";

              return (
                <div key={pkg.id} className={`bg-white dark:bg-black/40 border-2 ${theme.border} rounded-3xl p-6 flex flex-col ${pkg.isOnTrip ? 'opacity-60 grayscale cursor-not-allowed select-none' : `${theme.shadow} hover:shadow-xl hover:-translate-y-1`} transition-all duration-300 relative overflow-hidden`}>
                  {pkg.isFavorite && !pkg.isOnTrip && (
                    <div className="absolute top-4 right-4 bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider z-10 shadow-sm">
                      TERFAVORIT
                    </div>
                  )}

                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${iconTheme}`}>
                      {pkg.icon === 'Wallet' && <Wallet className="w-6 h-6" />}
                      {pkg.icon === 'Sparkles' && <Sparkles className="w-6 h-6" />}
                      {pkg.icon === 'MoonStar' && <MoonStar className="w-6 h-6" />}
                      {pkg.icon === 'Pagoda' && <PagodaIcon className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-800 dark:text-slate-100">{pkg.name}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{pkg.desc}</p>
                    </div>
                  </div>
                  <div className="mb-6 relative z-10">
                    <span className={`text-2xl xl:text-3xl font-black ${theme.textPrimary} tracking-tight`}>{pkg.priceString}</span>
                    <span className="text-slate-500 text-sm ml-1">/ pax</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1 relative z-10">
                    {pkg.features.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-xs xl:text-sm text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className={`w-4 h-4 xl:w-5 xl:h-5 ${theme.textCheck} shrink-0`} />
                        {item}
                      </li>
                    ))}
                    {pkg.excludes && pkg.excludes.map((item: string, i: number) => (
                      <li key={`ex-${i}`} className="flex items-start gap-2 text-xs xl:text-sm text-slate-400 dark:text-slate-500">
                        <span className="w-4 h-4 xl:w-5 xl:h-5 flex items-center justify-center rounded-full border-2 border-red-400/50 text-red-400/50 text-[10px] shrink-0 font-bold leading-none pb-[1px]">✕</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col gap-2 mt-auto relative z-10">
                    {pkg.isOnTrip ? (
                      <>
                        <button
                          type="button"
                          disabled
                          className="w-full py-3 rounded-xl bg-slate-300 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold text-sm text-center cursor-not-allowed"
                        >
                          On Trip
                        </button>
                        <button
                          type="button"
                          disabled
                          className="block w-full py-3 rounded-xl border-2 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 font-bold text-sm text-center cursor-not-allowed"
                        >
                          Detail Paket
                        </button>
                      </>
                    ) : (
                      <>
                        <a
                          href={getWhatsAppFallbackUrl("6281234567890", `Halo FARHA, saya tertarik dengan ${pkg.name} seharga ${pkg.priceString}.`)}
                          onClick={handleWhatsAppClick("6281234567890", `Halo FARHA, saya tertarik dengan ${pkg.name} seharga ${pkg.priceString}.`)}
                          target="_blank"
                          rel="noreferrer"
                          className={`w-full py-3 rounded-xl ${theme.bgButton} ${theme.hoverBgButton} text-white font-bold text-sm text-center transition-colors shadow-md hover:shadow-lg`}
                        >
                          Pilih Paket
                        </a>
                        <Link href={`/packages/${pkg.id}`} className={`block w-full py-3 rounded-xl border-2 border-slate-200 dark:border-slate-800 ${theme.hoverBorder} text-slate-700 dark:text-slate-300 font-bold text-sm text-center transition-colors`}>
                          Detail Paket
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        {/* <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent mb-10 mt-6"></div>

        <header className="mb-8 text-center">
          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3">
            Buat Paket Sesuai Kebutuhan
          </h3>
          <p className="text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Pilih kriteria yang Anda butuhkan untuk membuat paket Umrah yang sesuai.
          </p>
        </header>

        <PackageBuilder /> */}
      </div>

      {/* Detail Modal Removed in favor of dedicated page */}
      <Footer />
    </main>
  );
}
