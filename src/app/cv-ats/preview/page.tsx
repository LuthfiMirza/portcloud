"use client";

import React, { useState } from "react";
import { Download, Share2, MapPin, Phone, Mail, Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { useApp } from "@/context/AppContext";
import { generateCvAtsPdf } from "@/utils/pdfGenerator";

export default function PreviewCvAtsPage() {
  const { user, cvDraft, experiences } = useApp();
  const [copied, setCopied] = useState(false);

  const selectedExps = experiences.filter((e) =>
    cvDraft.selectedExpIds.includes(e.id)
  );

  const handleDownload = () => {
    generateCvAtsPdf(user, selectedExps);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `CV ATS - ${user.name}`,
          text: `Lihat CV ATS standar HRD milik ${user.name} yang dibuat dengan PortCloud!`,
          url: window.location.href,
        });
      } catch {
        // Fallback
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-8 select-none">
      <div>
        <PageHeader title="Preview CV" />

        <div className="px-5">
          {/* Main Document Preview Card */}
          <div className="w-full bg-white rounded-2xl p-5 border border-[#E8ECFB] shadow-md text-left font-sans text-xs space-y-3.5">
            {/* Header ATS */}
            <div className="text-center pb-2 border-b-2 border-[#1E255E]">
              <h2 className="text-lg font-black tracking-tight text-[#1E255E]">
                {user.name.toUpperCase()}
              </h2>
              <p className="text-[9px] font-bold text-[#4B55B9] tracking-wider uppercase mt-0.5">
                MARKETING COMMUNICATION | EVENT PLANNING | BRAND COMMUNICATION
              </p>
              <div className="flex items-center justify-center gap-2 text-[8px] text-[#717BBC] mt-1 flex-wrap">
                <span className="flex items-center gap-0.5">
                  <MapPin className="w-2.5 h-2.5" />
                  {user.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-0.5">
                  <Phone className="w-2.5 h-2.5" />
                  {user.phone}
                </span>
                <span>•</span>
                <span className="flex items-center gap-0.5">
                  <Mail className="w-2.5 h-2.5" />
                  {user.email}
                </span>
              </div>
            </div>

            {/* Ringkasan Profesional */}
            <div>
              <h3 className="text-xs font-black text-[#1E255E]">Ringkasan Profesional</h3>
              <p className="text-[10px] text-[#334155] leading-relaxed mt-1">
                Mahasiswa S1 Manajemen dengan pengalaman di bidang Marketing &amp;
                Communication, khususnya dalam perencanaan dan pelaksanaan kegiatan,
                hubungan masyarakat, serta komunikasi merek. Terbiasa melakukan
                koordinasi event, membangun komunikasi dengan berbagai pihak,
                menjalankan customer engagement, dan mendukung aktivitas promosi.
              </p>
            </div>

            {/* Pengalaman Kerja */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-black text-[#1E255E]">Pengalaman Kerja</h3>

              <div>
                <h4 className="text-[11px] font-bold text-[#1E255E]">
                  Marketing Communication – Staff Intern
                </h4>
                <p className="text-[9px] text-[#64748B] italic">
                  Yayasan Indonesia Nusa Mandiri (Oktober 2026 – Sekarang)
                </p>
                <ul className="list-disc list-inside text-[9px] text-[#334155] space-y-0.5 mt-1">
                  <li>
                    Menyusun perencanaan marketing untuk mendukung peningkatan engagement
                    Universitas Nusa Mandiri.
                  </li>
                  <li>
                    Membuat laporan kegiatan marketing secara berkala setiap bulan.
                  </li>
                  <li>
                    Berpartisipasi sebagai delegasi dalam berbagai event marketing.
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[11px] font-bold text-[#1E255E]">
                  HRGA – Staff Intern
                </h4>
                <p className="text-[9px] text-[#64748B] italic">
                  AD Premier Office Park (Maret – Juni 2024)
                </p>
                <ul className="list-disc list-inside text-[9px] text-[#334155] space-y-0.5 mt-1">
                  <li>
                    Mendukung persiapan dan pelaksanaan event serta operasional kegiatan.
                  </li>
                  <li>
                    Membuat penawaran dan kontrak penyewaan ruang kantor.
                  </li>
                  <li>
                    Membantu komunikasi dan koordinasi terkait kebutuhan tenant.
                  </li>
                </ul>
              </div>
            </div>

            {/* Riwayat Pendidikan */}
            <div>
              <h3 className="text-xs font-black text-[#1E255E]">Riwayat Pendidikan</h3>
              <p className="text-[10px] font-bold text-[#1E255E] mt-0.5">
                S1 Manajemen – Universitas Nusa Mandiri
              </p>
              <p className="text-[9px] text-[#64748B] italic">
                Sedang Menempuh Pendidikan
              </p>
            </div>

            {/* Keterampilan & Kompetensi */}
            <div>
              <h3 className="text-xs font-black text-[#1E255E]">
                Keterampilan &amp; Kompetensi
              </h3>
              <p className="text-[9px] text-[#334155] leading-relaxed mt-0.5">
                Marketing Planning, Marketing Communication, Event Planning &amp;
                Coordination, Brand Communication, Customer Engagement, Public Relations,
                Sb Communication, Marketing Reporting, Administrasi dan Operasional Event
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA Buttons */}
      <div className="px-5 pt-6 space-y-3">
        <button
          type="button"
          onClick={handleDownload}
          className="w-full py-3.5 rounded-full bg-[#4B55B9] text-white font-extrabold text-sm hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
        >
          <Download className="w-4 h-4 stroke-[3]" />
          <span>Download PDF</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="w-full py-3.5 rounded-full bg-white border-2 border-[#4B55B9] text-[#4B55B9] font-extrabold text-sm hover:bg-[#F6F7FF] active:scale-98 transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 stroke-[3] text-emerald-600" />
              <span className="text-emerald-600">Link Berhasil Disalin!</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4 stroke-[2.5]" />
              <span>Bagikan</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
