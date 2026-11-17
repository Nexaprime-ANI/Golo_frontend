"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";

/**
 * IncludedFeaturesList Component
 * Displays the list of included features with green check icons matching the reference screenshot.
 */
export default function IncludedFeaturesList({
  features = [],
  label = "WHAT IS INCLUDED",
  className = "",
}) {
  if (!features || features.length === 0) return null;

  return (
    <div className={`space-y-3 ${className}`}>
      {label && (
        <span className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
          {label}
        </span>
      )}
      <ul className="space-y-2.5">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-center gap-2.5 text-[13px] text-gray-700 font-medium leading-tight">
            <span className="w-4 h-4 rounded-full bg-[#dcfce7] flex items-center justify-center shrink-0">
              <CheckCircle2 size={13} className="text-[#16a34a] stroke-[2.8]" />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

