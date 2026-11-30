"use client";

import React from "react";
import Link from "next/link";
import { Crown } from "lucide-react";

interface PaywallModalProps {
  featureName?: string;
}

export default function PaywallModal({ featureName = "fitur ini" }: PaywallModalProps) {
  return (
    <div className="absolute inset-0 z-40 bg-[#F6F7FF]/70 backdrop-blur-md flex items-center justify-center p-6 pb-24">
      <div className="w-full bg-white rounded-3xl p-6 pt-10 shadow-2xl border-2 border-[#5B67D6] relative flex flex-col items-center text-center animate-in fade-in zoom-in-95 duration-200">
        {/* Floating Crown Circle Icon */}
        <div className="absolute -top-12 w-24 h-24 rounded-full bg-[#5B67D6] flex items-center justify-center shadow-lg border-4 border-white">
          <Crown className="w-12 h-12 text-[#FFD05B] fill-[#FFD05B] drop-shadow-md" />
        </div>

        {/* Message */}
        <h3 className="text-xl font-bold text-[#3B49B8] leading-snug mt-4 px-2">
          Untuk mengakses {featureName}, silahkan upgrade ke Pro!
        </h3>

        {/* CTA Button */}
        <Link
          href="/pro"
          className="mt-6 w-full py-3.5 px-6 rounded-full bg-[#4B55B9] hover:bg-[#3D46A3] active:scale-95 text-white font-bold text-center shadow-md transition-all block"
        >
          Upgrade ke Pro
        </Link>
      </div>
    </div>
  );
}
