"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Crown, Heart, ChevronRight, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import PaywallModal from "@/components/PaywallModal";
import Crown3D from "@/components/illustrations/Crown3D";
import { useApp } from "@/context/AppContext";

export default function CvAtsPage() {
  const { user, cvList } = useApp();
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-24 select-none relative">
      <div>
        {/* Header */}
        <PageHeader
          title="CV ATS"
          rightElement={
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4B55B9] text-white text-xs font-bold shadow-xs">
              <Crown className="w-3.5 h-3.5 text-[#FFD05B] fill-[#FFD05B]" />
              <span>Pro</span>
            </div>
          }
        />

        <div className={`px-5 space-y-4 ${!user.isPro ? "filter blur-sm pointer-events-none" : ""}`}>
          {/* Blue Banner with Golden Crown */}
          <div className="w-full bg-[#4B55B9] rounded-[24px] p-5 text-white flex items-center justify-between relative overflow-hidden shadow-[0_8px_20px_rgba(75,85,185,0.2)]">
            {/* Background circle */}
            <div className="absolute -left-6 -bottom-6 w-32 h-32 rounded-full bg-white/10" />

            <div className="max-w-[200px] z-10">
              <h2 className="text-lg font-black tracking-tight leading-snug">
                Tingkatkan peluang kerjamu dengan CV ATS!
              </h2>
            </div>

            <div className="relative z-10">
              <Crown3D className="w-24 h-24 -my-4 -mr-2" />
            </div>
          </div>

          {/* Section: Rekomendasi Template */}
          <div>
            <h3 className="text-base font-black text-[#1E255E] mb-2 px-1">
              Rekomendasi Template
            </h3>

            <div className="w-full bg-white rounded-2xl p-4 border border-[#E8ECFB] shadow-xs flex items-center justify-between relative">
              <button
                type="button"
                onClick={() => setIsLiked(!isLiked)}
                className="absolute top-3.5 right-3.5 text-[#8C94D8] hover:text-[#EF4444] p-1 cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isLiked ? "fill-[#EF4444] text-[#EF4444]" : ""
                  }`}
                />
              </button>

              <div className="flex-1 pr-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FFF2C5] text-[#D97706] text-[10px] font-bold">
                  <Crown className="w-3 h-3 fill-[#D97706]" />
                  <span>Pro</span>
                </span>

                <h4 className="text-base font-black text-[#1E255E] mt-1.5 leading-tight">
                  CV ATS Friendly
                </h4>
                <p className="text-xs text-[#717BBC] mt-1 leading-relaxed max-w-[200px]">
                  Rapi, terstruktur, &amp; lolos sistem HRD untuk lamaran kerja
                </p>

                <Link
                  href="/cv-ats/buat"
                  className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4B55B9] text-white text-xs font-bold shadow-xs hover:bg-[#3D46A3] active:scale-95 transition-all"
                >
                  <span>Gunakan Template</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
                </Link>
              </div>

              {/* Mini ATS CV preview */}
              <div className="w-24 h-32 rounded-xl border border-[#E2E5F8] bg-white p-1.5 flex flex-col justify-between shrink-0 shadow-xs text-[5px] text-[#1E255E] overflow-hidden">
                <div className="border-b border-[#1E255E] pb-1 text-center font-bold">
                  NAJWA SALSABILA
                  <div className="text-[4px] text-[#717BBC]">MARKETING</div>
                </div>
                <div className="space-y-1 py-1">
                  <div className="font-bold">Ringkasan</div>
                  <div className="h-1 bg-gray-200 rounded w-full" />
                  <div className="h-1 bg-gray-200 rounded w-3/4" />
                  <div className="font-bold">Pengalaman</div>
                  <div className="h-1 bg-gray-200 rounded w-5/6" />
                </div>
                <div className="h-4 bg-[#4B55B9] rounded-b text-white text-center flex items-center justify-center font-bold">
                  ATS STANDARD
                </div>
              </div>
            </div>
          </div>

          {/* Section: CV ATS Terbaru */}
          <div>
            <div className="flex items-center justify-between mb-2 px-1">
              <h3 className="text-base font-black text-[#1E255E]">CV ATS Terbaru</h3>
              <Link href="/cv-ats/preview" className="text-xs font-bold text-[#4B55B9] hover:underline">
                Lihat Semua
              </Link>
            </div>

            {cvList.map((cv) => (
              <Link
                key={cv.id}
                href="/cv-ats/preview"
                className="w-full bg-white rounded-2xl p-4 border border-[#E8ECFB] shadow-xs flex items-center justify-between hover:border-[#4B55B9]/40 active:scale-99 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {/* Miniature CV */}
                  <div className="w-12 h-16 rounded-lg border border-[#E2E5F8] bg-white p-1 flex flex-col justify-between shrink-0 text-[4px] shadow-xs">
                    <div className="font-bold border-b border-gray-200 pb-0.5">NAJWA</div>
                    <div className="space-y-0.5">
                      <div className="h-0.5 bg-gray-200 rounded w-full" />
                      <div className="h-0.5 bg-gray-200 rounded w-2/3" />
                    </div>
                    <div className="h-2 bg-[#4B55B9] rounded-xs" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#1E255E]">{cv.title}</h4>
                    <p className="text-xs text-[#717BBC] mt-0.5">{cv.subtitle}</p>
                    <p className="text-[10px] text-[#8C94D8] italic mt-0.5">
                      Dibuat {cv.date} | {cv.pages} Halaman
                    </p>
                  </div>
                </div>

                <ChevronRight className="w-5 h-5 text-[#8C94D8]" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Paywall Overlay if Free */}
      {!user.isPro && <PaywallModal featureName="fitur ini" />}

      {/* Bottom Nav */}
      <BottomNav />
    </div>
  );
}
