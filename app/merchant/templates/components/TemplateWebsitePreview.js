"use client";

import React from "react";
import { getTemplateComponent } from "../views";
import MobileViewportIframe from "./MobileViewportIframe";

/**
 * TemplateWebsitePreview Component
 * Renders the ACTUAL website template (Template 1 through 6)
 * inside the preview frame in Desktop or Mobile mode,
 * fed with dynamic business data or template defaults.
 *
 * For mobile mode: wraps the template in MobileViewportIframe
 * to guarantee true mobile viewport width (375px/390px),
 * preventing desktop Tailwind breakpoints from evaluating and
 * eliminating horizontal overflow / content clipping.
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

  if (isMobile) {
    return (
      <MobileViewportIframe className="w-full h-full min-h-[580px]">
        <div className="w-full bg-white select-none">
          <TemplateComponent
            previewMode="mobile"
            customData={customData}
            subPage={subPage}
            onNavigate={onNavigate}
          />
        </div>
      </MobileViewportIframe>
    );
  }

  return (
    <div className="w-full bg-white select-none transition-all duration-300">
      <TemplateComponent
        previewMode={mode}
        customData={customData}
        subPage={subPage}
        onNavigate={onNavigate}
      />
    </div>
  );
}
