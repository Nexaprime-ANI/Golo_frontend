"use client";

import React from "react";

/**
 * BestForTags Component
 * Displays reusable business category tag pills matching the reference screenshot.
 */
export default function BestForTags({ tags = [], label = "BEST FOR", className = "" }) {
  if (!tags || tags.length === 0) return null;

  return (
    <div className={`space-y-2.5 ${className}`}>
      {label && (
        <span className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
          {label}
        </span>
      )}
      <div className="flex flex-wrap gap-2 items-center">
        {tags.map((tag, idx) => (
          <span
            key={idx}
            className="inline-flex items-center text-[11.5px] font-medium text-gray-700 bg-[#f1f3f5] px-3 py-1 rounded-full border border-gray-200/50 transition-colors hover:bg-gray-200/70"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

