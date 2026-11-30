"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Info } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { QrisLogo } from "@/components/PaymentLogos";

function ProcessPaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pkgId = searchParams.get("packageId") || "7d";
  const [timeLeft, setTimeLeft] = useState(299); // 04:59

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleCheckStatus = () => {
    router.push(`/pro/payment/success?packageId=${pkgId}`);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-8 select-none">
      <div>
        <PageHeader title="Proses Pembayaran" />

        <div className="px-5 space-y-4">
          {/* Main QRIS Card */}
          <div className="w-full bg-white rounded-3xl p-5 border border-[#E8ECFB] shadow-xs flex flex-col items-center text-center">
            <QrisLogo className="text-xl" />
            <h4 className="text-base font-black text-[#1E255E] mt-1">QRIS</h4>
            <p className="text-xs text-[#717BBC] mt-0.5">
              Scan QR untuk melakukan pembayaran
            </p>

            {/* QR Code Container */}
            <div className="my-4 p-4 rounded-3xl bg-[#EEF2FF] border border-[#DDE5FD] flex items-center justify-center">
              <svg
                width="180"
                height="180"
                viewBox="0 0 180 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="rounded-xl shadow-xs"
              >
                <rect width="180" height="180" fill="white" />
                {/* QR Corner 1 */}
                <rect x="15" y="15" width="45" height="45" rx="6" fill="#1E255E" />
                <rect x="23" y="23" width="29" height="29" rx="3" fill="white" />
                <rect x="30" y="30" width="15" height="15" rx="2" fill="#1E255E" />

                {/* QR Corner 2 */}
                <rect x="120" y="15" width="45" height="45" rx="6" fill="#1E255E" />
                <rect x="128" y="23" width="29" height="29" rx="3" fill="white" />
                <rect x="135" y="30" width="15" height="15" rx="2" fill="#1E255E" />

                {/* QR Corner 3 */}
                <rect x="15" y="120" width="45" height="45" rx="6" fill="#1E255E" />
                <rect x="23" y="128" width="29" height="29" rx="3" fill="white" />
                <rect x="30" y="135" width="15" height="15" rx="2" fill="#1E255E" />

                {/* Data modules */}
                <rect x="70" y="20" width="8" height="18" fill="#1E255E" />
                <rect x="85" y="15" width="18" height="8" fill="#1E255E" />
                <rect x="75" y="45" width="28" height="8" fill="#1E255E" />
                <rect x="15" y="70" width="18" height="8" fill="#1E255E" />
                <rect x="38" y="70" width="8" height="18" fill="#1E255E" />
                <rect x="55" y="75" width="18" height="18" rx="2" fill="#1E255E" />
                <rect x="85" y="70" width="10" height="10" fill="#1E255E" />
                <rect x="105" y="65" width="20" height="8" fill="#1E255E" />
                <rect x="135" y="75" width="30" height="8" fill="#1E255E" />

                <rect x="75" y="95" width="15" height="15" rx="2" fill="#1E255E" />
                <rect x="100" y="95" width="25" height="8" fill="#1E255E" />
                <rect x="135" y="95" width="10" height="18" fill="#1E255E" />
                <rect x="155" y="105" width="10" height="25" fill="#1E255E" />

                <rect x="70" y="120" width="18" height="8" fill="#1E255E" />
                <rect x="95" y="125" width="12" height="12" fill="#1E255E" />
                <rect x="70" y="138" width="18" height="18" rx="2" fill="#1E255E" />
                <rect x="95" y="145" width="35" height="8" fill="#1E255E" />
                <rect x="138" y="130" width="25" height="25" rx="3" fill="#1E255E" />
              </svg>
            </div>

            {/* Countdown pill */}
            <div className="w-full py-2.5 px-4 rounded-xl bg-[#DDE1FA] text-[#4B55B9] font-bold text-xs flex flex-col items-center justify-center">
              <span className="text-[10px] text-[#717BBC]">Kode QR berlaku selama</span>
              <span className="text-sm font-black tracking-widest">{formatTime(timeLeft)}</span>
            </div>

            <p className="text-[10px] text-[#EF4444] font-semibold mt-2">
              Setelah waktu habis, silahkan lakukan transaksi ulang!
            </p>
          </div>

          {/* Cara Pembayaran Card */}
          <div className="w-full bg-white rounded-3xl p-5 border border-[#E8ECFB] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-sm font-black text-[#1E255E]">
              <Info className="w-4 h-4 text-[#4B55B9]" />
              <span>Cara Pembayaran</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#4B55B9] text-white font-bold flex items-center justify-center text-[10px] shrink-0">
                  1
                </span>
                <span className="text-[#323B82] font-semibold">
                  Buka aplikasi pembayaran favoritmu
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#4B55B9] text-white font-bold flex items-center justify-center text-[10px] shrink-0">
                  2
                </span>
                <span className="text-[#323B82] font-semibold">Scan QRIS di atas</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#4B55B9] text-white font-bold flex items-center justify-center text-[10px] shrink-0">
                  3
                </span>
                <span className="text-[#323B82] font-semibold">
                  Konfirmasi Pembayaran
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="px-5 pt-4">
        <button
          type="button"
          onClick={handleCheckStatus}
          className="w-full py-3.5 rounded-full bg-[#4B55B9] text-white font-extrabold text-sm hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md cursor-pointer"
        >
          Cek Status Pembayaran
        </button>
      </div>
    </div>
  );
}

export default function ProcessPaymentPage() {
  return (
    <Suspense fallback={<div className="p-6 text-center text-xs">Memuat...</div>}>
      <ProcessPaymentContent />
    </Suspense>
  );
}
