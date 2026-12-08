"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronLeft, Check } from "lucide-react";

/**
 * ActionButtons Component
 * Renders the primary "→ Use This Template" and secondary "‹ Back to Templates" actions.
 */
export default function ActionButtons({
  template,
  onSelect,
  backHref = "/merchant/templates",
  className = "",
}) {
  const router = useRouter();
  const [selectedSuccess, setSelectedSuccess] = useState(false);

  const handleUseTemplate = () => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("selected_template_id", template.id);
        localStorage.setItem("selected_template", JSON.stringify(template));
      } catch (err) {
        console.warn("Could not save template selection:", err);
      }
    }

    setSelectedSuccess(true);

    if (onSelect) {
      onSelect(template);
    }

    // Give visual feedback before continuing
    setTimeout(() => {
      // Navigate to the 6-step business form
      router.push(`/merchant/mini-website/create?template=${template?.id || "template1"}`);
    }, 600);
  };

  const handleBack = () => {
    router.push(backHref);
  };

  return (
    <div className={`space-y-3.5 pt-2 ${className}`}>
      {/* Primary: Use This Template */}
      <button
        type="button"
        onClick={handleUseTemplate}
        className={`w-full py-3 px-4 rounded-xl font-bold text-sm text-white shadow-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
          selectedSuccess
            ? "bg-[#15803d] scale-[0.99]"
            : "bg-[#15803d] hover:bg-[#166534] active:scale-[0.99]"
        }`}
      >
        {selectedSuccess ? (
          <>
            <Check size={16} className="stroke-[3]" />
            <span>Template Selected!</span>
          </>
        ) : (
          <>
            <span>→ Use This Template</span>
          </>
        )}
      </button>

      {/* Secondary: Back to Templates */}
      <button
        type="button"
        onClick={handleBack}
        className="w-full py-2.5 px-4 rounded-xl font-bold text-sm text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 active:scale-[0.99] shadow-2xs transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <span>‹ Back to Templates</span>
      </button>

      {/* Subtitle / Note */}
      <p className="text-[11.5px] text-gray-400 text-center font-normal">
        You can edit all content in the next steps.
      </p>
    </div>
  );
}

