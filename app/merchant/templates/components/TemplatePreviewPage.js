"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, Maximize2, Minimize2, Monitor, Smartphone } from "lucide-react";
import { getTemplatePreviewData } from "./templatesPreviewConfig";
import BrowserFrame from "./BrowserFrame";
import PreviewToggle from "./PreviewToggle";
import TemplateWebsitePreview from "./TemplateWebsitePreview";
import TemplateDetailsCard from "./TemplateDetailsCard";
import MerchantNavbar from "../../MerchantNavbar";
import MerchantFooter from "../../MerchantFooter";

/**
 * TemplatePreviewPage Component
 * Universal, reusable template preview page matching the reference screenshot layout.
 * Accepts either a templateId string or an explicit template data object.
 * Displays the actual website template inside the interactive BrowserFrame.
 */
export default function TemplatePreviewPage({
  templateId = "template1",
  templateData = null,
  customData = null,
  onSelectTemplate,
}) {
  const [deviceMode, setDeviceMode] = useState("desktop");
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Close full screen on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isFullScreen) {
        setIsFullScreen(false);
      }
    };
    if (typeof window !== "undefined") {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isFullScreen]);

  // Resolve configuration dynamically
  const template = templateData || getTemplatePreviewData(templateId);

  return (
    <div className="min-h-screen bg-[#fafbfc] text-gray-900 font-sans selection:bg-emerald-600 selection:text-white flex flex-col justify-between">
      <div>
        <MerchantNavbar isLayoutNavbar={false} />

        <main className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
          {/* 1. BREADCRUMB NAVIGATION */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-gray-500 font-medium"
          >
            <Link
              href="/merchant/mini-website"
              className="hover:text-gray-900 transition-colors"
            >
              Mini Website
            </Link>
            <ChevronRight size={13} className="text-gray-400 stroke-[2.5]" />
            <Link
              href="/merchant/templates"
              className="hover:text-gray-900 transition-colors"
            >
              Templates
            </Link>
            <ChevronRight size={13} className="text-gray-400 stroke-[2.5]" />
            <span className="text-gray-900 font-bold truncate max-w-[200px] sm:max-w-none">
              {template.title}
            </span>
          </nav>

          {/* 2. PAGE HEADING & SUBTITLE */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Template Preview
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-normal">
              See how this template looks before you choose it.
            </p>
          </div>

          {/* 3. DEVICE TOGGLE & SAMPLE CONTENT NOTICE */}
          <div className="flex items-center justify-between gap-4 pt-1">
            <PreviewToggle
              mode={deviceMode}
              onChange={(m) => setDeviceMode(m)}
              onFullScreen={() => setIsFullScreen(true)}
            />

            <span className="text-xs text-gray-400 font-normal shrink-0">
              Sample content shown
            </span>
          </div>

          {/* 4. MAIN PREVIEW + DETAILS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-2">
            {/* Left Large Website Preview (Renders the Actual Template) */}
            <section
              className="lg:col-span-8 w-full"
              aria-label="Website Mockup Preview"
            >
              <BrowserFrame
                template={template}
                mode={deviceMode}
                customData={customData}
              />
            </section>

            {/* Right Template Information Card */}
            <section
              className="lg:col-span-4 w-full"
              aria-label="Template Specifications"
            >
              <div className="sticky top-6">
                <TemplateDetailsCard
                  template={template}
                  onSelect={onSelectTemplate}
                  backHref="/merchant/templates"
                />
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* FULL-SIZE / FULL-SCREEN LIVE PREVIEW OVERLAY */}
      {isFullScreen && (
        <div
          className={`fixed inset-0 z-[9999] overflow-y-auto selection:bg-[#0e623b] selection:text-white ${
            deviceMode === "mobile"
              ? "bg-slate-200/90 py-10 flex justify-center items-center"
              : "bg-white"
          }`}
        >
          {/* Floating Control Bar */}
          <aside
            aria-label="Full-Size Preview Bar"
            className="fixed top-4 right-4 sm:top-5 sm:right-6 z-[10000] flex items-center gap-2 sm:gap-3 bg-gray-950/90 backdrop-blur-md text-white px-3.5 py-2 rounded-2xl shadow-2xl border border-white/10"
          >
            <div className="flex items-center gap-2 pr-2.5 border-r border-white/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold tracking-tight">
                {template?.title || "Live Website"}
              </span>
              <span className="text-[10px] text-gray-400 hidden md:inline">
                · 100% Full-Size
              </span>
            </div>

            {/* Mode Switcher inside Full Screen: Desktop or Mobile */}
            <div className="flex items-center bg-white/10 rounded-xl p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setDeviceMode("desktop")}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  deviceMode === "desktop"
                    ? "bg-white text-gray-900 font-bold shadow-xs"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                <Monitor size={13} />
                <span className="hidden sm:inline">Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setDeviceMode("mobile")}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  deviceMode === "mobile"
                    ? "bg-white text-gray-900 font-bold shadow-xs"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                <Smartphone size={13} />
                <span className="hidden sm:inline">Mobile</span>
              </button>
            </div>

            {/* Exit Full Screen Button */}
            <button
              type="button"
              onClick={() => setIsFullScreen(false)}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl transition-all shadow-md cursor-pointer ml-1"
            >
              <Minimize2 size={13} className="stroke-[2.5]" />
              <span>Exit Full Screen</span>
            </button>
          </aside>

          {/* Full Width Rendered Website Template */}
          <main
            className={`w-full bg-white transition-all duration-300 ${
              deviceMode === "mobile"
                ? "w-[390px] max-w-[390px] h-[844px] max-h-[calc(100vh-5rem)] rounded-[40px] shadow-2xl border-4 border-gray-900 overflow-hidden flex flex-col"
                : "min-h-screen"
            }`}
          >
            <TemplateWebsitePreview
              template={template}
              mode={deviceMode}
              customData={customData}
            />
          </main>
        </div>
      )}

      <MerchantFooter />
    </div>
  );
}
