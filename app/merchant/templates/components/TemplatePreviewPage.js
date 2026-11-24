"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getTemplatePreviewData } from "./templatesPreviewConfig";
import BrowserFrame from "./BrowserFrame";
import PreviewToggle from "./PreviewToggle";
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

      <MerchantFooter />
    </div>
  );
}
