"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Crown,
  Search,
  SlidersHorizontal,
  Clock,
  BarChart2,
  Play,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import PaywallModal from "@/components/PaywallModal";
import { Clapperboard3DIcon } from "@/components/illustrations/FeatureCardIcons";
import { useApp } from "@/context/AppContext";

export default function TipsPage() {
  const { user, videos } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = ["Semua", "CV", "Portofolio", "Interview"];

  const filteredVideos = videos.filter((video) => {
    const matchCat =
      selectedCategory === "Semua" ? true : video.category === selectedCategory;
    const matchSearch =
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-24 select-none relative">
      <div>
        {/* Header */}
        <PageHeader
          title="Tips & Trick"
          rightElement={
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4B55B9] text-white text-xs font-bold shadow-xs">
              <Crown className="w-3.5 h-3.5 text-[#FFD05B] fill-[#FFD05B]" />
              <span>Pro</span>
            </div>
          }
        />

        <div className={`px-5 space-y-4 ${!user.isPro ? "filter blur-sm pointer-events-none" : ""}`}>
          {/* Top Blue Hero Banner with 3D Clapperboard */}
          <div className="w-full bg-[#4B55B9] rounded-[24px] p-5 text-white flex items-center justify-between relative overflow-hidden shadow-[0_8px_20px_rgba(75,85,185,0.2)]">
            <div className="max-w-[210px] z-10">
              <h2 className="text-base font-black tracking-tight leading-tight">
                Siapkan dirimu untuk dunia kerja!
              </h2>
              <p className="text-[11px] text-white/85 font-medium mt-1 leading-relaxed">
                Pelajari berbagai tips praktis untuk membangun CV, membuat portofolio,
                dan menghadapi proses recruitment.
              </p>
            </div>

            <div className="relative z-10 shrink-0">
              <Clapperboard3DIcon className="w-24 h-24 -mr-2" />
            </div>
          </div>

          {/* Search bar + filter button */}
          <div className="flex items-center gap-2.5">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 text-[#8C94D8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari Video Tips & Trick..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E2E5F8] bg-white text-xs font-medium text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] shadow-xs"
              />
            </div>
            <button
              type="button"
              className="w-10 h-10 rounded-2xl border border-[#E2E5F8] bg-white text-[#4B55B9] flex items-center justify-center shadow-xs hover:border-[#4B55B9] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-[#4B55B9] text-white font-bold shadow-xs"
                      : "bg-white border border-[#E2E5F8] text-[#717BBC] hover:text-[#4B55B9]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Video List */}
          <div>
            <div className="flex items-center justify-between mb-2.5 px-1">
              <h3 className="text-base font-black text-[#1E255E]">Video Tips & Trick</h3>
              <span className="text-xs font-bold text-[#4B55B9]">Lihat Semua</span>
            </div>

            <div className="space-y-3">
              {filteredVideos.map((video) => (
                <Link
                  key={video.id}
                  href={`/tips/${video.id}`}
                  className="w-full bg-white rounded-2xl p-3 border border-[#E8ECFB] shadow-xs flex items-center justify-between hover:border-[#4B55B9]/40 active:scale-99 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Thumbnail with duration badge */}
                    <div className="w-24 h-16 rounded-xl bg-gradient-to-br from-[#93C5FD] to-[#3B82F6] flex items-center justify-center relative shrink-0 shadow-xs overflow-hidden">
                      {video.id === "v1" && (
                        <div className="text-[9px] font-black text-white text-center px-1">
                          CV ATS
                        </div>
                      )}
                      {video.id === "v2" && (
                        <div className="text-[9px] font-black text-white text-center px-1">
                          PORTFOLIO
                        </div>
                      )}
                      {video.id === "v3" && (
                        <div className="text-[9px] font-black text-white text-center px-1">
                          CREATIVE
                        </div>
                      )}
                      {video.id === "v4" && (
                        <div className="text-[9px] font-black text-white text-center px-1">
                          INTERVIEW
                        </div>
                      )}

                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/75 text-white font-mono text-[8px] font-bold">
                        {video.duration.split(" ")[0]}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-black text-[#1E255E] line-clamp-2 leading-snug">
                        {video.title}
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] text-[#717BBC] mt-1 font-medium">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {video.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <BarChart2 className="w-3 h-3 text-[#4B55B9]" />
                          {video.level}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-[#4B55B9] text-white flex items-center justify-center shrink-0 shadow-xs ml-2">
                    <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                  </div>
                </Link>
              ))}
            </div>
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
