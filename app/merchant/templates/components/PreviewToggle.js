"use client";

import React from "react";
import { Monitor, Smartphone, Maximize2, Globe, SlidersHorizontal } from "lucide-react";

/**
 * PreviewToggle Component
 * Renders the Desktop / Mobile preview device switch, optional Website / Admin Panel switch (Template 6),
 * plus a clear Full-Size / Full Screen Preview button.
 */
export default function PreviewToggle({
  mode = "desktop",
  onChange,
  onFullScreen,
  showFullScreen = true,
  showSurfaceSwitch = false,
  surfaceMode = "website",
  onSurfaceChange,
  className = "",
}) {
  return (
    <div className={`flex flex-wrap items-center gap-2 sm:gap-2.5 max-w-full ${className}`}>
      {showSurfaceSwitch && onSurfaceChange && (
        <div
          className="inline-flex flex-wrap items-center bg-[#1f284c]/10 p-1 rounded-xl border border-[#1f284c]/15 shadow-2xs max-w-full"
          role="group"
          aria-label="Website or Admin Panel Preview Switch"
        >
          <button
            type="button"
            onClick={() => onSurfaceChange("website")}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
              surfaceMode === "website"
                ? "bg-[#1f284c] text-white shadow-xs"
                : "text-gray-600 hover:text-gray-900 font-medium"
            }`}
          >
            <Globe size={13} />
            <span>Website Preview</span>
          </button>
          <button
            type="button"
            onClick={() => onSurfaceChange("admin")}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
              surfaceMode === "admin"
                ? "bg-[#d4a329] text-[#1f284c] shadow-xs"
                : "text-gray-600 hover:text-gray-900 font-medium"
            }`}
          >
            <SlidersHorizontal size={13} />
            <span>Admin Panel</span>
          </button>
        </div>
      )}

      <div
        className="inline-flex flex-wrap items-center bg-[#f1f3f5] p-1 rounded-xl border border-gray-200/60 shadow-2xs max-w-full gap-0.5 sm:gap-0"
        role="group"
        aria-label="Device Preview Toggle"
      >
        <button
          type="button"
          onClick={() => onChange && onChange("desktop")}
          className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
            mode === "desktop"
              ? "bg-white text-gray-900 shadow-xs border border-gray-200/50"
              : "text-gray-500 hover:text-gray-900 font-medium"
          }`}
          aria-pressed={mode === "desktop"}
        >
          <Monitor
            size={14}
            className={
              mode === "desktop"
                ? "text-gray-900 stroke-[2.2]"
                : "text-gray-500"
            }
          />
          <span>Desktop</span>
        </button>

        <button
          type="button"
          onClick={() => onChange && onChange("mobile")}
          className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
            mode === "mobile"
              ? "bg-white text-gray-900 shadow-xs border border-gray-200/50"
              : "text-gray-500 hover:text-gray-900 font-medium"
          }`}
          aria-pressed={mode === "mobile"}
        >
          <Smartphone
            size={14}
            className={
              mode === "mobile"
                ? "text-gray-900 stroke-[2.2]"
                : "text-gray-500"
            }
          />
          <span>Mobile</span>
        </button>

        {showFullScreen && onFullScreen && (
          <button
            type="button"
            onClick={onFullScreen}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer text-[#0e623b] hover:text-emerald-950 hover:bg-white/80 sm:ml-1 sm:border-l sm:border-gray-200/90 sm:pl-2.5"
            title="Expand to 100% full-width viewport just like a live site"
          >
            <Maximize2 size={13} className="stroke-[2.5]" />
            <span>Full-Size Preview</span>
          </button>
        )}
      </div>
    </div>
  );
}
