"use client";

import { use } from "react";
import TemplatePreviewPage from "../components/TemplatePreviewPage";

/**
 * Dynamic Template Preview Page
 * Supports all current and future templates via route parameter:
 * /merchant/templates/[templateId] (e.g. /merchant/templates/template1)
 */
export default function DynamicTemplatePreviewPage({ params }) {
  const resolvedParams = use(params);
  const templateId = resolvedParams?.templateId || "template1";

  return <TemplatePreviewPage templateId={templateId} />;
}

