"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CreditCard,
  GraduationCap,
  Users,
  Award,
  CheckCircle2,
  Archive,
  ArrowRight,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Stepper from "@/components/Stepper";
import { useApp } from "@/context/AppContext";

function BuatCvAtsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialStep = Number(searchParams.get("step")) || 1;

  const { experiences, cvDraft, setCvDraft } = useApp();
  const [currentStep, setCurrentStep] = useState(initialStep);

  const steps = [
    { id: 1, label: "Tujuan" },
    { id: 2, label: "Pengalaman" },
    { id: 3, label: "Preview" },
  ];

  const goals = [
    { id: "Pekerjaan", label: "Pekerjaan", icon: CreditCard },
    { id: "Magang", label: "Magang", icon: GraduationCap },
    { id: "Volunteer", label: "Volunteer", icon: Users },
    { id: "Beasiswa", label: "Beasiswa", icon: Award },
  ];

  const toggleExp = (id: string) => {
    setCvDraft((prev) => {
      const exists = prev.selectedExpIds.includes(id);
      const updated = exists
        ? prev.selectedExpIds.filter((e) => e !== id)
        : [...prev.selectedExpIds, id];
      return { ...prev, selectedExpIds: updated };
    });
  };

  const handleNext = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
    } else {
      router.push("/cv-ats/preview");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(1);
    } else {
      router.push("/cv-ats");
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF] flex flex-col justify-between pb-8 select-none">
      <div>
        <PageHeader title="Buat CV ATS" onBack={handleBack} />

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
                  const isSelected = cvDraft.goal === goal.id;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() =>
                        setCvDraft((prev) => ({ ...prev, goal: goal.id }))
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
                  const isChecked = cvDraft.selectedExpIds.includes(exp.id);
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
                        {isChecked && (
                          <CheckCircle2 className="w-6 h-6 fill-[#4B55B9] text-white" />
                        )}
                      </div>
                    </button>
                  );
                })}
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
          <span>Lanjutkan</span>
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </button>
      </div>
    </div>
  );
}

export default function BuatCvAtsPage() {
  return (
    <Suspense fallback={<div className="p-6 text-center text-xs">Memuat...</div>}>
      <BuatCvAtsContent />
    </Suspense>
  );
}
