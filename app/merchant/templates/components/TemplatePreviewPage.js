"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronRight, Maximize2, Minimize2, Monitor, Smartphone, Globe, SlidersHorizontal } from "lucide-react";
import { getTemplatePreviewData } from "./templatesPreviewConfig";
import { mapFormDataToTemplateSchema } from "../utils/templateDataMapper";
import { getTemplateFormDefaults, loadTemplateDraft } from "../utils/templateBrandingDefaults";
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
 * For Template 6, provides a live Website Preview | Store Admin Panel switcher.
 */
export default function TemplatePreviewPage({
  templateId = "template1",
  templateData = null,
  customData = null,
  onSelectTemplate,
}) {
  const [deviceMode, setDeviceMode] = useState("desktop");
  const [surfaceMode, setSurfaceMode] = useState("website");
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [fullScreenSubPage, setFullScreenSubPage] = useState("home");
  const fullScreenContainerRef = useRef(null);

  // Resolve configuration dynamically
  const template = templateData || getTemplatePreviewData(templateId);
  const hasAdminPanel = template?.id === "template6";

  const [adminDraft, setAdminDraft] = useState(() =>
    hasAdminPanel ? loadTemplateDraft("template6") || getTemplateFormDefaults("template6") : null
  );

  useEffect(() => {
    setFullScreenSubPage("home");
    setSurfaceMode("website");
    if (hasAdminPanel) {
      setAdminDraft(loadTemplateDraft("template6") || getTemplateFormDefaults("template6"));
    }
  }, [templateId, hasAdminPanel]);

  const effectiveCustomData =
    customData ||
    (hasAdminPanel && adminDraft
      ? mapFormDataToTemplateSchema(adminDraft, "template6", template)
      : null);

  const handleFullScreenNavigate = (page) => {
    setFullScreenSubPage(page);
    if (fullScreenContainerRef.current) {
      fullScreenContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
      const iframe = fullScreenContainerRef.current.querySelector("iframe");
      try {
        iframe?.contentWindow?.scrollTo({ top: 0, behavior: "smooth" });
      } catch {}
    }
  };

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

  return (
    <div className="min-h-screen bg-[#fafbfc] text-gray-900 font-sans selection:bg-emerald-600 selection:text-white flex flex-col justify-between overflow-x-hidden">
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
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <PreviewToggle
              mode={deviceMode}
              onChange={(m) => setDeviceMode(m)}
              onFullScreen={() => {
                setFullScreenSubPage("home");
                setIsFullScreen(true);
              }}
              showSurfaceSwitch={hasAdminPanel}
              surfaceMode={surfaceMode}
              onSurfaceChange={(s) => setSurfaceMode(s)}
            />

            <span className="text-xs text-gray-400 font-normal shrink-0">
              {surfaceMode === "admin" && hasAdminPanel
                ? "Interactive Admin Panel · Live edits sync to website"
                : "Sample content shown"}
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
                customData={effectiveCustomData}
                surfaceMode={surfaceMode}
                adminDraft={adminDraft}
                onUpdateDraft={setAdminDraft}
                onSwitchToWebsite={() => setSurfaceMode("website")}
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
          ref={fullScreenContainerRef}
          className={`fixed inset-0 z-[9999] overflow-y-auto selection:bg-[#0e623b] selection:text-white ${
            deviceMode === "mobile"
              ? "bg-slate-200/90 py-10 flex justify-center items-center"
              : "bg-white"
          }`}
        >
          {/* Floating Control Bar (bottom-anchored so template header links stay unobstructed) */}
          <aside
            aria-label="Full-Size Preview Bar"
            className="fixed bottom-3 left-1/2 -translate-x-1/2 sm:bottom-5 z-[10000] flex flex-wrap justify-center items-center gap-1.5 sm:gap-3 bg-gray-950/90 backdrop-blur-md text-white px-2.5 sm:px-3.5 py-2 rounded-2xl shadow-2xl border border-white/10 w-[calc(100vw-1.25rem)] sm:w-auto max-w-[95vw]"
          >
            <div className="hidden sm:flex items-center gap-2 pr-2.5 border-r border-white/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold tracking-tight whitespace-nowrap">
                {template?.title || "Live Website"}
              </span>
              <span className="text-[10px] text-gray-400 hidden md:inline whitespace-nowrap">
                · 100% Full-Size
              </span>
            </div>

            {/* Surface Switcher for Template 6 inside Full Screen */}
            {hasAdminPanel && (
              <div className="flex items-center bg-white/10 rounded-xl p-0.5 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setSurfaceMode("website")}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                    surfaceMode === "website"
                      ? "bg-[#1f284c] text-white font-bold shadow-xs"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  <Globe size={13} />
                  <span className="hidden sm:inline">Website</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSurfaceMode("admin")}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                    surfaceMode === "admin"
                      ? "bg-[#d4a329] text-[#1f284c] font-bold shadow-xs"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  <SlidersHorizontal size={13} />
                  <span className="hidden sm:inline">Admin</span>
                </button>
              </div>
            )}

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
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl transition-all shadow-md cursor-pointer ml-1 whitespace-nowrap"
            >
              <Minimize2 size={13} className="stroke-[2.5]" />
              <span>Exit Full Screen</span>
            </button>
          </aside>

          {/* Full Width Rendered Website Template */}
          <main
            className={`w-full bg-white transition-all duration-300 ${
              deviceMode === "mobile"
                ? "w-full max-w-[390px] h-[844px] max-h-[calc(100vh-5.5rem)] mx-3 rounded-[36px] sm:rounded-[40px] shadow-2xl border-4 border-gray-900 overflow-hidden flex flex-col"
                : "min-h-screen pb-20"
            }`}
          >
            <TemplateWebsitePreview
              template={template}
              mode={deviceMode}
              customData={effectiveCustomData}
              subPage={fullScreenSubPage}
              onNavigate={handleFullScreenNavigate}
              surfaceMode={surfaceMode}
              adminDraft={adminDraft}
              onUpdateDraft={setAdminDraft}
              onSwitchToWebsite={() => setSurfaceMode("website")}
            />
          </main>
        </div>
      )}

      <MerchantFooter />
    </div>
  );
}
