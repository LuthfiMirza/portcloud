import React from "react";
import { Check } from "lucide-react";

interface StepItem {
  id: number;
  label: string;
}

interface StepperProps {
  steps: StepItem[];
  currentStep: number;
}

export default function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="w-full px-4 py-4 select-none">
      <div className="relative flex items-center justify-between">
        {/* Background connector line */}
        <div className="absolute top-5 left-6 right-6 h-[2px] bg-[#E2E5F8] -z-0" />

        {steps.map((step) => {
          const isDone = currentStep > step.id;
          const isActive = currentStep === step.id;

          return (
            <div key={step.id} className="flex flex-col items-center relative z-10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-sm ${
                  isDone || isActive
                    ? "bg-[#4B55B9] text-white"
                    : "bg-white text-[#8C94D8] border border-[#E2E5F8]"
                }`}
              >
                {isDone ? (
                  <Check className="w-5 h-5 stroke-[3]" />
                ) : (
                  <span>{step.id}</span>
                )}
              </div>
              <span
                className={`text-[11px] font-semibold mt-2 text-center transition-colors ${
                  isActive || isDone ? "text-[#4B55B9] font-bold" : "text-[#8C94D8]"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
