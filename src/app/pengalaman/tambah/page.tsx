"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  MapPin,
  Calendar,
  FileText,
  UploadCloud,
  ChevronDown,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { useApp } from "@/context/AppContext";

export default function TambahPengalamanPage() {
  const router = useRouter();
  const { addExperience } = useApp();

  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("Magang");
  const [startPeriod, setStartPeriod] = useState("Oktober 2026");
  const [endPeriod, setEndPeriod] = useState("Sekarang");
  const [description, setDescription] = useState("");
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role || !company) return;

    const category =
      jobType === "Volunteer"
        ? "Volunteer"
        : jobType === "Organisasi"
        ? "Organisasi"
        : "Magang";

    addExperience({
      role,
      company,
      location: location || "Jakarta, Indonesia",
      category,
      jobType,
      period: `${startPeriod} - ${endPeriod}`,
      description:
        description ||
        "Bertanggung jawab atas pengelolaan kegiatan dan pelaporan kinerja berkala.",
      attachmentName: fileName || "Bukti_Keikutsertaan.pdf",
    });

    router.push("/pengalaman");
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-8 select-none">
      <div>
        <PageHeader title="Tambah Pengalaman" />

        <form onSubmit={handleSubmit} className="px-5 space-y-4">
          {/* Posisi / Peran */}
          <div>
            <label className="text-xs font-bold text-[#1E255E] block mb-1">
              Posisi / Peran
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#4B55B9]">
                <Briefcase className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Contoh: Marketing Intern"
                className="w-full pl-10 pr-4 py-3 rounded-2xl border border-[#E2E5F8] bg-white text-xs font-medium text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] shadow-xs"
                required
              />
            </div>
          </div>

          {/* Nama Perusahaan / Organisasi */}
          <div>
            <label className="text-xs font-bold text-[#1E255E] block mb-1">
              Nama Perusahaan / Organisasi
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#4B55B9]">
                <Building2 className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Contoh: PT Kreatif Digital Indonesia"
                className="w-full pl-10 pr-4 py-3 rounded-2xl border border-[#E2E5F8] bg-white text-xs font-medium text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] shadow-xs"
                required
              />
            </div>
          </div>

          {/* Lokasi */}
          <div>
            <label className="text-xs font-bold text-[#1E255E] block mb-1">Lokasi</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#4B55B9]">
                <MapPin className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Contoh: Jakarta, Indonesia"
                className="w-full pl-10 pr-4 py-3 rounded-2xl border border-[#E2E5F8] bg-white text-xs font-medium text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] shadow-xs"
              />
            </div>
          </div>

          {/* Jenis Pekerjaan */}
          <div>
            <label className="text-xs font-bold text-[#1E255E] block mb-1">
              Jenis Pekerjaan
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#4B55B9]">
                <Briefcase className="w-4 h-4" />
              </div>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="w-full pl-10 pr-10 py-3 rounded-2xl border border-[#E2E5F8] bg-white text-xs font-medium text-[#1E255E] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] shadow-xs appearance-none cursor-pointer"
              >
                <option value="Magang">Magang / Internship</option>
                <option value="Volunteer">Volunteer</option>
                <option value="Organisasi">Organisasi Kampus</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#8C94D8]">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Periode */}
          <div>
            <label className="text-xs font-bold text-[#1E255E] block mb-1">Periode</label>
            <div className="flex items-center gap-2">
              {/* Start */}
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#4B55B9]">
                  <Calendar className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={startPeriod}
                  onChange={(e) => setStartPeriod(e.target.value)}
                  placeholder="Bulan, Tahun"
                  className="w-full pl-9 pr-6 py-2.5 rounded-2xl border border-[#E2E5F8] bg-white text-xs font-medium text-[#1E255E] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] shadow-xs"
                />
                <ChevronDown className="w-3.5 h-3.5 text-[#8C94D8] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <span className="text-[#8C94D8] font-bold">—</span>

              {/* End */}
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#4B55B9]">
                  <Calendar className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={endPeriod}
                  onChange={(e) => setEndPeriod(e.target.value)}
                  placeholder="Bulan, Tahun"
                  className="w-full pl-9 pr-6 py-2.5 rounded-2xl border border-[#E2E5F8] bg-white text-xs font-medium text-[#1E255E] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] shadow-xs"
                />
                <ChevronDown className="w-3.5 h-3.5 text-[#8C94D8] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Deskripsi */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-[#1E255E] block">Deskripsi</label>
              <span className="text-[10px] text-[#8C94D8] font-semibold">
                {description.length}/300
              </span>
            </div>
            <div className="relative">
              <div className="absolute top-3 left-3 text-[#4B55B9]">
                <FileText className="w-4 h-4" />
              </div>
              <textarea
                rows={3}
                maxLength={300}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Jelaskan tugas, tanggung jawab, dan Pencapaian secara singkat ..."
                className="w-full pl-9 pr-4 py-3 rounded-2xl border border-[#E2E5F8] bg-white text-xs font-medium text-[#1E255E] placeholder-[#8C94D8] focus:outline-none focus:ring-2 focus:ring-[#4B55B9] shadow-xs resize-none"
              />
            </div>
          </div>

          {/* Upload Bukti Keikutsertaan */}
          <div>
            <label className="text-xs font-bold text-[#1E255E] block mb-1">
              Upload Bukti Keikutsertaan
            </label>
            <label className="w-full p-5 rounded-2xl border-2 border-dashed border-[#5B67D6] bg-white/70 hover:bg-white flex flex-col items-center justify-center text-center cursor-pointer transition-all shadow-xs block">
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                className="hidden"
              />
              <UploadCloud className="w-8 h-8 text-[#4B55B9] mb-1" />
              <span className="text-xs font-bold text-[#1E255E] block">
                {fileName || "Unggah File"}
              </span>
              <span className="text-[10px] text-[#717BBC] block mt-0.5">
                PDF, JPG atau PNG (Maks 10 MB)
              </span>
            </label>
          </div>

          {/* CTA Simpan */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#4B55B9] text-white font-extrabold text-sm hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md cursor-pointer"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
