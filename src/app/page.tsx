"use client";

import React from "react";
import Link from "next/link";
import { Plus, Sparkles, ChevronRight, Archive, Briefcase, Crown } from "lucide-react";
import PortCloudLogo from "@/components/PortCloudLogo";
import NajwaAvatar from "@/components/illustrations/NajwaAvatar";
import BottomNav from "@/components/BottomNav";
import { useApp } from "@/context/AppContext";

export default function HomePage() {
  const { user, experiences, portfolios } = useApp();

  const latestExp = experiences[experiences.length - 1] || experiences[0];
  const latestPort = portfolios[0];

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-24 select-none">
      {/* Top Header */}
      <header className="px-5 pt-4 pb-2 flex items-center justify-between">
        <PortCloudLogo size="sm" />

        <div className="flex items-center gap-2.5">
          {/* Pro Pill Badge */}
          <Link
            href="/pro"
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4B55B9] text-white text-xs font-bold shadow-sm hover:opacity-90 active:scale-95 transition-all"
          >
            <Crown className="w-3.5 h-3.5 text-[#FFD05B] fill-[#FFD05B]" />
            <span>Pro</span>
          </Link>

          {/* Profile Avatar */}
          <Link href="/profil" className="hover:opacity-95 active:scale-95 transition-all">
            <NajwaAvatar className="w-9 h-9" />
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="px-5 space-y-4 mt-1">
        {/* Hero Card */}
        <div className="w-full bg-[#4B55B9] rounded-[26px] p-5 text-white relative overflow-hidden shadow-[0_8px_24px_rgba(75,85,185,0.25)]">
          {/* Background decorative curve circles */}
          <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10 pointer-events-none" />
          <div className="absolute right-4 top-10 w-28 h-28 rounded-full bg-white/10 pointer-events-none" />

          <div className="relative z-10">
            <p className="text-xs text-white/85 font-medium">Selamat datang kembali,</p>
            <h2 className="text-2xl font-black tracking-tight mt-0.5">
              Hai {user.name.split(" ")[0]}!
            </h2>
            <p className="text-xs text-white/85 font-normal mt-1 leading-relaxed max-w-[280px]">
              Kelola pengalamanmu dan wujudkan portofolio impianmu!
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-2.5 mt-5">
              <Link
                href="/pengalaman/tambah"
                className="flex-1 py-2.5 px-3 rounded-full bg-white/20 hover:bg-white/30 border border-white/40 text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all text-center truncate"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Tambah Pengalaman</span>
              </Link>

              <Link
                href="/portofolio/buat"
                className="flex-1 py-2.5 px-3 rounded-full bg-[#FFD05B] hover:bg-[#ffc83b] text-[#1E255E] font-black text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all text-center truncate"
              >
                <Sparkles className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                <span>Buat Portofolio</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 2 Stat Cards */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* Pengalaman Tersimpan */}
          <Link
            href="/pengalaman"
            className="bg-[#FDEFE5] rounded-2xl p-4 border border-[#FED7AA]/50 flex flex-col justify-between hover:shadow-sm active:scale-98 transition-all"
          >
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-[#EA580C] shadow-xs">
              <Archive className="w-4 h-4" />
            </div>
            <div className="mt-3">
              <div className="text-2xl font-black text-[#1E255E] leading-none">
                {experiences.length}
              </div>
              <p className="text-[11px] font-semibold text-[#8C7A70] mt-1">
                Pengalaman tersimpan
              </p>
            </div>
          </Link>

          {/* Portofolio Dibuat */}
          <Link
            href="/portofolio"
            className="bg-[#DDE5FD] rounded-2xl p-4 border border-[#C7D2FE]/60 flex flex-col justify-between hover:shadow-sm active:scale-98 transition-all"
          >
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-[#4B55B9] shadow-xs">
              <Briefcase className="w-4 h-4" />
            </div>
            <div className="mt-3">
              <div className="text-2xl font-black text-[#1E255E] leading-none">
                {portfolios.length}
              </div>
              <p className="text-[11px] font-semibold text-[#717BBC] mt-1">
                Portofolio dibuat
              </p>
            </div>
          </Link>
        </div>

        {/* Section: Pengalaman Terbaru */}
        <div>
          <div className="flex items-center justify-between mb-2 px-1">
            <h3 className="text-sm font-bold text-[#1E255E]">Pengalaman Terbaru</h3>
            <Link
              href="/pengalaman"
              className="text-xs font-bold text-[#4B55B9] hover:underline"
            >
              Lihat Semua
            </Link>
          </div>

          {latestExp ? (
            <Link
              href="/pengalaman"
              className="w-full bg-white rounded-2xl p-3.5 border border-[#E8ECFB] flex items-center justify-between shadow-xs hover:border-[#4B55B9]/40 active:scale-99 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#D9F7E8] text-[#059669] flex items-center justify-center shrink-0">
                  <Archive className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1E255E] leading-tight">
                    {latestExp.role}
                  </h4>
                  <p className="text-xs text-[#717BBC] mt-0.5">
                    {latestExp.company}
                  </p>
                  <p className="text-[10px] text-[#949DB8] italic mt-0.5">
                    {latestExp.period}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#8C94D8]" />
            </Link>
          ) : (
            <div className="w-full bg-white rounded-2xl p-4 text-center text-xs text-[#8C94D8] border border-[#E8ECFB]">
              Belum ada pengalaman
            </div>
          )}
        </div>

        {/* Section: Portofolio Terbaru */}
        <div>
          <div className="flex items-center justify-between mb-2 px-1">
            <h3 className="text-sm font-bold text-[#1E255E]">Portofolio Terbaru</h3>
            <Link
              href="/portofolio"
              className="text-xs font-bold text-[#4B55B9] hover:underline"
            >
              Lihat Semua
            </Link>
          </div>

          {latestPort ? (
            <Link
              href="/portofolio"
              className="w-full bg-white rounded-2xl p-3 border border-[#E8ECFB] flex items-center justify-between shadow-xs hover:border-[#4B55B9]/40 active:scale-99 transition-all"
            >
              <div className="flex items-center gap-3">
                {/* Mini Portfolio Preview card */}
                <div className="w-20 h-14 rounded-lg bg-[#1E3A8A] text-white p-1.5 flex flex-col justify-between shrink-0 relative overflow-hidden shadow-xs">
                  <div className="text-[8px] font-black tracking-tight leading-none text-white">
                    PORTFOLIO
                  </div>
                  <div className="text-[6px] text-white/80 leading-none">
                    MARKETING
                  </div>
                  <div className="absolute -right-2 -bottom-2 w-10 h-10 rounded-full overflow-hidden border border-white/40">
                    <NajwaAvatar className="w-10 h-10" />
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#1E255E] leading-tight">
                    {latestPort.title}
                  </h4>
                  <p className="text-[11px] text-[#717BBC] mt-0.5">
                    Diperbarui {latestPort.date}
                  </p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-[#D1FAE5] text-[#059669] text-[9px] font-black uppercase tracking-wider">
                    {latestPort.status}
                  </span>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-[#8C94D8]" />
            </Link>
          ) : (
            <div className="w-full bg-white rounded-2xl p-4 text-center text-xs text-[#8C94D8] border border-[#E8ECFB]">
              Belum ada portofolio
            </div>
          )}
        </div>
      </div>

      {/* Bottom Nav */}
      <BottomNav />
    </div>
  );
}
