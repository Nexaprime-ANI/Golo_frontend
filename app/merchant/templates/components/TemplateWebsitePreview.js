"use client";

import React from "react";
import { getTemplateComponent } from "../views";
import Template6AdminPanel from "../views/Template6AdminPanel";
import MobileViewportIframe from "./MobileViewportIframe";

/**
 * TemplateWebsitePreview Component
 * Renders the ACTUAL website template (Template 1 through 6)
 * inside the preview frame in Desktop or Mobile mode,
 * or the Template 6 Store Admin Panel when surfaceMode === "admin".
 */
export default function TemplateWebsitePreview({
  template,
  mode = "desktop",
  customData = null,
  subPage,
  onNavigate,
  surfaceMode = "website",
  adminDraft = null,
  onUpdateDraft = null,
  onSwitchToWebsite = null,
}) {
  if (!template) return null;

  const isAdminPanel = template.id === "template6" && surfaceMode === "admin";
  const TemplateComponent = getTemplateComponent(template.id);
  const isMobile = mode === "mobile";

  const renderSurface = (previewModeVal) => {
    if (isAdminPanel) {
      return (
        <Template6AdminPanel
          previewMode={previewModeVal}
          draftData={adminDraft}
          onUpdateDraft={onUpdateDraft}
          onSwitchToWebsite={onSwitchToWebsite}
        />
      );
    }

    return (
      <TemplateComponent
        previewMode={previewModeVal}
        customData={customData}
        subPage={subPage}
        onNavigate={onNavigate}
      />
    );
  };

  if (isMobile) {
    return (
      <MobileViewportIframe className="w-full h-full min-h-[580px]">
        <div className="w-full bg-white select-none">
          {renderSurface("mobile")}
        </div>
      </MobileViewportIframe>
    );
  }

  return (
    <div className="w-full bg-white select-none transition-all duration-300">
      {renderSurface(mode)}
    </div>
  );
}
