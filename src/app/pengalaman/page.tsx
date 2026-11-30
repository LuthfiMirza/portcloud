"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  MoreHorizontal,
  ArrowRight,
  Archive,
  Sparkles,
  FileText,
  X,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import { useApp, Experience } from "@/context/AppContext";

export default function PengalamanPage() {
  const { experiences } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);

  const categories = ["Semua", "Organisasi", "Magang", "Volunteer", "Prestasi"];

  const filtered = experiences
    .filter((exp) => {
      const matchCat =
        selectedCategory === "Semua" ? true : exp.category === selectedCategory;
      const matchSearch =
        exp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exp.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exp.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return Number(b.id) - Number(a.id);
      }
      return Number(a.id) - Number(b.id);
    });

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-28 select-none">
      <div>
        {/* Top Header */}
        <PageHeader
          title="Arsip Pengalaman"
          rightElement={
            <Link
              href="/pengalaman/tambah"
              className="w-10 h-10 rounded-2xl bg-[#4B55B9] text-white flex items-center justify-center shadow-sm hover:bg-[#3D46A3] active:scale-95 transition-all"
              aria-label="Tambah Pengalaman"
            >
              <Plus className="w-5 h-5 stroke-[3]" />
            </Link>
          }
        />

        <div className="px-5 space-y-3.5">
          {/* Search bar + filter button */}
          <div className="flex items-center gap-2.5">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 text-[#8C94D8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari Pengalaman..."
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
            <span className="font-bold text-[#1E255E]">
              {filtered.length} Pengalaman
            </span>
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

          {/* Experience Cards List */}
          <div className="space-y-3">
            {filtered.map((exp) => (
              <div
                key={exp.id}
                className="w-full bg-white rounded-2xl p-4 border border-[#E8ECFB] shadow-xs flex flex-col justify-between hover:border-[#4B55B9]/40 transition-all"
              >
                <div className="flex items-start gap-3">
                  {/* Box Icon in container */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${exp.iconBg} ${exp.iconColor}`}
                  >
                    <Archive className="w-6 h-6" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${exp.badgeBg} ${exp.badgeText} ${exp.badgeBorder}`}
                      >
                        {exp.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedExp(exp)}
                        className="text-[#8C94D8] hover:text-[#4B55B9] p-1 cursor-pointer"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>

                    <h4 className="text-sm font-bold text-[#1E255E] mt-1 truncate">
                      {exp.role}
                    </h4>
                    <p className="text-xs text-[#717BBC] truncate">
                      {exp.company} {exp.dept ? `| ${exp.dept}` : ""}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-[#F1F3FD] flex items-center justify-between text-xs">
                  <span className="text-[#8C94D8] font-medium text-[11px]">
                    {exp.period}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedExp(exp)}
                    className="flex items-center gap-1 font-bold text-[#4B55B9] hover:underline cursor-pointer"
                  >
                    <span>Lihat Detail</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="w-full py-12 text-center text-xs text-[#8C94D8] bg-white rounded-2xl border border-[#E8ECFB]">
                Tidak ada pengalaman yang sesuai
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating CTA: Buat Portofolio */}
      <div className="fixed bottom-20 left-0 right-0 flex justify-center pointer-events-none z-30 px-5">
        <div className="w-full max-w-[430px] pointer-events-auto">
          <Link
            href="/portofolio/buat"
            className="w-full py-3.5 rounded-full bg-[#4B55B9] hover:bg-[#3D46A3] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-98 transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#FFD05B] fill-[#FFD05B]" />
            <span>Buat Portofolio</span>
          </Link>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedExp && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-[390px] bg-white rounded-3xl p-5 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full border ${selectedExp.badgeBg} ${selectedExp.badgeText} ${selectedExp.badgeBorder}`}
              >
                {selectedExp.category}
              </span>
              <button
                type="button"
                onClick={() => setSelectedExp(null)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h3 className="text-base font-black text-[#1E255E]">
                {selectedExp.role}
              </h3>
              <p className="text-xs font-bold text-[#4B55B9] mt-0.5">
                {selectedExp.company}
              </p>
              <p className="text-[11px] text-[#717BBC] mt-0.5">
                {selectedExp.location} • {selectedExp.period}
              </p>
            </div>

            <div>
              <span className="text-[11px] font-bold text-[#8C94D8] uppercase tracking-wider block">
                Deskripsi Pekerjaan
              </span>
              <p className="text-xs text-[#323B82] leading-relaxed mt-1 font-medium bg-[#F6F7FF] p-3 rounded-xl border border-[#E2E5F8]">
                {selectedExp.description}
              </p>
            </div>

            {selectedExp.attachmentName && (
              <div>
                <span className="text-[11px] font-bold text-[#8C94D8] uppercase tracking-wider block">
                  Bukti Keikutsertaan
                </span>
                <div className="flex items-center gap-2 mt-1.5 p-2.5 rounded-xl border border-[#E2E5F8] bg-white text-xs">
                  <FileText className="w-4 h-4 text-[#4B55B9]" />
                  <span className="text-xs font-semibold text-[#1E255E] truncate">
                    {selectedExp.attachmentName}
                  </span>
                </div>
              </div>
            )}

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setSelectedExp(null)}
                className="w-full py-2.5 rounded-full bg-[#4B55B9] text-white text-xs font-bold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Nav */}
      <BottomNav />
    </div>
  );
}
