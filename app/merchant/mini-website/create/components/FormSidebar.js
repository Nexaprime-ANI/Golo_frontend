"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";

/**
 * Steps configuration for the 6-step business form
 */
export const FORM_STEPS = [
  {
    step: 1,
    title: "Business Information",
    description: "Name, contact and hours",
  },
  {
    step: 2,
    title: "Branding & Images",
    description: "Logo, banner and photos",
  },
  {
    step: 3,
    title: "Social Media",
    description: "Your social links",
  },
  {
    step: 4,
    title: "Products / Services",
    description: "What you sell",
  },
  {
    step: 5,
    title: "Offers / Deals",
    description: "Current offers",
  },
  {
    step: 6,
    title: "Template Customization",
    description: "Slogans, copy & highlights",
  },
  {
    step: 7,
    title: "Website / Domain",
    description: "How to publish",
  },
];

/**
 * FormSidebar Component
 * Left progress navigation bar with 7 steps and template switcher.
 */
export default function FormSidebar({
  currentStep = 1,
  completedSteps = [],
  onStepClick,
  selectedTemplate,
  onChangeTemplate,
}) {
  const templateTitle = selectedTemplate?.title || "Stationery & Gifts";
  const progressPercent = Math.min(100, Math.round((currentStep / FORM_STEPS.length) * 100));

  return (
    <aside className="w-full lg:w-72 xl:w-80 flex-shrink-0 space-y-4">
      {/* 1. Main Steps Card */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5">
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-bold text-gray-900 tracking-tight">
            Create your website
          </span>
          <span className="text-xs font-medium text-gray-400">
            Step {currentStep} of {FORM_STEPS.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden mt-3 mb-5">
          <div
            className="h-full bg-[#15803d] rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* 6 Step Cards */}
        <nav aria-label="Form Progress" className="space-y-3.5">
          {FORM_STEPS.map((stepItem) => {
            const stepNum = stepItem.step;
            const isCompleted = completedSteps.includes(stepNum) && stepNum < currentStep;
            const isActive = stepNum === currentStep;
            const isClickable = isCompleted || stepNum <= currentStep;

            return (
              <button
                key={stepNum}
                type="button"
                onClick={() => isClickable && onStepClick && onStepClick(stepNum)}
                disabled={!isClickable}
                className={`w-full text-left flex items-start gap-3.5 p-1 rounded-xl transition-all duration-200 ${
                  isClickable ? "cursor-pointer group" : "cursor-not-allowed opacity-80"
                }`}
              >
                {/* Step Circle Badge */}
                <div
                  className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? "bg-[#15803d] text-white shadow-xs scale-105"
                      : isCompleted
                      ? "bg-emerald-50 text-[#15803d] border border-emerald-300 group-hover:bg-emerald-100"
                      : "bg-gray-100 text-gray-400 border border-gray-200"
                  }`}
                >
                  {isCompleted ? (
                    <Check size={14} className="stroke-[3]" />
                  ) : (
                    <span>{stepNum}</span>
                  )}
                </div>

                {/* Step Text Info */}
                <div className="min-w-0 flex-1 pt-0.5">
                  <p
                    className={`text-[13px] font-bold leading-tight transition-colors ${
                      isActive
                        ? "text-[#15803d]"
                        : isCompleted
                        ? "text-gray-900 group-hover:text-emerald-700"
                        : "text-gray-600"
                    }`}
                  >
                    {stepItem.title}
                  </p>
                  <p className="text-[11.5px] text-gray-400 font-normal leading-normal mt-0.5">
                    {stepItem.description}
                  </p>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* 2. Selected Template Card */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-4 flex items-center justify-between">
        <div className="min-w-0 pr-2">
          <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
            Selected template
          </p>
          <p className="text-[13.5px] font-bold text-gray-900 truncate mt-0.5">
            {templateTitle}
          </p>
        </div>

        {onChangeTemplate ? (
          <button
            type="button"
            onClick={onChangeTemplate}
            className="text-xs font-bold text-[#15803d] hover:text-[#166534] hover:underline cursor-pointer flex-shrink-0"
          >
            Change
          </button>
        ) : (
          <Link
            href="/merchant/templates"
            className="text-xs font-bold text-[#15803d] hover:text-[#166534] hover:underline cursor-pointer flex-shrink-0"
          >
            Change
          </Link>
        )}
      </div>
    </aside>
  );
}

