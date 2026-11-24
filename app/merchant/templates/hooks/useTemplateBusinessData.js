"use client";

import { useState, useEffect } from "react";
import { mapFormDataToTemplateSchema } from "../utils/templateDataMapper";

const DRAFT_KEY = "mini_website_form_draft_v1";

/**
 * useTemplateBusinessData Hook
 * Reusable integration logic that connects 6-step form business data
 * dynamically to any website template while preserving original defaults.
 *
 * @param {string} templateId - "template1" | "template2" | "template3" | "template4" | "template5" | "template6"
 * @param {object} initialDefaults - Default content native to the template
 * @param {object|null} customData - Optional explicit override data (e.g. from preview modal or preview page)
 */
export function useTemplateBusinessData(templateId, initialDefaults = {}, customData = null) {
  const [data, setData] = useState(() =>
    mapFormDataToTemplateSchema(customData, templateId, initialDefaults)
  );

  useEffect(() => {
    if (customData) {
      setData(mapFormDataToTemplateSchema(customData, templateId, initialDefaults));
      return;
    }

    if (typeof window !== "undefined") {
      try {
        const rawDraft = localStorage.getItem(DRAFT_KEY);
        if (rawDraft) {
          const draft = JSON.parse(rawDraft);
          setData(mapFormDataToTemplateSchema(draft, templateId, initialDefaults));
        } else {
          setData(mapFormDataToTemplateSchema(null, templateId, initialDefaults));
        }
      } catch (err) {
        console.warn("Could not read business draft for template:", err);
        setData(mapFormDataToTemplateSchema(null, templateId, initialDefaults));
      }
    }
  }, [templateId, customData]);

  return data;
}

export { mapFormDataToTemplateSchema };

