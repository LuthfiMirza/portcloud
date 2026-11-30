"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CreditCard,
  GraduationCap,
  Users,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Archive,
  ArrowRight,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Stepper from "@/components/Stepper";
import NajwaAvatar from "@/components/illustrations/NajwaAvatar";
import { useApp } from "@/context/AppContext";

function BuatPortofolioContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialStep = Number(searchParams.get("step")) || 1;

  const {
    user,
    experiences,
    portfolioDraft,
    setPortfolioDraft,
    addPortfolio,
  } = useApp();

  const [currentStep, setCurrentStep] = useState(initialStep);
  const [activeSlide, setActiveSlide] = useState(1);

  const steps = [
    { id: 1, label: "Tujuan" },
    { id: 2, label: "Pengalaman" },
    { id: 3, label: "Pilih Template" },
    { id: 4, label: "Preview" },
  ];

  const goals = [
    { id: "Pekerjaan", label: "Pekerjaan", icon: CreditCard },
    { id: "Magang", label: "Magang", icon: GraduationCap },
    { id: "Volunteer", label: "Volunteer", icon: Users },
    { id: "Beasiswa", label: "Beasiswa", icon: Award },
  ];

  const templates: {
    id: "Minimalis Portofolio" | "Simple Portofolio" | "Soft-Pink Portofolio";
    name: string;
    theme: string;
    bgGrad: string;
    textCol: string;
  }[] = [
    {
      id: "Minimalis Portofolio",
      name: "Minimalis Portofolio",
      theme: "Purple | White",
      bgGrad: "bg-gradient-to-r from-[#6366F1] to-[#A5B4FC]",
      textCol: "text-[#4F46E5]",
    },
    {
      id: "Simple Portofolio",
      name: "Simple Portofolio",
      theme: "Navy | White",
      bgGrad: "bg-gradient-to-r from-[#1E3A8A] to-[#60A5FA]",
      textCol: "text-[#1E3A8A]",
    },
    {
      id: "Soft-Pink Portofolio",
      name: "Soft-Pink Portofolio",
      theme: "Pink | White",
      bgGrad: "bg-gradient-to-r from-[#F43F5E] to-[#FDA4AF]",
      textCol: "text-[#E11D48]",
    },
  ];

  const toggleExp = (id: string) => {
    setPortfolioDraft((prev) => {
      const exists = prev.selectedExpIds.includes(id);
      const updated = exists
        ? prev.selectedExpIds.filter((e) => e !== id)
        : [...prev.selectedExpIds, id];
      return { ...prev, selectedExpIds: updated };
    });
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Step 4: Generate
      addPortfolio({
        title: "Portofolio Pekerjaan",
        subtitle: "Marketing Communication",
        template: portfolioDraft.template,
        goal: portfolioDraft.goal,
        selectedExpIds: portfolioDraft.selectedExpIds,
      });
      router.push("/portofolio/download");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    } else {
      router.push("/portofolio");
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-8 select-none">
      <div>
        <PageHeader title="Buat Portofolio" onBack={handleBack} />

        {/* Stepper */}
        <Stepper steps={steps} currentStep={currentStep} />

        <div className="px-5 mt-2">
          {/* STEP 1: TUJUAN */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <h2 className="text-base font-black text-[#1E255E]">Apa tujuanmu?</h2>

              <div className="grid grid-cols-2 gap-3.5">
                {goals.map((goal) => {
                  const Icon = goal.icon;
                  const isSelected = portfolioDraft.goal === goal.id;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() =>
                        setPortfolioDraft((prev) => ({ ...prev, goal: goal.id }))
                      }
                      className={`p-6 rounded-3xl border transition-all flex flex-col items-center justify-center text-center cursor-pointer ${
                        isSelected
                          ? "bg-[#DDE1FA] border-[#5B67D6] shadow-xs"
                          : "bg-white border-[#E8ECFB] hover:border-[#4B55B9]/40"
                      }`}
                    >
                      <div className="w-14 h-14 rounded-2xl bg-[#EEF2FF] text-[#4B55B9] flex items-center justify-center mb-3">
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="text-sm font-bold text-[#1E255E]">
                        {goal.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: PILIH PENGALAMAN */}
          {currentStep === 2 && (
            <div className="space-y-3.5">
              <h2 className="text-base font-black text-[#1E255E]">Pilih Pengalaman</h2>

              <div className="space-y-3">
                {experiences.map((exp) => {
                  const isChecked = portfolioDraft.selectedExpIds.includes(exp.id);
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => toggleExp(exp.id)}
                      className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between text-left cursor-pointer ${
                        isChecked
                          ? "bg-white border-[#5B67D6] shadow-xs ring-1 ring-[#5B67D6]"
                          : "bg-white border-[#E8ECFB]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${exp.iconBg} ${exp.iconColor}`}
                        >
                          <Archive className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[#1E255E]">
                            {exp.role}
                          </h4>
                          <p className="text-xs text-[#717BBC]">
                            {exp.company} {exp.dept ? `| ${exp.dept}` : ""}
                          </p>
                          <p className="text-[10px] text-[#8C94D8] italic mt-0.5">
                            {exp.period}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                          isChecked
                            ? "bg-[#4B55B9] text-white"
                            : "border-2 border-[#8C94D8] bg-white"
                        }`}
                      >
                        {isChecked && <CheckCircle2 className="w-6 h-6 fill-[#4B55B9] text-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: PILIH TEMPLATE */}
          {currentStep === 3 && (
            <div className="space-y-3.5">
              <h2 className="text-base font-black text-[#1E255E]">Pilih Template</h2>

              <div className="space-y-3">
                {templates.map((tpl) => {
                  const isSelected = portfolioDraft.template === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() =>
                        setPortfolioDraft((prev) => ({ ...prev, template: tpl.id }))
                      }
                      className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between text-left cursor-pointer ${
                        isSelected
                          ? "bg-white border-[#5B67D6] shadow-xs ring-1 ring-[#5B67D6]"
                          : "bg-white border-[#E8ECFB]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        {/* Mini thumbnail */}
                        <div
                          className={`w-20 h-14 rounded-xl ${tpl.bgGrad} p-1.5 flex flex-col justify-between text-white shrink-0 shadow-xs relative overflow-hidden`}
                        >
                          <span className="text-[7px] font-black uppercase tracking-tight">
                            Portfolio
                          </span>
                          <span className="text-[5px] text-white/90">
                            Your Experience, One Portfolio.
                          </span>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-[#1E255E]">{tpl.name}</h4>
                          <p className="text-xs text-[#717BBC]">{tpl.theme}</p>
                        </div>
                      </div>

                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                          isSelected
                            ? "bg-[#4B55B9] text-white"
                            : "border-2 border-[#8C94D8] bg-white"
                        }`}
                      >
                        {isSelected && (
                          <CheckCircle2 className="w-6 h-6 fill-[#4B55B9] text-white" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: PREVIEW */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <h2 className="text-base font-black text-[#1E255E]">Preview</h2>

              {/* Main Slide Viewer + Thumbnails side by side */}
              <div className="w-full bg-white rounded-3xl p-3 border border-[#E8ECFB] shadow-xs flex gap-2.5">
                {/* Active Slide Display */}
                <div className="flex-1 bg-[#1E3A8A] text-white rounded-2xl p-4 flex flex-col justify-between min-h-[220px] relative overflow-hidden shadow-xs">
                  {/* Decorative curved shapes */}
                  <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/10" />

                  {activeSlide === 1 && (
                    <>
                      <div>
                        <span className="text-[8px] font-black tracking-widest text-[#93C5FD] block">
                          PORTCLOUD
                        </span>
                        <h3 className="text-lg font-black tracking-tight leading-tight mt-1">
                          PORTFOLIO
                        </h3>
                        <p className="text-[8px] font-bold text-[#93C5FD] tracking-wider uppercase mt-0.5">
                          EVENT PLANNER | BRAND COMMUNICATION
                        </p>
                        <p className="text-xs font-black tracking-tight uppercase mt-0.5">
                          MARKETING COMMUNICATION
                        </p>
                      </div>

                      <div className="flex items-end justify-between mt-4">
                        <div className="bg-white text-[#1E255E] text-[10px] font-extrabold px-3 py-1 rounded-md shadow-xs">
                          {user.name}
                        </div>
                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
                          <NajwaAvatar className="w-16 h-16" />
                        </div>
                      </div>
                    </>
                  )}

                  {activeSlide === 2 && (
                    <div className="space-y-2">
                      <div className="bg-white text-[#1E255E] text-[10px] font-extrabold px-2 py-0.5 rounded w-fit">
                        About Me
                      </div>
                      <div className="flex items-center gap-2">
                        <NajwaAvatar className="w-10 h-10" />
                        <div className="text-[9px] leading-tight">
                          <div className="font-bold">{user.name}</div>
                          <div className="text-white/80">{user.education}</div>
                        </div>
                      </div>
                      <p className="text-[8px] leading-relaxed text-white/90">
                        {user.about}
                      </p>
                    </div>
                  )}

                  {activeSlide === 3 && (
                    <div className="space-y-2">
                      <div className="bg-white text-[#1E255E] text-[10px] font-extrabold px-2 py-0.5 rounded w-fit">
                        Marketing Communication
                      </div>
                      <p className="text-[9px] font-bold text-[#93C5FD]">
                        Staff Intern - Yayasan Indonesia Nusa Mandiri
                      </p>
                      <p className="text-[8px] leading-relaxed text-white/90">
                        Menyusun perencanaan marketing untuk mendukung peningkatan
                        engagement Universitas Nusa Mandiri.
                      </p>
                    </div>
                  )}

                  {activeSlide === 4 && (
                    <div className="space-y-2">
                      <div className="bg-white text-[#1E255E] text-[10px] font-extrabold px-2 py-0.5 rounded w-fit">
                        HRGA
                      </div>
                      <p className="text-[9px] font-bold text-[#93C5FD]">
                        Staff Intern - AD Premier Office Park
                      </p>
                      <p className="text-[8px] leading-relaxed text-white/90">
                        Mendukung persiapan dan pelaksanaan event serta operasional kegiatan kantor.
                      </p>
                    </div>
                  )}

                  {activeSlide === 5 && (
                    <div className="space-y-2 text-center flex flex-col items-center justify-center flex-1">
                      <h4 className="text-sm font-black uppercase">
                        Let&apos;s Get Work Together!
                      </h4>
                      <p className="text-[8px] text-[#93C5FD]">Contact Me</p>
                      <div className="text-[8px] text-white/90 mt-1">
                        <div>{user.email}</div>
                        <div>{user.phone}</div>
                      </div>
                    </div>
                  )}

                  {/* Navigation controls */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/20 mt-2">
                    <button
                      type="button"
                      onClick={() => setActiveSlide((prev) => (prev > 1 ? prev - 1 : 5))}
                      className="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-[10px] font-bold tracking-widest">
                      Halaman {activeSlide}/5
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSlide((prev) => (prev < 5 ? prev + 1 : 1))}
                      className="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Vertical mini thumbnails on right */}
                <div className="w-18 flex flex-col gap-1.5 shrink-0">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setActiveSlide(num)}
                      className={`w-full h-11 rounded-xl bg-[#1E3A8A] text-white p-1 text-[7px] flex flex-col justify-between overflow-hidden cursor-pointer transition-all ${
                        activeSlide === num
                          ? "ring-2 ring-[#4B55B9] shadow-xs"
                          : "opacity-70 hover:opacity-100"
                      }`}
                    >
                      <span className="font-bold truncate text-[6px]">
                        {num === 1
                          ? "Cover"
                          : num === 2
                          ? "About Me"
                          : num === 3
                          ? "Marcom"
                          : num === 4
                          ? "HRGA"
                          : "Contact"}
                      </span>
                      <span className="text-[6px] text-white/70 self-end font-mono">
                        {num}/5
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Rincian Card */}
              <div className="w-full bg-white rounded-2xl p-4 border border-[#E8ECFB] shadow-xs space-y-2.5 text-xs">
                <h4 className="text-sm font-bold text-[#1E255E]">Rincian</h4>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[#717BBC]">Template</span>
                  <span className="font-bold text-[#4B55B9]">
                    {portfolioDraft.template}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-[#F1F3FD]">
                  <span className="text-[#717BBC]">Tujuan</span>
                  <span className="font-bold text-[#4B55B9]">
                    Melamar {portfolioDraft.goal}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-[#F1F3FD]">
                  <span className="text-[#717BBC]">Pengalaman</span>
                  <span className="font-bold text-[#4B55B9]">
                    {portfolioDraft.selectedExpIds.length} dipilih
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom CTA Button */}
      <div className="px-5 pt-6">
        <button
          type="button"
          onClick={handleNext}
          className="w-full py-3.5 rounded-full bg-[#4B55B9] text-white font-extrabold text-sm hover:bg-[#3D46A3] active:scale-98 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{currentStep === 4 ? "Generate PDF" : "Lanjutkan"}</span>
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </button>
      </div>
    </div>
  );
}

export default function BuatPortofolioPage() {
  return (
    <Suspense fallback={<div className="p-6 text-center text-xs">Memuat...</div>}>
      <BuatPortofolioContent />
    </Suspense>
  );
}
