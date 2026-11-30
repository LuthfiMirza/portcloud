import React from "react";

export default function LoginHeroIllustration({ className = "w-full h-44" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      <svg viewBox="0 0 340 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Floating background decorative circles */}
        <circle cx="215" cy="40" r="28" fill="#FFB74D" />
        <circle cx="310" cy="50" r="50" fill="#3A48A8" />
        <circle cx="320" cy="85" r="42" fill="#FF8A9A" />

        {/* Puzzle Pieces */}
        {/* Yellow Puzzle piece (top) */}
        <path
          d="M165 42H225V72C230 72 235 77 235 82C235 87 230 92 225 92V105H195C195 100 190 95 185 95C180 95 175 100 175 105H165V42Z"
          fill="#FFE885"
        />

        {/* Dark Blue Puzzle piece (right) */}
        <path
          d="M232 46H285V70C280 70 275 75 275 80C275 85 280 90 285 90V105H248C248 100 243 95 238 95C233 95 228 100 228 105H232V46Z"
          fill="#1C3278"
        />

        {/* Orange Puzzle piece (bottom right) */}
        <path
          d="M205 102H258V142H228C228 135 222 130 216 130C210 130 205 135 205 142H188L205 102Z"
          fill="#FFB74D"
        />

        {/* Light Blue Puzzle piece (bottom left) */}
        <path
          d="M142 80H198V125H162C162 132 156 138 148 138H125L142 80Z"
          fill="#85A3F2"
        />

        {/* Left Boy Character */}
        {/* Head */}
        <circle cx="128" cy="62" r="10" fill="#FED7B2" />
        {/* Hair */}
        <path d="M120 60C120 54 125 50 132 50C138 50 140 55 136 62C130 62 124 64 120 60Z" fill="#1E293B" />
        {/* Eyes & Smile */}
        <circle cx="132" cy="63" r="1" fill="#1E293B" />
        <path d="M130 67C132 68 134 68 135 67" stroke="#1E293B" strokeWidth="0.8" strokeLinecap="round" />
        {/* Torso */}
        <path d="M124 72L118 100H136L142 72H124Z" fill="#60A5FA" />
        {/* Arms pushing puzzle */}
        <path d="M136 78L160 88" stroke="#FED7B2" strokeWidth="4.5" strokeLinecap="round" />
        {/* Legs */}
        <path d="M118 100L114 135" stroke="#93C5FD" strokeWidth="5" strokeLinecap="round" />
        <path d="M128 100L122 138" stroke="#93C5FD" strokeWidth="5" strokeLinecap="round" />
        {/* Shoes */}
        <ellipse cx="112" cy="138" rx="4" ry="2" fill="#2563EB" />
        <ellipse cx="120" cy="141" rx="4" ry="2" fill="#2563EB" />

        {/* Right Girl Character */}
        {/* Head */}
        <circle cx="282" cy="64" r="9" fill="#FED7B2" />
        {/* Long Hair */}
        <path d="M276 62C276 56 280 52 288 52C294 52 296 58 294 65C294 72 290 82 288 88C286 85 284 75 284 70" fill="#1E293B" />
        {/* Eyes & Smile */}
        <circle cx="280" cy="65" r="1" fill="#1E293B" />
        {/* Blue Dress */}
        <path d="M277 74L266 110H290L285 74H277Z" fill="#60A5FA" />
        {/* Arms lifting puzzle */}
        <path d="M276 80L250 86" stroke="#FED7B2" strokeWidth="4" strokeLinecap="round" />
        {/* Legs */}
        <path d="M273 110L273 134" stroke="#FED7B2" strokeWidth="4" strokeLinecap="round" />
        <path d="M282 110L282 134" stroke="#FED7B2" strokeWidth="4" strokeLinecap="round" />
        {/* Boots / Shoes */}
        <path d="M270 134L275 142H268L270 134Z" fill="#3B82F6" />
        <path d="M280 134L285 142H278L280 134Z" fill="#3B82F6" />
      </svg>
    </div>
  );
}
