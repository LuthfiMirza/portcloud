"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  backHref?: string;
  showBack?: boolean;
  rightElement?: React.ReactNode;
}

export default function PageHeader({
  title,
  subtitle,
  onBack,
  showBack = true,
  rightElement,
}: PageHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <div className="w-full pt-4 pb-3 px-5 flex items-center justify-between bg-transparent select-none">
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            type="button"
            onClick={handleBack}
            className="w-10 h-10 rounded-full bg-[#DDE1FA] text-[#4B55B9] flex items-center justify-center shadow-sm hover:bg-[#c9cff5] active:scale-95 transition-all cursor-pointer"
            aria-label="Kembali"
          >
            <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
          </button>
        )}
        <div>
          <h1 className="text-xl font-bold text-[#1E255E] tracking-tight">{title}</h1>
          {subtitle && <p className="text-xs text-[#717BBC]">{subtitle}</p>}
        </div>
      </div>

      {rightElement && <div>{rightElement}</div>}
    </div>
  );
}
