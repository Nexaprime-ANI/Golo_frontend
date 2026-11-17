"use client";

import React from "react";
import { Lock } from "lucide-react";
import TemplateWebsitePreview from "./TemplateWebsitePreview";

/**
 * BrowserFrame Component
 * Encapsulates the responsive device container (Desktop browser window or Mobile phone chassis)
 * matching the visual design from the reference screenshot.
 */
export default function BrowserFrame({ template, mode = "desktop", className = "" }) {
  if (!template) return null;

  const isMobile = mode === "mobile";

  if (isMobile) {
    return (
      <div className={`w-full py-4 flex items-center justify-center ${className}`}>
        {/* Mobile Device Chassis */}
        <div className="w-[340px] sm:w-[360px] bg-[#18181b] p-2.5 rounded-[44px] shadow-[0_20px_50px_rgba(0,0,0,0.18)] border-4 border-[#27272a] transition-all duration-300">
          {/* Top Dynamic Island / Speaker Pill */}
          <div className="w-full flex items-center justify-center pt-1.5 pb-2">
            <div className="w-24 h-4 bg-black rounded-full flex items-center justify-end pr-2.5">
              <div className="w-2 h-2 rounded-full bg-[#1e293b]" />
            </div>
          </div>

          {/* Screen Content Viewport */}
          <div className="w-full bg-white rounded-[32px] overflow-hidden border border-gray-100 max-h-[640px] overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {/* Mobile Address Bar */}
            <div className="bg-[#f8fafc] border-b border-gray-100 px-3 py-2 flex items-center justify-center gap-1.5 text-[10px] text-gray-500 font-medium">
              <Lock size={10} className="text-gray-400" />
              <span className="truncate max-w-[200px]">{template.domain || "preview.ajubaju.com"}</span>
            </div>

            <TemplateWebsitePreview template={template} mode="mobile" />
          </div>

          {/* Bottom Home Indicator Bar */}
          <div className="w-full flex items-center justify-center pt-2.5 pb-1">
            <div className="w-32 h-1 bg-white/40 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  // Default: Desktop Browser Frame
  return (
    <div
      className={`w-full bg-white rounded-2xl border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-300 ${className}`}
    >
      {/* Browser Window Bar */}
      <div className="h-10 bg-[#fafafa] border-b border-gray-200/70 px-4 flex items-center justify-between shrink-0 select-none">
        {/* Colored 3 Window Dots */}
        <div className="flex items-center gap-1.5 w-16">
          <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
          <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
          <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
        </div>

        {/* Centered URL Address Pill */}
        <div className="flex items-center justify-center gap-1.5 bg-[#eceef1] text-gray-600 text-xs px-5 py-1 rounded-full border border-gray-200/50 shadow-2xs w-64 sm:w-72 max-w-[50%]">
          <Lock size={11} className="text-gray-400 shrink-0" />
          <span className="truncate font-medium text-[11.5px]">
            {template.domain || "mahalakshmi.ajubaju.com"}
          </span>
        </div>

        {/* Right balance spacer */}
        <div className="w-16 flex justify-end">
          <div className="w-2 h-2 rounded-full bg-transparent" />
        </div>
      </div>

      {/* Website Preview Viewport */}
      <div className="w-full bg-white overflow-hidden">
        <TemplateWebsitePreview template={template} mode="desktop" />
      </div>
    </div>
  );
}

