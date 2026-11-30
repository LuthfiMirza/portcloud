"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Clock } from "lucide-react";
import PortCloudLogo from "@/components/PortCloudLogo";

export default function VerifyOtpPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(299); // 04:59 in seconds
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleChange = (val: string, index: number) => {
    if (!/^\d*$/.test(val)) return;

    const newOtp = [...otp];
    newOtp[index] = val.slice(-1);
    setOtp(newOtp);

    // Auto advance
    if (val && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted) {
      const newOtp = [...otp];
      for (let i = 0; i < pasted.length; i++) {
        newOtp[i] = pasted[i];
      }
      setOtp(newOtp);
      const nextIdx = Math.min(pasted.length, 5);
      inputRefs.current[nextIdx]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between relative overflow-hidden select-none px-6 py-8">
      {/* Back button */}
      <div className="relative z-20 flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="w-10 h-10 rounded-full bg-[#DDE1FA] text-[#4B55B9] flex items-center justify-center shadow-sm hover:bg-[#c9cff5] active:scale-95 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>
      </div>

      {/* Decorative background circles */}
      <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-[#3B49B8] -z-0 pointer-events-none" />
      <div className="absolute top-28 right-16 w-8 h-8 rounded-full bg-[#FF8A9A] -z-0 pointer-events-none" />
      <div className="absolute top-22 right-4 w-20 h-20 rounded-full bg-[#FFB74D] -z-0 pointer-events-none" />

      <div className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-[#FFB74D] -z-0 pointer-events-none" />
      <div className="absolute bottom-24 left-20 w-8 h-8 rounded-full bg-[#3B49B8] -z-0 pointer-events-none" />
      <div className="absolute bottom-6 left-12 w-24 h-24 rounded-full bg-[#FF8A9A] -z-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center flex-1 justify-center -mt-12">
        {/* Logo */}
        <PortCloudLogo size="md" />

        {/* Heading */}
        <div className="w-full text-center mt-8 mb-6">
          <h1 className="text-2xl font-black text-[#323B82] tracking-tight">
            Verifikasi Kode OTP
          </h1>
          <p className="text-xs text-[#717BBC] font-medium mt-2 leading-relaxed px-4">
            Masukkan 6 digit kode OTP yang Telah dikirim ke Email kamu di{" "}
            <span className="font-bold text-[#4B55B9] underline block mt-0.5">
              najwasalsabila@gmail.com
            </span>
          </p>
        </div>

        {/* OTP Input Boxes */}
        <form onSubmit={handleVerify} className="w-full">
          <div className="flex items-center justify-between gap-2 px-1 my-4">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                onPaste={handlePaste}
                className="w-12 h-14 rounded-2xl border-2 border-[#5B67D6] bg-white text-center text-xl font-black text-[#1E255E] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] shadow-sm"
              />
            ))}
          </div>

          {/* Countdown timer */}
          <div className="flex items-center justify-center gap-1.5 text-xs text-[#717BBC] font-medium mt-4">
            <Clock className="w-4 h-4 text-[#717BBC]" />
            <span>Kode berlaku selama</span>
            <span className="font-bold text-[#4B55B9]">{formatTime(timeLeft)}</span>
          </div>

          {/* Verifikasi Button */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#4B55B9] text-white font-extrabold text-base hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md mt-6 cursor-pointer"
          >
            Verifikasi
          </button>
        </form>

        {/* Resend link */}
        <div className="text-center text-xs text-[#717BBC] pt-6 font-medium">
          Belum menerima kode?{" "}
          <button
            type="button"
            onClick={() => setTimeLeft(299)}
            className="text-[#F59E0B] font-bold hover:underline cursor-pointer"
          >
            Kirim Ulang
          </button>
        </div>
      </div>
    </div>
  );
}
