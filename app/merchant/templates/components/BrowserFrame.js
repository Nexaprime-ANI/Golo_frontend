"use client";

import React, { useState, useEffect } from "react";
import { Lock, RotateCw, ExternalLink, RefreshCw } from "lucide-react";
import TemplateWebsitePreview from "./TemplateWebsitePreview";

/**
 * BrowserFrame Component
 * Encapsulates the responsive device container (Desktop browser window or Mobile phone chassis)
 * matching the visual design from the reference screenshot.
 * Displays the actual website template with real scrollable viewport and internal multi-page routing.
 */
export default function BrowserFrame({
  template,
  mode = "desktop",
  customData = null,
  showStagingFooter = false,
  className = "",
}) {
  const [subPage, setSubPage] = useState("home");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Reset internal subpage back to "home" whenever template changes
  useEffect(() => {
    setSubPage("home");
  }, [template?.id]);

  if (!template) return null;

  const isMobile = mode === "mobile";
  const displayDomain =
    customData?.domain ||
    (customData?.subdomain ? `${customData.subdomain}.ajubaju.com` : null) ||
    template.domain ||
    "preview.ajubaju.com";

  const displayPath = subPage && subPage !== "home" ? `/${subPage}` : "";
  const displayUrl = `${displayDomain}${displayPath}`;

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 400);
  };

  if (isMobile) {
    return (
      <div className={`w-full flex flex-col items-center justify-center ${className}`}>
        {/* Mobile Device Chassis */}
        <div className="w-[340px] sm:w-[380px] bg-[#18181b] p-2.5 rounded-[44px] shadow-[0_20px_50px_rgba(0,0,0,0.18)] border-4 border-[#27272a] transition-all duration-300">
          {/* Top Dynamic Island / Speaker Pill */}
          <div className="w-full flex items-center justify-center pt-1.5 pb-2">
            <div className="w-24 h-4 bg-black rounded-full flex items-center justify-end pr-2.5">
              <div className="w-2 h-2 rounded-full bg-[#1e293b]" />
            </div>
          </div>

          {/* Screen Content Viewport */}
          <div className="w-full bg-white rounded-[32px] overflow-hidden border border-gray-100 h-[640px] flex flex-col">
            {/* Mobile Address Bar */}
            <div className="shrink-0 bg-[#f8fafc] border-b border-gray-100 px-3 py-2 flex items-center justify-between text-[10px] text-gray-500 font-medium">
              <div className="flex items-center gap-1.5 truncate">
                <Lock size={10} className="text-gray-400 shrink-0" />
                <span className="truncate max-w-[200px]">{displayUrl}</span>
              </div>
              <button
                type="button"
                onClick={handleRefresh}
                className="text-gray-400 hover:text-gray-600 transition-colors p-0.5 cursor-pointer"
                title="Refresh"
              >
                <RotateCw size={10} className={isRefreshing ? "animate-spin" : ""} />
              </button>
            </div>

            <div className="flex-1 min-h-0 w-full overflow-hidden">
              <TemplateWebsitePreview
                template={template}
                mode="mobile"
                customData={customData}
                subPage={subPage}
                onNavigate={setSubPage}
              />
            </div>
          </div>

          {/* Bottom Home Indicator Bar */}
          <div className="w-full flex items-center justify-center pt-2.5 pb-1">
            <div className="w-32 h-1 bg-white/40 rounded-full" />
          </div>
        </div>

        {/* Optional Staging Asset Preview Footer */}
        {showStagingFooter && (
          <div className="w-full max-w-[380px] mt-4 flex items-center justify-between text-[11px] text-gray-500 px-2">
            <span className="flex items-center gap-1.5 text-sky-700 font-medium">
              <RefreshCw size={12} className="text-sky-600 animate-spin-slow" />
              Staging Asset Preview
            </span>
            <span className="text-emerald-600 font-medium">Draft Auto-Saved</span>
          </div>
        )}
      </div>
    );
  }

  // Default: Desktop Browser Frame
  return (
    <div className={`w-full flex flex-col ${className}`}>
      <div className="w-full bg-white rounded-2xl border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-300">
        {/* Browser Window Bar */}
        <div className="h-10 bg-[#fafafa] border-b border-gray-200/70 px-4 flex items-center justify-between shrink-0 select-none">
          {/* Colored 3 Window Dots */}
          <div className="flex items-center gap-1.5 w-16">
            <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
            <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
            <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
          </div>

          {/* Centered URL Address Pill with Actions */}
          <div className="flex items-center justify-between gap-1.5 bg-[#eceef1] text-gray-600 text-xs px-3 sm:px-4 py-1.5 rounded-full border border-gray-200/60 shadow-2xs w-72 sm:w-96 max-w-[65%]">
            <div className="flex items-center gap-1.5 truncate">
              <Lock size={11} className="text-gray-400 shrink-0" />
              <span className="truncate font-medium text-[11.5px] text-gray-700">
                {displayUrl}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 text-gray-400">
              <button
                type="button"
                onClick={handleRefresh}
                className="hover:text-gray-700 transition-colors cursor-pointer"
                title="Refresh preview"
              >
                <RotateCw size={11} className={isRefreshing ? "animate-spin" : ""} />
              </button>
              <button
                type="button"
                className="hover:text-gray-700 transition-colors cursor-pointer"
                title="Open in new window"
              >
                <ExternalLink size={11} />
              </button>
            </div>
          </div>

          {/* Right balance spacer */}
          <div className="w-16 flex justify-end">
            <div className="w-2 h-2 rounded-full bg-transparent" />
          </div>
        </div>

        {/* Website Preview Viewport */}
        <div className="w-full bg-white max-h-[660px] overflow-y-auto">
          <TemplateWebsitePreview
            template={template}
            mode="desktop"
            customData={customData}
            subPage={subPage}
            onNavigate={setSubPage}
          />
        </div>
      </div>

      {/* Staging Asset Preview Footer */}
      {showStagingFooter && (
        <div className="w-full mt-3 flex items-center justify-between text-xs text-gray-500 px-2 font-medium">
          <div className="flex items-center gap-1.5 text-sky-700">
            <RefreshCw size={13} className="text-sky-600" />
            <span>Staging Asset Preview · Real-time sync from Step 1-6 inputs</span>
          </div>
          <span className="text-emerald-700 font-semibold">Draft Auto-Saved</span>
        </div>
      )}
    </div>
  );
}
