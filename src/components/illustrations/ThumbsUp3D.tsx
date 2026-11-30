import React from "react";

export default function ThumbsUp3D({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Sparkles */}
        <path d="M78 30L84 26" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        <path d="M80 40L88 40" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        <path d="M78 50L84 54" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />

        {/* Soft Lavender Bubble */}
        <path
          d="M25 40C25 26 36 15 50 15H70C84 15 95 26 95 40V65C95 79 84 90 70 90H45L30 100V88C27 85 25 80 25 75V40Z"
          fill="#EEF2FF"
          stroke="#DDE1FA"
          strokeWidth="2"
        />

        {/* 3D Thumbs Up in Purple/Blue */}
        <g transform="translate(42, 34)">
          {/* Thumb */}
          <path
            d="M8 18V26C8 30 12 34 16 34H28C32 34 34 30 34 26L36 16C36 14 34 12 32 12H24C24 12 26 6 24 2C22 -2 18 0 16 4L12 14C10 16 8 18 8 18Z"
            fill="#5D68D6"
          />
          {/* Cuff */}
          <rect x="0" y="16" width="7" height="18" rx="2" fill="#4B55B9" />
          {/* Shading */}
          <path
            d="M16 12C18 12 24 12 24 12C26 6 24 2 22 0C20 4 18 8 14 12H16Z"
            fill="#8B95F6"
          />
        </g>
      </svg>
    </div>
  );
}
