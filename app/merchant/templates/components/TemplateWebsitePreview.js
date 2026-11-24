"use client";

import React from "react";
import { getTemplateComponent } from "../views";

/**
 * TemplateWebsitePreview Component
 * Renders the ACTUAL website template (Template 1 through 6)
 * inside the preview frame in Desktop or Mobile mode,
 * fed with dynamic business data or template defaults.
 */
export default function TemplateWebsitePreview({
  template,
  mode = "desktop",
  customData = null,
  subPage = "home",
  onNavigate,
}) {
  if (!template) return null;

  const TemplateComponent = getTemplateComponent(template.id);
  const isMobile = mode === "mobile";

  return (
    <div
      className={`w-full bg-white select-none transition-all duration-300 ${
        isMobile ? "max-w-[400px] mx-auto text-sm" : ""
      }`}
    >
      <TemplateComponent
        previewMode={mode}
        customData={customData}
        subPage={subPage}
        onNavigate={onNavigate}
      />
    </div>
  );
}
