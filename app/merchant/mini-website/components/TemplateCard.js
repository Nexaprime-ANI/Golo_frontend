"use client";

import React from "react";
import WebsitePreview from "./WebsitePreview.js";
import CategoryTags from "./CategoryTags.js";
import PriceDisplay from "./PriceDisplay.js";
import ActionButton from "./ActionButton.js";

/**
 * TemplateCard Component
 * Encapsulates a single Mini Website template with browser preview, details, tags, and actions.
 * Saves template selection ID for downstream forms and triggers preview navigation.
 */
export default function TemplateCard({
  template,
  onSelect,
  className = "",
}) {
  const handleSelect = (e) => {
    // Persist template choice to localStorage for seamless onboarding & request creation
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("selected_template_id", template.id);
        localStorage.setItem("selected_template", JSON.stringify(template));
      } catch (err) {
        console.warn("Failed saving template selection:", err);
      }
    }
    if (onSelect) {
      onSelect(template);
    }
  };

  return (
    <div
      className={`group bg-white rounded-[24px] border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 p-5 flex flex-col justify-between gap-5 ${className}`}
    >
      {/* Top Browser-style Preview */}
      <div className="w-full transition-transform duration-300 group-hover:scale-[1.01]">
        <WebsitePreview template={template} />
      </div>

      {/* Card Info Section */}
      <div className="space-y-4">
        {/* Title, Subtitle & Price */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-[19px] sm:text-[20px] font-bold text-gray-900 tracking-tight leading-snug">
              {template.title}
            </h3>
            <p className="text-[12px] sm:text-[13px] text-gray-500 font-medium mt-0.5">
              {template.subtitle}
            </p>
          </div>
          <PriceDisplay formattedPrice={template.priceFormatted} />
        </div>

        {/* Best For Category Tags */}
        <CategoryTags
          tags={template.bestFor}
          moreCount={template.moreCount}
          label="BEST FOR"
        />

        {/* Action Link: Preview Template */}
        <div className="pt-2">
          <ActionButton
            label="Preview Template"
            href={template.previewUrl}
            onClick={handleSelect}
            variant="link"
          />
        </div>
      </div>
    </div>
  );
}

