"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Crown, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Crown3D from "@/components/illustrations/Crown3D";
import { CvDoc3DIcon, VideoBulb3DIcon } from "@/components/illustrations/FeatureCardIcons";

interface ProPackage {
  id: string;
  duration: string;
  price: number;
  formattedPrice: string;
  badge?: { text: string; bg: string; textCol: string };
  isPopular?: boolean;
}

const packages: ProPackage[] = [
  {
    id: "1d",
    duration: "1 Hari",
    price: 5000,
    formattedPrice: "Rp. 5.000",
  },
  {
    id: "3d",
    duration: "3 Hari",
    price: 10000,
    formattedPrice: "Rp. 10.000",
  },
  {
    id: "7d",
    duration: "7 Hari",
    price: 15000,
    formattedPrice: "Rp 15.000",
    badge: { text: "Populer", bg: "bg-[#DDE1FA]", textCol: "text-[#4B55B9]" },
    isPopular: true,
  },
  {
    id: "1m",
    duration: "1 Bulan",
    price: 20000,
    formattedPrice: "Rp 20.000",
    badge: { text: "Hemat", bg: "bg-[#FED7AA]", textCol: "text-[#EA580C]" },
  },
  {
    id: "lifetime",
    duration: "Life time",
    price: 30000,
    formattedPrice: "Rp 30.000 (Sekali Bayar Selamanya)",
    badge: { text: "Best Value", bg: "bg-[#10B981]", textCol: "text-white" },
  },
];

export default function ProPage() {
  const router = useRouter();
  const [selectedPkgId, setSelectedPkgId] = useState("7d");

  const handleUpgrade = () => {
    const selected = packages.find((p) => p.id === selectedPkgId) || packages[2];
    router.push(`/pro/payment?packageId=${selected.id}`);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-8 select-none">
      <div>
        <PageHeader
          title="Pro"
          rightElement={
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4B55B9] text-white text-xs font-bold shadow-xs">
              <Crown className="w-3.5 h-3.5 text-[#FFD05B] fill-[#FFD05B]" />
              <span>Pro</span>
            </div>
          }
        />

        <div className="px-5 space-y-4">
          {/* Hero Banner with 3D Crown */}
          <div className="flex items-center justify-between pt-1">
            <div className="max-w-[190px]">
              <h2 className="text-lg font-black text-[#4B55B9] leading-tight">
                Upgrade ke Pro dan akses semua fitur premium!
              </h2>
              <p className="text-[11px] text-[#717BBC] font-medium mt-1 leading-relaxed">
                Dapatkan pengalaman terbaik untuk persiapan kariermu.
              </p>
            </div>
            <Crown3D className="w-28 h-28 -mr-1" />
          </div>

          {/* 2 Feature Cards */}
          <div className="space-y-3">
            {/* Card 1: CV ATS */}
            <div className="w-full bg-white rounded-2xl p-4 border border-[#E8ECFB] shadow-xs flex items-center gap-3">
              <CvDoc3DIcon className="w-16 h-16" />
              <div>
                <h3 className="text-base font-black text-[#1E255E]">CV ATS</h3>
                <p className="text-xs text-[#717BBC] leading-relaxed mt-0.5">
                  Buat dan tingkatkan peluang kariermu dengan CV standar ATS.
                </p>
              </div>
            </div>

            {/* Card 2: Tips & Trick */}
            <div className="w-full bg-white rounded-2xl p-4 border border-[#E8ECFB] shadow-xs flex items-center gap-3">
              <VideoBulb3DIcon className="w-16 h-16" />
              <div>
                <h3 className="text-base font-black text-[#1E255E]">Tips & Trick</h3>
                <p className="text-xs text-[#717BBC] leading-relaxed mt-0.5">
                  Akses semua video tips & trick untuk persiapan karier dan organisasi.
                </p>
              </div>
            </div>
          </div>

          {/* Paket Pro Section */}
          <div className="pt-2">
            <div className="flex items-center gap-2 mb-3">
              <Crown className="w-5 h-5 text-[#FFD05B] fill-[#FFD05B]" />
              <h3 className="text-base font-black text-[#1E255E]">Paket Pro</h3>
            </div>

            <div className="space-y-2.5">
              {packages.map((pkg) => {
                const isSelected = selectedPkgId === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkgId(pkg.id)}
                    className={`w-full py-3 px-4 rounded-2xl border transition-all flex items-center justify-between text-left cursor-pointer ${
                      isSelected
                        ? "bg-[#DDE1FA] border-[#5B67D6] shadow-xs"
                        : "bg-white border-[#E8ECFB] hover:border-[#4B55B9]/40"
                    }`}
                  >
                    <span className="text-sm font-bold text-[#1E255E]">{pkg.duration}</span>

                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-[#1E255E]">
                        {pkg.formattedPrice}
                      </span>
                      {pkg.badge && (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${pkg.badge.bg} ${pkg.badge.textCol}`}
                        >
                          {pkg.badge.text}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="px-5 pt-6">
        <button
          type="button"
          onClick={handleUpgrade}
          className="w-full py-3.5 rounded-full bg-[#4B55B9] text-white font-extrabold text-sm hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Upgrade Sekarang</span>
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </button>
      </div>
    </div>
  );
}
