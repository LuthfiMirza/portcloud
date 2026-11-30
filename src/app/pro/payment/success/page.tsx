"use client";

import React, { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FileText, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";
import SuccessCrown3D from "@/components/illustrations/SuccessCrown3D";
import { QrisLogo } from "@/components/PaymentLogos";
import { useApp } from "@/context/AppContext";

function SuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pkgId = searchParams.get("packageId") || "7d";
  const { upgradeToPro } = useApp();

  const packageName =
    pkgId === "lifetime"
      ? "Life time (Pro)"
      : pkgId === "1m"
      ? "1 Bulan (Pro)"
      : pkgId === "3d"
      ? "3 Hari (Pro)"
      : pkgId === "1d"
      ? "1 Hari (Pro)"
      : "7 Hari (Pro)";

  const packagePrice =
    pkgId === "lifetime"
      ? "Rp. 30.000"
      : pkgId === "1m"
      ? "Rp. 20.000"
      : pkgId === "3d"
      ? "Rp. 10.000"
      : pkgId === "1d"
      ? "Rp. 5.000"
      : "Rp. 15.000";

  useEffect(() => {
    // Trigger confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {
      // Ignore
    }
  }, []);

  const handleReturnHome = () => {
    upgradeToPro(packageName);
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between py-10 px-5 select-none text-center">
      <div className="flex flex-col items-center flex-1 justify-center">
        {/* Crown 3D Success Illustration */}
        <SuccessCrown3D className="w-36 h-36 mb-3" />

        {/* Heading */}
        <h1 className="text-2xl font-black text-[#4B55B9] tracking-tight">
          Pembayaran Berhasil!
        </h1>
        <p className="text-xs text-[#717BBC] font-medium mt-1.5 max-w-[260px] leading-relaxed">
          Sekarang kamu sudah bisa menikmati fitur pro PortCloud
        </p>

        {/* Detail Transaksi Card */}
        <div className="w-full bg-white rounded-3xl p-5 border border-[#E8ECFB] shadow-xs mt-6 text-left space-y-3.5">
          <div className="flex items-center gap-2 pb-2 border-b border-[#F1F3FD]">
            <FileText className="w-4 h-4 text-[#4B55B9]" />
            <h3 className="text-xs font-bold text-[#1E255E]">Detail Transaksi</h3>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-[#717BBC]">Paket</span>
            <span className="font-bold text-[#1E255E]">{packageName}</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-[#717BBC]">Metode Pembayaran</span>
            <div className="flex items-center gap-1.5 font-bold text-[#1E255E]">
              <QrisLogo className="text-xs" />
              <span>QRIS</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-[#717BBC]">Tanggal Pembayaran</span>
            <span className="font-bold text-[#1E255E]">27 Nov 2026, 15:45</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-[#717BBC]">No. Transaksi</span>
            <span className="font-bold text-[#4B55B9]">#PC202611270001</span>
          </div>

          {/* Total Bar */}
          <div className="w-full py-3 px-4 rounded-xl bg-[#4B55B9] text-white flex items-center justify-between font-bold text-xs mt-2">
            <span>Total Pembayaran</span>
            <span className="text-sm font-black">{packagePrice}</span>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="pt-6">
        <button
          type="button"
          onClick={handleReturnHome}
          className="w-full py-3.5 rounded-full bg-[#4B55B9] text-white font-extrabold text-sm hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Kembali ke Beranda</span>
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </button>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="p-6 text-center text-xs">Memuat...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
