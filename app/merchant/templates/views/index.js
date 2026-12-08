"use client";

import Template1View from "./Template1View";
import Template2View from "./Template2View";
import Template3View from "./Template3View";
import Template4View from "./Template4View";
import Template5View from "./Template5View";
import Template6View from "./Template6View";

export {
  Template1View,
  Template2View,
  Template3View,
  Template4View,
  Template5View,
  Template6View,
};

/**
 * Returns the matching actual template view component for a given template ID
 * @param {string} templateId - "template1" | "template2" | "template3" | "template4" | "template5" | "template6"
 */
export function getTemplateComponent(templateId) {
  switch (templateId) {
    case "template1":
      return Template1View;
    case "template2":
      return Template2View;
    case "template3":
      return Template3View;
    case "template4":
      return Template4View;
    case "template5":
      return Template5View;
    case "template6":
      return Template6View;
    default:
      return Template1View;
  }
}
