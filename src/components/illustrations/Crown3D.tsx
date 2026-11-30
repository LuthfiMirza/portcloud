import React from "react";

export default function Crown3D({ className = "w-32 h-32" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
        {/* Sparkle rays */}
        <path d="M42 36L48 42" stroke="#FFD05B" strokeWidth="4" strokeLinecap="round" />
        <path d="M30 52L38 54" stroke="#FFD05B" strokeWidth="4" strokeLinecap="round" />
        <path d="M48 24L50 32" stroke="#FFD05B" strokeWidth="4" strokeLinecap="round" />

        {/* Round wooden/golden Pedestal */}
        <ellipse cx="80" cy="130" rx="36" ry="12" fill="#E6A668" />
        <ellipse cx="80" cy="126" rx="36" ry="12" fill="#FAD19D" />
        <ellipse cx="80" cy="123" rx="33" ry="10" fill="#E09756" />

        {/* Crown 3D Body */}
        {/* Crown Back shadow */}
        <path
          d="M48 64L62 82L80 50L98 82L112 64L104 112H56L48 64Z"
          fill="#D98A00"
          opacity="0.3"
        />

        {/* Crown Main Gradient / Yellow Gold */}
        <path
          d="M50 66L64 86L80 52L96 86L110 66L102 110C102 114 96 118 80 118C64 118 58 114 58 110L50 66Z"
          fill="url(#goldCrownGrad)"
        />

        {/* Crown Rim Highlight */}
        <ellipse cx="80" cy="112" rx="22" ry="6" fill="#FFE27A" />

        {/* Crown Front Fold Lighting */}
        <path
          d="M80 52L86 88L80 112L74 88L80 52Z"
          fill="#FFF3A8"
          opacity="0.85"
        />

        {/* Crown Spheres on top */}
        <circle cx="50" cy="66" r="6" fill="url(#goldBallGrad)" />
        <circle cx="80" cy="52" r="7.5" fill="url(#goldBallGrad)" />
        <circle cx="110" cy="66" r="6" fill="url(#goldBallGrad)" />

        {/* Shines on spheres */}
        <circle cx="48" cy="64" r="2" fill="#FFFFFF" />
        <circle cx="78" cy="49" r="2.5" fill="#FFFFFF" />
        <circle cx="108" cy="64" r="2" fill="#FFFFFF" />

        <defs>
          <linearGradient id="goldCrownGrad" x1="50" y1="52" x2="110" y2="118" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFE066" />
            <stop offset="0.5" stopColor="#FFC107" />
            <stop offset="1" stopColor="#E69500" />
          </linearGradient>
          <linearGradient id="goldBallGrad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#FFF2A3" />
            <stop offset="0.7" stopColor="#FFC107" />
            <stop offset="1" stopColor="#D98A00" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
