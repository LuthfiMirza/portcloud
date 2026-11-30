import React from "react";

export default function PdfCloud3D({ className = "w-44 h-44" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Sparkles & confetti dots */}
        <circle cx="68" cy="62" r="5" fill="#FBBF24" />
        <circle cx="60" cy="100" r="10" fill="#FDE68A" />
        <circle cx="140" cy="74" r="8" fill="#FCD34D" />
        <rect x="145" y="102" width="10" height="10" transform="rotate(45 145 102)" fill="#F59E0B" />
        <rect x="36" y="98" width="8" height="8" transform="rotate(45 36 98)" fill="#F59E0B" />

        {/* Soft Lavender Cloud background */}
        <path
          d="M60 145C42 145 30 132 30 115C30 99 42 87 56 85C61 68 76 55 95 55C118 55 137 72 138 95C148 97 156 106 156 117C156 132 144 145 128 145H60Z"
          fill="#DDE5FD"
          opacity="0.8"
        />

        {/* 3D Document Sheet */}
        <g transform="translate(70, 68)">
          {/* Main White Paper Sheet with folded corner */}
          <rect x="0" y="0" width="60" height="76" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <path d="M46 0H60V14H46V0Z" fill="#3B82F6" opacity="0.9" />

          {/* Lines on paper */}
          <rect x="10" y="18" width="40" height="4" rx="2" fill="#93C5FD" />
          <rect x="10" y="28" width="40" height="4" rx="2" fill="#93C5FD" />
          <rect x="10" y="38" width="30" height="4" rx="2" fill="#93C5FD" />
          <rect x="10" y="48" width="16" height="4" rx="2" fill="#93C5FD" />

          {/* Dark Blue Ribbon on right */}
          <rect x="52" y="18" width="8" height="46" rx="2" fill="#3B49B8" />

          {/* Pill Badge PDF */}
          <g transform="translate(38, 48)">
            <rect x="0" y="0" width="40" height="22" rx="10" fill="#3B49B8" />
            <text x="20" y="15" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              PDF
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
