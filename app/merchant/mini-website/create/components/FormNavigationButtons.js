"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Check, ArrowRight } from "lucide-react";

/**
 * FormNavigationButtons Component
 * Renders the Back, Save Draft, and Next / Preview Website action bar.
 */
export default function FormNavigationButtons({
  currentStep = 1,
  totalSteps = 6,
  onBack,
  onNext,
  onSaveDraft,
  isSubmitting = false,
  className = "",
}) {
  const [draftSaved, setDraftSaved] = useState(false);

  const handleSaveDraft = () => {
    if (onSaveDraft) {
      onSaveDraft();
    }
    setDraftSaved(true);
    setTimeout(() => {
      setDraftSaved(false);
    }, 2000);
  };

  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;

  return (
    <div
      className={`pt-6 mt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 ${className}`}
    >
      {/* Left: Back / Back to Templates */}
      <button
        type="button"
        onClick={onBack}
        className="w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 active:scale-[0.99] shadow-2xs transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer order-2 sm:order-1"
      >
        <ChevronLeft size={16} className="stroke-[2.5]" />
        <span>{isFirstStep ? "Back to Templates" : "Back"}</span>
      </button>

      {/* Middle: Save Draft */}
      <div className="w-full sm:w-auto flex items-center justify-center order-3 sm:order-2">
        <button
          type="button"
          onClick={handleSaveDraft}
          className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm border transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs ${
            draftSaved
              ? "bg-emerald-50 text-emerald-700 border-emerald-300"
              : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 active:scale-[0.99]"
          }`}
        >
          {draftSaved ? (
            <>
              <Check size={15} className="stroke-[3] text-emerald-600" />
              <span>Draft Saved!</span>
            </>
          ) : (
            <span>Save Draft</span>
          )}
        </button>
      </div>

      {/* Right: Next / Preview Website */}
      <button
        type="button"
        onClick={onNext}
        disabled={isSubmitting}
        className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#15803d] hover:bg-[#166534] active:scale-[0.99] shadow-xs transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed order-1 sm:order-3"
      >
        <span>{isLastStep ? "Preview Website" : "Next"}</span>
        {isLastStep ? (
          <ArrowRight size={16} className="stroke-[2.5]" />
        ) : (
          <ChevronRight size={16} className="stroke-[2.5]" />
        )}
      </button>
    </div>
  );
}

