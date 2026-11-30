"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Search, SlidersHorizontal, ArrowUpDown, MoreHorizontal } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import NajwaAvatar from "@/components/illustrations/NajwaAvatar";
import { useApp } from "@/context/AppContext";

export default function PortofolioPage() {
  const { portfolios } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  const categories = ["Semua", "Pekerjaan", "Magang", "Volunteer", "Beasiswa"];

  const filtered = portfolios
    .filter((port) => {
      const matchCat =
        selectedCategory === "Semua" ? true : port.goal === selectedCategory;
      const matchSearch =
        port.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        port.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sortOrder === "newest") return b.id.localeCompare(a.id);
      return a.id.localeCompare(b.id);
    });

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-28 select-none relative">
      <div>
        <PageHeader title="Portofolio" />

        <div className="px-5 space-y-3.5">
          {/* Search bar + filter button */}
          <div className="flex items-center gap-2.5">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 text-[#8C94D8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari Portofolio..."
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

          {/* Counter and Sort button */}
          <div className="flex items-center justify-between text-xs pt-1 px-1">
            <span className="font-bold text-[#1E255E]">{filtered.length} Portofolio</span>
            <button
              type="button"
              onClick={() =>
                setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"))
              }
              className="flex items-center gap-1 font-bold text-[#4B55B9] hover:underline cursor-pointer"
            >
              <span>{sortOrder === "newest" ? "Terbaru" : "Terlama"}</span>
              <ArrowUpDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Portfolio List */}
          <div className="space-y-3">
            {filtered.map((port) => (
              <Link
                key={port.id}
                href="/portofolio/buat?step=4"
                className="w-full bg-white rounded-2xl p-4 border border-[#E8ECFB] shadow-xs flex items-center justify-between hover:border-[#4B55B9]/40 active:scale-99 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Miniature Portfolio Cover */}
                  <div className="w-24 h-16 rounded-xl bg-[#1E3A8A] text-white p-2 flex flex-col justify-between shrink-0 relative overflow-hidden shadow-xs">
                    <div className="text-[9px] font-black tracking-tight leading-none text-white">
                      PORTFOLIO
                    </div>
                    <div className="text-[7px] text-white/80 leading-none">
                      MARKETING COMMUNICATION
                    </div>
                    <div className="absolute -right-2 -bottom-2 w-11 h-11 rounded-full overflow-hidden border border-white/40">
                      <NajwaAvatar className="w-11 h-11" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-black text-[#1E255E] truncate">
                      {port.title}
                    </h4>
                    <p className="text-xs text-[#717BBC] font-medium mt-0.5 truncate">
                      {port.subtitle}
                    </p>
                    <p className="text-[10px] text-[#8C94D8] italic mt-1 truncate">
                      Dibuat {port.date} | {port.pages} Halaman
                    </p>
                  </div>
                </div>

                <div className="text-[#8C94D8] p-1">
                  <MoreHorizontal className="w-4 h-4" />
                </div>
              </Link>
            ))}

            {filtered.length === 0 && (
              <div className="w-full py-12 text-center text-xs text-[#8C94D8] bg-white rounded-2xl border border-[#E8ECFB]">
                Belum ada portofolio
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Action Button '+' */}
      <div className="fixed bottom-24 left-0 right-0 flex justify-center pointer-events-none z-30 px-5">
        <div className="w-full max-w-[430px] flex justify-end pointer-events-auto">
          <Link
            href="/portofolio/buat"
            className="w-13 h-13 rounded-2xl bg-[#4B55B9] hover:bg-[#3D46A3] text-white flex items-center justify-center shadow-xl active:scale-95 transition-all"
            aria-label="Buat Portofolio Baru"
          >
            <Plus className="w-7 h-7 stroke-[3]" />
          </Link>
        </div>
      </div>

      {/* Bottom Nav */}
      <BottomNav />
    </div>
  );
}
