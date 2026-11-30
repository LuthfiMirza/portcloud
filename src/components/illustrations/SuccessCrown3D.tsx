import React from "react";

export default function SuccessCrown3D({ className = "w-36 h-36" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-xl">
        {/* Sparkle rays */}
        <path d="M42 32L48 40" stroke="#FFC107" strokeWidth="4" strokeLinecap="round" />
        <path d="M30 50L38 52" stroke="#FFC107" strokeWidth="4" strokeLinecap="round" />
        <path d="M52 22L54 30" stroke="#FFC107" strokeWidth="4" strokeLinecap="round" />

        {/* Purple Crown 3D Body */}
        <path
          d="M48 62L64 84L82 48L100 84L116 62L108 114C108 118 98 122 82 122C66 122 56 118 56 114L48 62Z"
          fill="url(#purpleCrownGrad)"
        />

        {/* Spheres on tips */}
        <circle cx="48" cy="62" r="6" fill="#8B95F6" />
        <circle cx="82" cy="48" r="7.5" fill="#8B95F6" />
        <circle cx="116" cy="62" r="6" fill="#8B95F6" />

        <circle cx="46" cy="60" r="2" fill="#FFFFFF" />
        <circle cx="80" cy="45" r="2.5" fill="#FFFFFF" />
        <circle cx="114" cy="60" r="2" fill="#FFFFFF" />

        {/* Crown Rim */}
        <ellipse cx="82" cy="114" rx="26" ry="7" fill="#4B55B9" />

        {/* White Checkmark on Crown Face */}
        <path
          d="M68 86L78 96L98 74"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Green Badge with Checkmark at bottom right */}
        <g transform="translate(100, 84)">
          {/* Green Star/Badge */}
          <path
            d="M14 0L17.5 4.5L23 4.5L24.5 9.8L29 13L27.5 18.2L30 23L26 27L26 32.5L20.5 33.5L17.5 38L12.5 35.5L8 38L5 33.5L0 32.5L0 27L-4 23L-1.5 18.2L-3 13L1.5 9.8L3 4.5L8.5 4.5L12 0L14 0Z"
            fill="#10B981"
          />
          <circle cx="13" cy="19" r="14" fill="#10B981" />
          <path
            d="M8 19L11.5 22.5L18 15.5"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <defs>
          <linearGradient id="purpleCrownGrad" x1="48" y1="48" x2="116" y2="122" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7E8AF7" />
            <stop offset="0.6" stopColor="#5B67D6" />
            <stop offset="1" stopColor="#3C46A2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
