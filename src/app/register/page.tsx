"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, Eye, EyeOff, Phone, MapPin } from "lucide-react";
import PortCloudLogo from "@/components/PortCloudLogo";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agree, setAgree] = useState(true);

  const [formData, setFormData] = useState({
    name: "Najwa Salsabila",
    email: "najwasalsabila@gmail.com",
    password: "••••••••••••",
    confirmPassword: "••••••••••••",
    phone: "+62 812 3456 7890",
    address: "Jakarta, Indonesia",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between relative overflow-hidden select-none px-6 py-8">
      {/* Top right decorative background circles */}
      <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#3B49B8] -z-0 pointer-events-none" />
      <div className="absolute top-24 right-14 w-8 h-8 rounded-full bg-[#FF8A9A] -z-0 pointer-events-none" />
      <div className="absolute top-18 right-2 w-20 h-20 rounded-full bg-[#FFB74D] -z-0 pointer-events-none" />

      {/* Bottom left decorative background circles */}
      <div className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-[#FFB74D] -z-0 pointer-events-none" />
      <div className="absolute bottom-24 left-20 w-8 h-8 rounded-full bg-[#3B49B8] -z-0 pointer-events-none" />
      <div className="absolute bottom-6 left-12 w-24 h-24 rounded-full bg-[#FF8A9A] -z-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Logo */}
        <PortCloudLogo size="md" />

        {/* Heading */}
        <div className="w-full text-left mt-6 mb-4">
          <h1 className="text-2xl font-black text-[#323B82] tracking-tight">Buat Akun</h1>
          <p className="text-xs text-[#717BBC] font-medium mt-1">
            Mulai perjalanan portofolio kamu sekarang!
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full space-y-3.5">
          {/* Nama Lengkap */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#717BBC]">
              <User className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Nama Lengkap"
              className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-[#5B67D6] bg-white text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] text-sm font-medium shadow-sm"
              required
            />
          </div>

          {/* Email Aktif */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#717BBC]">
              <Mail className="w-5 h-5" />
            </div>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Email Aktif"
              className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-[#5B67D6] bg-white text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] text-sm font-medium shadow-sm"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#717BBC]">
              <Lock className="w-5 h-5" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Password"
              className="w-full pl-12 pr-12 py-3 rounded-full border-2 border-[#5B67D6] bg-white text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] text-sm font-medium shadow-sm"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#717BBC] hover:text-[#4B55B9] cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {/* Konfirmasi Password */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#717BBC]">
              <Lock className="w-5 h-5" />
            </div>
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              placeholder="Konfirmasi Password"
              className="w-full pl-12 pr-12 py-3 rounded-full border-2 border-[#5B67D6] bg-white text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] text-sm font-medium shadow-sm"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#717BBC] hover:text-[#4B55B9] cursor-pointer"
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {/* No. Telepon */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#717BBC]">
              <Phone className="w-5 h-5" />
            </div>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="No. Telepon"
              className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-[#5B67D6] bg-white text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] text-sm font-medium shadow-sm"
              required
            />
          </div>

          {/* Alamat Tempat Tinggal */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#717BBC]">
              <MapPin className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Alamat Tempat Tinggal"
              className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-[#5B67D6] bg-white text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] text-sm font-medium shadow-sm"
              required
            />
          </div>

          {/* S&K Checkbox */}
          <div className="pt-1">
            <label className="flex items-start gap-2.5 text-xs text-[#323B82] cursor-pointer">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded text-[#4B55B9] accent-[#4B55B9]"
                required
              />
              <span className="leading-tight">
                Saya menyetujui <span className="font-bold">Syarat dan Ketentuan</span> serta{" "}
                <span className="font-bold">Kebijakan Privasi</span> yang berlaku
              </span>
            </label>
          </div>

          {/* Daftar CTA Button */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#4B55B9] text-white font-extrabold text-base hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md mt-4 cursor-pointer"
          >
            Daftar
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center text-xs text-[#323B82] pt-5 font-semibold">
          Sudah punya akun?{" "}
          <Link href="/login" className="text-[#F59E0B] font-bold hover:underline">
            Masuk di sini
          </Link>
        </div>
      </div>
    </div>
  );
}
