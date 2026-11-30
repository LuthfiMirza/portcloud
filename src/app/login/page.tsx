"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Lock, Eye, EyeOff } from "lucide-react";
import PortCloudLogo from "@/components/PortCloudLogo";
import LoginHeroIllustration from "@/components/illustrations/LoginHeroIllustration";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [emailOrUsername, setEmailOrUsername] = useState("najwasalsabila@gmail.com");
  const [password, setPassword] = useState("••••••••••••");
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between relative overflow-hidden select-none">
      {/* Top Section */}
      <div className="pt-8 px-6 pb-2 z-10">
        <div className="flex items-start justify-between">
          <div>
            <PortCloudLogo size="md" showTagline={true} />
          </div>
        </div>
      </div>

      {/* Hero Illustration */}
      <div className="w-full px-2 z-10 -mt-2">
        <LoginHeroIllustration className="w-full h-44" />
      </div>

      {/* Blue Wave Lower Section */}
      <div className="w-full bg-[#4B55B9] rounded-t-[36px] pt-8 pb-10 px-6 flex-1 shadow-[0_-10px_30px_rgba(75,85,185,0.2)] z-20 flex flex-col justify-between">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email or Username Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/80">
              <User className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={emailOrUsername}
              onChange={(e) => setEmailOrUsername(e.target.value)}
              placeholder="Email atau username"
              className="w-full pl-12 pr-4 py-3.5 rounded-full border border-white/60 bg-transparent text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white text-sm font-medium"
              required
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/80">
              <Lock className="w-5 h-5" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full pl-12 pr-12 py-3.5 rounded-full border border-white/60 bg-transparent text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white text-sm font-medium"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-white/80 hover:text-white cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-xs text-white/90 px-1 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded text-[#4B55B9] accent-white"
              />
              <span className="font-semibold">Ingat saya</span>
            </label>
            <Link
              href="/forgot-password"
              className="font-bold hover:underline"
            >
              Lupa password?
            </Link>
          </div>

          {/* Masuk CTA Button */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#DDE1FA] text-[#4B55B9] font-extrabold text-base hover:bg-white active:scale-98 transition-all shadow-md mt-2 cursor-pointer"
          >
            Masuk
          </button>

          <div className="text-center text-white/80 text-xs py-1">atau</div>

          {/* Continue with Google */}
          <button
            type="button"
            onClick={() => router.push("/")}
            className="w-full py-3.5 rounded-full bg-white text-[#1E255E] font-bold text-sm flex items-center justify-center gap-3 hover:bg-slate-50 active:scale-98 transition-all shadow-md cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
              />
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
              />
              <path
                fill="#FBBC05"
                d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 14.5s.7 4.8 1.9 7.2l3.7-2.9z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 17C3.7 20.7 7.5 24 12 24z"
              />
            </svg>
            <span>Lanjut dengan Google</span>
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center text-xs text-white/90 pt-6">
          Belum punya akun?{" "}
          <Link href="/register" className="font-extrabold underline text-white">
            Daftar di sini
          </Link>
        </div>
      </div>
    </div>
  );
}
