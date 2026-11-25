"use client";

import React from "react";
import { Monitor, Smartphone, Maximize2 } from "lucide-react";

/**
 * PreviewToggle Component
 * Renders the Desktop / Mobile preview device switch,
 * plus a clear Full-Size / Full Screen Preview button.
 */
export default function PreviewToggle({
  mode = "desktop",
  onChange,
  onFullScreen,
  showFullScreen = true,
  className = "",
}) {
  return (
    <div
      className={`inline-flex items-center bg-[#f1f3f5] p-1 rounded-xl border border-gray-200/60 shadow-2xs ${className}`}
      role="group"
      aria-label="Device Preview Toggle"
    >
      <button
        type="button"
        onClick={() => onChange && onChange("desktop")}
        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
          mode === "desktop"
            ? "bg-white text-gray-900 shadow-xs border border-gray-200/50"
            : "text-gray-500 hover:text-gray-900 font-medium"
        }`}
        aria-pressed={mode === "desktop"}
      >
        <Monitor
          size={15}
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
        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
          mode === "mobile"
            ? "bg-white text-gray-900 shadow-xs border border-gray-200/50"
            : "text-gray-500 hover:text-gray-900 font-medium"
        }`}
        aria-pressed={mode === "mobile"}
      >
        <Smartphone
          size={15}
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
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer text-[#0e623b] hover:text-emerald-950 hover:bg-white/80 ml-1 border-l border-gray-200/90 pl-2.5"
          title="Expand to 100% full-width viewport just like a live site"
        >
          <Maximize2 size={13} className="stroke-[2.5]" />
          <span>Full-Size Preview</span>
        </button>
      )}
    </div>
  );
}
