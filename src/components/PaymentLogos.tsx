import React from "react";

export function QrisLogo({ className = "h-5" }: { className?: string }) {
  return (
    <div className={`flex items-center font-black tracking-tighter text-[#1E255E] ${className}`}>
      <span className="text-sm font-extrabold font-mono tracking-tight text-[#0F172A] border border-[#1E255E] px-1 py-0.5 rounded leading-none">
        QRIS
      </span>
    </div>
  );
}

export function GopayLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <div className={`rounded-full bg-[#00AED6] flex items-center justify-center shrink-0 text-white ${className}`}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2.5" fill="none" />
        <circle cx="12" cy="12" r="4" fill="white" />
      </svg>
    </div>
  );
}

export function DanaLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <div className={`rounded-full bg-[#118EEA] flex items-center justify-center shrink-0 text-white font-bold text-xs ${className}`}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12Z" fill="#118EEA" />
        <path d="M8 9H16L12 16L8 9Z" fill="white" />
      </svg>
    </div>
  );
}

export function ShopeepayLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <div className={`rounded-full bg-[#EE4D2D] flex items-center justify-center shrink-0 text-white font-bold text-xs ${className}`}>
      <span className="font-extrabold text-[13px] italic">S</span>
    </div>
  );
}

export function BankVaLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <div className={`rounded-full bg-[#3B49B8] flex items-center justify-center shrink-0 text-white ${className}`}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M12 2L2 7V9H22V7L12 2ZM4 11H7V18H4V11ZM10 11H13V18H10V11ZM17 11H20V18H17V11ZM2 20V22H22V20H2Z" />
      </svg>
    </div>
  );
}
