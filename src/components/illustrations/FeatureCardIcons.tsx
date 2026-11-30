import React from "react";

export function CvDoc3DIcon({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
        {/* Soft aura */}
        <circle cx="50" cy="50" r="40" fill="#EEF2FF" />

        {/* Paper Sheet */}
        <rect x="25" y="18" width="50" height="64" rx="8" fill="#FFFFFF" stroke="#DDE5FD" strokeWidth="2" />
        
        {/* Avatar circle on doc */}
        <circle cx="40" cy="35" r="7" fill="#8B95F6" />
        <rect x="52" y="30" width="16" height="3" rx="1.5" fill="#C7D2FE" />
        <rect x="52" y="36" width="12" height="3" rx="1.5" fill="#C7D2FE" />

        {/* Lines */}
        <rect x="32" y="48" width="36" height="3" rx="1.5" fill="#C7D2FE" />
        <rect x="32" y="55" width="28" height="3" rx="1.5" fill="#C7D2FE" />
        <rect x="32" y="62" width="32" height="3" rx="1.5" fill="#C7D2FE" />

        {/* Blue Checkmark circle badge */}
        <circle cx="68" cy="68" r="8" fill="#5B67D6" />
        <path d="M64 68L67 71L72 65" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Sparkles */}
        <path d="M72 20L75 16" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
        <path d="M78 24L82 24" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function VideoBulb3DIcon({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
        {/* Soft aura */}
        <circle cx="50" cy="50" r="40" fill="#EEF2FF" />

        {/* Purple 3D Video Screen */}
        <rect x="22" y="28" width="52" height="42" rx="10" fill="url(#screenGrad)" />
        {/* Play triangle */}
        <path d="M43 41L57 49L43 57V41Z" fill="#FFFFFF" />

        {/* Lightbulb on top right */}
        <g transform="translate(60, 18)">
          <circle cx="10" cy="10" r="8" fill="#FDE047" stroke="#F59E0B" strokeWidth="1.5" />
          <rect x="8" y="18" width="4" height="3" rx="1" fill="#D97706" />
          {/* Bulb shine */}
          <path d="M10 2L10 0" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16 4L18 2" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M4 4L2 2" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Sparkles */}
        <path d="M16 34L12 32" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 42L14 44" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />

        <defs>
          <linearGradient id="screenGrad" x1="22" y1="28" x2="74" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7E8AF7" />
            <stop offset="1" stopColor="#4F5BD5" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function Clapperboard3DIcon({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Sparkles */}
        <path d="M20 30L24 26" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
        <path d="M16 40L22 42" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />

        {/* Clapperboard Slate */}
        <rect x="25" y="32" width="56" height="46" rx="8" fill="#FFFFFF" stroke="#DDE5FD" strokeWidth="2" />

        {/* Clapper Top with diagonal stripes */}
        <g transform="translate(25, 22) rotate(-8)">
          <rect x="0" y="0" width="54" height="12" rx="3" fill="#3B49B8" />
          <path d="M8 0L3 12H10L15 0H8Z" fill="#FFFFFF" />
          <path d="M22 0L17 12H24L29 0H22Z" fill="#FFFFFF" />
          <path d="M36 0L31 12H38L43 0H36Z" fill="#FFFFFF" />
        </g>

        {/* Play button in slate */}
        <rect x="32" y="40" width="42" height="30" rx="6" fill="#EEF2FF" />
        <path d="M48 49L58 55L48 61V49Z" fill="#4B55B9" />
      </svg>
    </div>
  );
}
