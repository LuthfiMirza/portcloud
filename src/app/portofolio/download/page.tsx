"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Download, Share2, ArrowLeft, Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PortCloudLogo from "@/components/PortCloudLogo";
import PdfCloud3D from "@/components/illustrations/PdfCloud3D";
import { useApp } from "@/context/AppContext";
import { generatePortfolioPdf } from "@/utils/pdfGenerator";

export default function DownloadPortofolioPage() {
  const { user, portfolioDraft, experiences } = useApp();
  const [copied, setCopied] = useState(false);

  const selectedExps = experiences.filter((e) =>
    portfolioDraft.selectedExpIds.includes(e.id)
  );

  const handleDownload = () => {
    generatePortfolioPdf(user, portfolioDraft.template, selectedExps);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Portofolio - ${user.name}`,
          text: `Lihat portofolio ${user.name} yang dibuat dengan PortCloud!`,
          url: window.location.href,
        });
      } catch {
        // Fallback to copy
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
        <PageHeader title="Download Portofolio" backHref="/portofolio" />

        <div className="px-5 flex flex-col items-center text-center mt-2">
          {/* Logo */}
          <PortCloudLogo size="sm" />

          {/* 3D PDF Cloud Illustration */}
          <PdfCloud3D className="w-48 h-48 my-2" />

          {/* Headings */}
          <h2 className="text-2xl font-black text-[#3B49B8] tracking-tight">
            Portofolio kamu siap!
          </h2>
          <p className="text-xs text-[#717BBC] font-medium mt-2 max-w-[280px] leading-relaxed">
            Portofolio kamu telah berhasil dibuat dan siap untuk diunduh atau dibagikan.
          </p>

          {/* Action Buttons */}
          <div className="w-full space-y-3 mt-8">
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

          {/* Return link */}
          <div className="pt-6">
            <Link
              href="/portofolio"
              className="inline-flex items-center gap-1.5 text-xs text-[#4B55B9] font-bold hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Kembali ke Portofolio</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
