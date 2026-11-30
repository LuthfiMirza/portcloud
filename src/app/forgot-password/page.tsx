"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, ArrowLeft } from "lucide-react";
import PortCloudLogo from "@/components/PortCloudLogo";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("najwasalsabila@gmail.com");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/verify-otp");
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between relative overflow-hidden select-none px-6 py-10">
      {/* Decorative circles */}
      <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-[#3B49B8] -z-0 pointer-events-none" />
      <div className="absolute top-28 right-16 w-8 h-8 rounded-full bg-[#FF8A9A] -z-0 pointer-events-none" />
      <div className="absolute top-22 right-4 w-20 h-20 rounded-full bg-[#FFB74D] -z-0 pointer-events-none" />

      <div className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-[#FFB74D] -z-0 pointer-events-none" />
      <div className="absolute bottom-24 left-20 w-8 h-8 rounded-full bg-[#3B49B8] -z-0 pointer-events-none" />
      <div className="absolute bottom-6 left-12 w-24 h-24 rounded-full bg-[#FF8A9A] -z-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Logo */}
        <PortCloudLogo size="md" />

        {/* Heading */}
        <div className="w-full text-center mt-12 mb-6">
          <h1 className="text-2xl font-black text-[#323B82] tracking-tight">
            Lupa Kata Sandi?
          </h1>
          <p className="text-sm text-[#717BBC] font-medium mt-2 px-6">
            Masukkan email yang terdaftar untuk memulihkan kata sandi
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full space-y-5 mt-2">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#717BBC]">
              <Mail className="w-5 h-5" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Kirim kode ke Email"
              className="w-full pl-12 pr-4 py-3.5 rounded-full border-2 border-[#5B67D6] bg-white text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] text-sm font-medium shadow-sm"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#4B55B9] text-white font-extrabold text-base hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md cursor-pointer"
          >
            Kirim Kode Verifikasi
          </button>

          <div className="text-center pt-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm text-[#4B55B9] font-bold hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Masuk
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
