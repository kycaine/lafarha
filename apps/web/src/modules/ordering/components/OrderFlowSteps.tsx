"use client";

import { Check, MessageCircle, Calculator, PackageCheck } from "lucide-react";

interface OrderFlowStepsProps {
  /** 2 = menunggu customer kirim WA, 3 = admin sedang menghitung / penawaran siap */
  activeStep: 2 | 3;
  compact?: boolean;
}

const STEPS = [
  {
    step: 1,
    title: "Pilih Paket",
    desc: "Selesai",
    icon: PackageCheck,
  },
  {
    step: 2,
    title: "Kirim WA ke Admin",
    desc: "Tekan Kirim di WA",
    icon: MessageCircle,
  },
  {
    step: 3,
    title: "Terima Harga",
    desc: "Dihitung Admin",
    icon: Calculator,
  },
] as const;

/**
 * Indikator 3 langkah alur pemesanan agar customer memahami bahwa
 * mereka perlu mengirim pesan WhatsApp setelah membuat pesanan.
 */
export function OrderFlowSteps({ activeStep, compact = false }: OrderFlowStepsProps) {
  return (
    <div
      className={`w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 ${
        compact ? "p-3" : "p-4 sm:p-5"
      }`}
    >
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {STEPS.map((item) => {
          const isDone = item.step < activeStep;
          const isActive = item.step === activeStep;
          const Icon = item.icon;

          return (
            <div key={item.step} className="flex flex-col items-center text-center gap-1.5">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-colors ${
                  isDone
                    ? "bg-emerald-600 border-emerald-600 text-white"
                    : isActive
                    ? "bg-amber-500/15 border-amber-500 text-amber-600 dark:text-amber-400"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-400"
                }`}
              >
                {isDone ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
              </div>
              <div>
                <p
                  className={`font-bold leading-tight ${compact ? "text-[11px]" : "text-xs sm:text-sm"} ${
                    isDone
                      ? "text-emerald-700 dark:text-emerald-400"
                      : isActive
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-400"
                  }`}
                >
                  {item.step}. {item.title}
                </p>
                {!compact && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 hidden sm:block">
                    {item.desc}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

