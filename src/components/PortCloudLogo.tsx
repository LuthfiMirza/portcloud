import React from "react";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  taglineColor?: string;
}

export default function PortCloudLogo({
  className = "",
  showTagline = false,
  size = "md",
}: LogoProps) {
  const sizeMap = {
    sm: { icon: 32, text: "text-lg", tagline: "text-xs" },
    md: { icon: 44, text: "text-2xl", tagline: "text-sm" },
    lg: { icon: 56, text: "text-3xl", tagline: "text-base" },
    xl: { icon: 72, text: "text-4xl", tagline: "text-lg" },
  };

  const current = sizeMap[size];

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Cloud & P mark */}
      <div className="relative flex items-center justify-center">
        <svg
          width={current.icon}
          height={current.icon * 0.8}
          viewBox="0 0 100 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Back cloud shape */}
          <path
            d="M28 65C15.8497 65 6 55.1503 6 43C6 32.2212 13.7844 23.2562 24.0805 21.3653C27.5303 9.17646 38.6947 0 52 0C68.5685 0 82 13.4315 82 30C82 31.4286 81.8997 32.8337 81.7058 34.2081C89.1916 36.6341 94.6 43.6841 94.6 52C94.6 62.4934 86.0934 71 75.6 71H28C28 69 28 67 28 65Z"
            fill="#9AA5F3"
            opacity="0.85"
          />
          {/* Front cloud overlay */}
          <path
            d="M32 74C21.5 74 13 65.5 13 55C13 45.4 20.1 37.4 29.5 36.1C33.2 23.8 44.5 15 58 15C74 15 87 28 87 44C87 45.4 86.9 46.8 86.7 48.1C93.5 50.4 98.4 56.8 98.4 64.4C98.4 73.9 90.7 81.6 81.2 81.6H32V74Z"
            fill="#4B55B9"
          />
          {/* White stylized 'P' loop inside cloud */}
          <path
            d="M45 28C53.2843 28 60 34.7157 60 43C60 51.2843 53.2843 58 45 58C43.5 58 42 57.5 41 57V68C41 70.2091 39.2091 72 37 72C34.7909 72 33 70.2091 33 68V36C33 31.5817 36.5817 28 41 28H45ZM45 36H41V50C42.2 50 43.5 50 45 50C48.866 50 52 46.866 52 43C52 39.134 48.866 36 45 36Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Brand Name */}
      <div className={`font-extrabold tracking-tight mt-1 flex items-center ${current.text}`}>
        <span className="text-[#323B82]">Port</span>
        <span className="text-[#699BF7]">Cloud</span>
      </div>

      {/* Tagline */}
      {showTagline && (
        <div className={`text-[#323B82] font-bold text-center mt-2 leading-tight ${current.tagline}`}>
          <div>Easy to Build,</div>
          <div>Ready to Shine!</div>
        </div>
      )}
    </div>
  );
}
