"use client";

import React from "react";
import BestForTags from "./BestForTags";
import IncludedFeaturesList from "./IncludedFeaturesList";
import ActionButtons from "./ActionButtons";

/**
 * TemplateDetailsCard Component
 * Encapsulates the right-hand information card shown in the reference screenshot:
 * - Title, Subtitle, Badge
 * - Best For tags
 * - What is Included feature list
 * - Primary & Secondary Action Buttons
 */
export default function TemplateDetailsCard({
  template,
  onSelect,
  backHref = "/merchant/templates",
  className = "",
}) {
  if (!template) return null;

  return (
    <aside
      className={`bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-6 sm:p-7 space-y-6 w-full ${className}`}
      aria-label="Template Details"
    >
      {/* Top Header: Title, Badge, Subtitle */}
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-[23px] sm:text-[25px] font-extrabold text-gray-900 tracking-tight leading-tight">
            {template.title}
          </h2>
          {template.badge && (
            <span
              className={`shrink-0 text-[10px] font-extrabold text-white px-2 py-0.5 rounded tracking-wide uppercase ${
                template.badgeColor || "bg-[#ea580c]"
              }`}
            >
              {template.badge}
            </span>
          )}
        </div>
        <p className="text-[13px] text-gray-500 font-medium">
          {template.subtitle}
        </p>
      </div>

      <div className="border-t border-gray-100 pt-5 space-y-6">
        {/* BEST FOR */}
        <BestForTags tags={template.bestFor} />

        {/* WHAT IS INCLUDED */}
        <IncludedFeaturesList features={template.includedFeatures} />

        {/* ACTIONS */}
        <ActionButtons
          template={template}
          onSelect={onSelect}
          backHref={backHref}
        />
      </div>
    </aside>
  );
}

