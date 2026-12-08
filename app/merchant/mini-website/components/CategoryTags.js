"use client";

import React from "react";

/**
 * CategoryTags Component
 * Displays reusable business category tags and "+N more" badge.
 */
export default function CategoryTags({
  tags = [],
  moreCount = 0,
  label = "BEST FOR",
  className = "",
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          {label}
        </span>
      )}
      <div className="flex flex-wrap gap-1.5 items-center">
        {tags.map((tag, idx) => (
          <span
            key={idx}
            className="inline-flex items-center text-[11px] font-medium text-gray-700 bg-[#f3f4f6] px-2.5 py-1 rounded-full border border-gray-100 transition-colors hover:bg-gray-200/70"
          >
            {tag}
          </span>
        ))}
        {moreCount > 0 && (
          <span className="inline-flex items-center text-[11px] font-medium text-gray-700 bg-[#f3f4f6] px-2 py-1 rounded-full border border-gray-100">
            +{moreCount} more
          </span>
        )}
      </div>
    </div>
  );
}

