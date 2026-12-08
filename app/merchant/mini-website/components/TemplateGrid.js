"use client";

import React from "react";
import TemplateCard from "./TemplateCard.js";
import { TEMPLATES_DATA } from "./templatesData.js";

/**
 * TemplateGrid Component
 * Renders the responsive 3-column template showcase grid.
 */
export default function TemplateGrid({
  templates = TEMPLATES_DATA,
  onSelectTemplate,
  className = "",
}) {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 max-w-[1360px] mx-auto ${className}`}
    >
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          onSelect={onSelectTemplate}
        />
      ))}
    </div>
  );
}

