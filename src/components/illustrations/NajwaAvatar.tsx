import React from "react";

export default function NajwaAvatar({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <div className={`relative rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm bg-[#FFE8D6] ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Background circle */}
        <circle cx="50" cy="50" r="50" fill="#FFE3D1" />
        
        {/* Hijab Base (Dark Charcoal / Black) */}
        <path
          d="M50 14C33 14 24 28 24 48C24 68 28 85 36 92C44 97 56 97 64 92C72 85 76 68 76 48C76 28 67 14 50 14Z"
          fill="#1E232A"
        />

        {/* Face Oval */}
        <ellipse cx="50" cy="52" rx="20" ry="24" fill="#FFDFC4" />

        {/* Inner Hijab wrap framing face */}
        <path
          d="M32 46C32 34 40 26 50 26C60 26 68 34 68 46C68 62 60 70 50 70C40 70 32 62 32 46Z"
          fill="#2D333B"
          opacity="0.3"
        />
        <ellipse cx="50" cy="53" rx="17" ry="20" fill="#FED7B2" />

        {/* Eyebrows */}
        <path d="M40 44C43 43 45 44 47 45" stroke="#4A3B32" strokeWidth="2" strokeLinecap="round" />
        <path d="M60 44C57 43 55 44 53 45" stroke="#4A3B32" strokeWidth="2" strokeLinecap="round" />

        {/* Eyes with glasses */}
        <circle cx="43" cy="51" r="3" fill="#1E232A" />
        <circle cx="57" cy="51" r="3" fill="#1E232A" />
        <circle cx="44.2" cy="49.8" r="1" fill="#FFFFFF" />
        <circle cx="58.2" cy="49.8" r="1" fill="#FFFFFF" />

        {/* Glasses (Black round frames) */}
        <circle cx="43" cy="51" r="7.5" stroke="#1E232A" strokeWidth="2" fill="none" />
        <circle cx="57" cy="51" r="7.5" stroke="#1E232A" strokeWidth="2" fill="none" />
        <path d="M50.5 51H49.5" stroke="#1E232A" strokeWidth="2" strokeLinecap="round" />

        {/* Cute blush */}
        <ellipse cx="37" cy="57" rx="3" ry="1.5" fill="#F87171" opacity="0.6" />
        <ellipse cx="63" cy="57" rx="3" ry="1.5" fill="#F87171" opacity="0.6" />

        {/* Smile */}
        <path d="M46 61C48 63 52 63 54 61" stroke="#8C4A38" strokeWidth="2" strokeLinecap="round" />

        {/* Hijab wrap over shoulder */}
        <path
          d="M20 90C22 75 35 70 50 70C65 70 78 75 80 90L85 100H15L20 90Z"
          fill="#1E232A"
        />

        {/* Striped collar / inner blouse */}
        <path d="M42 74H58V86H42V74Z" fill="#F8FAFC" />
        <path d="M42 77H58" stroke="#1E232A" strokeWidth="1.5" />
        <path d="M42 81H58" stroke="#1E232A" strokeWidth="1.5" />

        {/* Dark Vest */}
        <path d="M30 84L42 74V95L25 100H15L30 84Z" fill="#2C3440" />
        <path d="M70 84L58 74V95L75 100H85L70 84Z" fill="#2C3440" />
      </svg>
    </div>
  );
}
