"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Crown } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import {
  QrisLogo,
  GopayLogo,
  DanaLogo,
  ShopeepayLogo,
  BankVaLogo,
} from "@/components/PaymentLogos";

const packageMap: Record<
  string,
  { name: string; price: number; formattedPrice: string; desc: string }
> = {
  "1d": {
    name: "Paket 1 Hari (Pro)",
    price: 5000,
    formattedPrice: "Rp 5.000",
    desc: "Akses fitur CV dan video tips & trick lengkap selama 1 hari.",
  },
  "3d": {
    name: "Paket 3 Hari (Pro)",
    price: 10000,
    formattedPrice: "Rp 10.000",
    desc: "Akses fitur CV dan video tips & trick lengkap selama 3 hari.",
  },
  "7d": {
    name: "Paket 7 Hari (Pro)",
    price: 15000,
    formattedPrice: "Rp 15.000",
    desc: "Akses fitur CV dan video tips & trick lengkap selama 7 hari.",
  },
  "1m": {
    name: "Paket 1 Bulan (Pro)",
    price: 20000,
    formattedPrice: "Rp 20.000",
    desc: "Akses fitur CV dan video tips & trick lengkap selama 1 bulan penuh.",
  },
  lifetime: {
    name: "Paket Lifetime (Pro)",
    price: 30000,
    formattedPrice: "Rp 30.000",
    desc: "Akses selamanya tanpa batas waktu (Sekali Bayar Selamanya).",
  },
};

function PaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pkgId = searchParams.get("packageId") || "7d";
  const pkg = packageMap[pkgId] || packageMap["7d"];

  const [method, setMethod] = useState("qris");

  const handlePay = () => {
    router.push(`/pro/payment/process?packageId=${pkgId}&method=${method}`);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-28 select-none">
      <div>
        <PageHeader title="Metode Pembayaran" />

        <div className="px-5 space-y-4">
          {/* Section: Ringkasan Pesanan */}
          <div>
            <h3 className="text-sm font-bold text-[#1E255E] mb-2 px-1">Ringkasan Pesanan</h3>
            <div className="w-full bg-white rounded-2xl p-4 border border-[#E8ECFB] shadow-xs relative overflow-hidden">
              <div className="absolute top-3 right-3 text-[#FFB74D]">
                <Crown className="w-6 h-6 fill-[#FFB74D]" />
              </div>

              <div className="flex items-start justify-between pr-8">
                <div>
                  <h4 className="text-sm font-black text-[#1E255E]">{pkg.name}</h4>
                  <p className="text-xs text-[#717BBC] mt-1 max-w-[220px] leading-relaxed">
                    {pkg.desc}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-black text-[#4B55B9]">
                    {pkg.formattedPrice}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Pilih Metode Pembayaran */}
          <div>
            <h3 className="text-sm font-bold text-[#1E255E] mb-2 px-1">
              Pilih Metode Pembayaran
            </h3>

            <div className="space-y-2.5">
              {/* Option: QRIS */}
              <button
                type="button"
                onClick={() => setMethod("qris")}
                className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between text-left cursor-pointer ${
                  method === "qris"
                    ? "bg-[#DDE1FA] border-[#5B67D6] shadow-xs"
                    : "bg-white border-[#E8ECFB]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <QrisLogo />
                  <div>
                    <h5 className="text-sm font-black text-[#1E255E]">QRIS</h5>
                    <p className="text-[11px] text-[#717BBC]">
                      Paling cepat & direkomendasikan
                    </p>
                  </div>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    method === "qris"
                      ? "border-[#4B55B9] bg-[#4B55B9]"
                      : "border-[#8C94D8] bg-white"
                  }`}
                >
                  {method === "qris" && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </button>

              {/* Option: GoPay */}
              <button
                type="button"
                onClick={() => setMethod("gopay")}
                className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between text-left cursor-pointer ${
                  method === "gopay"
                    ? "bg-[#DDE1FA] border-[#5B67D6] shadow-xs"
                    : "bg-white border-[#E8ECFB]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <GopayLogo />
                  <h5 className="text-sm font-bold text-[#1E255E]">GoPay</h5>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    method === "gopay"
                      ? "border-[#4B55B9] bg-[#4B55B9]"
                      : "border-[#8C94D8] bg-white"
                  }`}
                >
                  {method === "gopay" && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </button>

              {/* Option: DANA */}
              <button
                type="button"
                onClick={() => setMethod("dana")}
                className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between text-left cursor-pointer ${
                  method === "dana"
                    ? "bg-[#DDE1FA] border-[#5B67D6] shadow-xs"
                    : "bg-white border-[#E8ECFB]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <DanaLogo />
                  <h5 className="text-sm font-bold text-[#1E255E]">DANA</h5>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    method === "dana"
                      ? "border-[#4B55B9] bg-[#4B55B9]"
                      : "border-[#8C94D8] bg-white"
                  }`}
                >
                  {method === "dana" && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </button>

              {/* Option: ShopeePay */}
              <button
                type="button"
                onClick={() => setMethod("shopeepay")}
                className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between text-left cursor-pointer ${
                  method === "shopeepay"
                    ? "bg-[#DDE1FA] border-[#5B67D6] shadow-xs"
                    : "bg-white border-[#E8ECFB]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <ShopeepayLogo />
                  <h5 className="text-sm font-bold text-[#1E255E]">ShopeePay</h5>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    method === "shopeepay"
                      ? "border-[#4B55B9] bg-[#4B55B9]"
                      : "border-[#8C94D8] bg-white"
                  }`}
                >
                  {method === "shopeepay" && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
              </button>

              {/* Option: Transfer Bank (Virtual Account) */}
              <button
                type="button"
                onClick={() => setMethod("va")}
                className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between text-left cursor-pointer ${
                  method === "va"
                    ? "bg-[#DDE1FA] border-[#5B67D6] shadow-xs"
                    : "bg-white border-[#E8ECFB]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <BankVaLogo />
                  <div>
                    <h5 className="text-sm font-bold text-[#1E255E]">
                      Transfer Bank (Virtual Account)
                    </h5>
                    <p className="text-[11px] text-[#717BBC]">BCA, Mandiri, BNI, BRI</p>
                  </div>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    method === "va"
                      ? "border-[#4B55B9] bg-[#4B55B9]"
                      : "border-[#8C94D8] bg-white"
                  }`}
                >
                  {method === "va" && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 flex justify-center pointer-events-none z-30">
        <div className="w-full max-w-[430px] bg-white border-t border-[#E8ECFB] px-5 py-3.5 flex flex-col gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pointer-events-auto">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#1E255E]">Total Pembayaran</span>
            <span className="text-lg font-black text-[#4B55B9]">
              {pkg.formattedPrice}
            </span>
          </div>

          <button
            type="button"
            onClick={handlePay}
            className="w-full py-3.5 rounded-full bg-[#4B55B9] text-white font-extrabold text-sm hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md cursor-pointer"
          >
            Bayar Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="p-6 text-center text-xs">Memuat...</div>}>
      <PaymentContent />
    </Suspense>
  );
}
