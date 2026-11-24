"use client";

import React from "react";
import { Sparkles, Layout, Type, FileText, ShoppingBag } from "lucide-react";

/**
 * StepTemplateCustomization Component
 * Dedicated Step 6 in the Business Form: "Template Content & Customization"
 * Allows merchants to customize slogans, headlines, story description,
 * and catalog labels that exist natively in the single-page template.
 */
export default function StepTemplateCustomization({
  formData = {},
  onChange,
  selectedTemplate = null,
  errors = {},
}) {
  const custom = formData.templateCustomization || {};

  const handleFieldChange = (field, value) => {
    onChange({
      templateCustomization: {
        ...custom,
        [field]: value,
      },
    });
  };

  const templateName = selectedTemplate?.title || "Stationery & Gifts (Single Page)";

  return (
    <div className="space-y-6">
      {/* Step Header */}
      <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              Template Content &amp; Customization
            </h2>
            <span className="bg-emerald-50 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              Single-Page Template
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Personalize your website copy, slogans, story text, and catalog headings for{" "}
            <span className="font-semibold text-gray-800">{templateName}</span>.
          </p>
        </div>
        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 shrink-0">
          Step 6 of 7
        </span>
      </div>

      {/* Info Callout */}
      <div className="bg-[#f0f9ff] rounded-2xl border border-sky-100 p-4 flex items-start gap-3 text-xs text-sky-950">
        <Sparkles size={18} className="text-sky-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          The fields below correspond to the exact text sections that exist in your chosen template. Every field has been pre-filled with recommended defaults. If left empty, the template automatically falls back to its original design defaults.
        </p>
      </div>

      <div className="space-y-6">
        {/* ================= SECTION 1: HERO / BANNER SECTION ================= */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
            <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center font-bold text-xs">
              1
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900">
                Hero / Banner Section
              </h3>
              <p className="text-[11px] text-gray-400">
                The top-most section customers see when arriving at your website
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Hero Badge Tag */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Top Badge Tag
              </label>
              <input
                type="text"
                value={custom.heroBadge !== undefined ? custom.heroBadge : "FEATURED STORE"}
                onChange={(e) => handleFieldChange("heroBadge", e.target.value)}
                placeholder="e.g. FEATURED STORE"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Highlighted badge tag above the main headline (Default: FEATURED STORE)
              </span>
            </div>

            {/* CTA Button Text */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Hero Primary Button Text
              </label>
              <input
                type="text"
                value={custom.heroBtnText !== undefined ? custom.heroBtnText : "Learn About Our Products"}
                onChange={(e) => handleFieldChange("heroBtnText", e.target.value)}
                placeholder="e.g. Learn About Our Products"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Button label that scrolls visitors directly to your catalog
              </span>
            </div>
          </div>

          {/* Business Slogan / Headline */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Hero Slogan / Headline
            </label>
            <input
              type="text"
              value={
                custom.heroHeadline !== undefined
                  ? custom.heroHeadline
                  : `${formData.businessName || "Mahalakshmi Chambers"} – ${formData.category || "Stationery & Gifts"}`
              }
              onChange={(e) => handleFieldChange("heroHeadline", e.target.value)}
              placeholder="e.g. Mahalakshmi Chambers – Stationery & Gifts"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
            />
            <span className="text-[10px] text-gray-400 mt-1 block">
              Main store headline in your brand's font
            </span>
          </div>

          {/* Hero Short Description */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Hero Subtitle / Short Description
            </label>
            <textarea
              rows={2}
              value={
                custom.heroDescription !== undefined
                  ? custom.heroDescription
                  : formData.businessDescription ||
                    "Stationery, art supplies and gifts for students, offices and artists. Trusted in Kolhapur since 2012."
              }
              onChange={(e) => handleFieldChange("heroDescription", e.target.value)}
              placeholder="Short introductory description under your main hero headline"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 leading-relaxed"
            />
          </div>
        </div>

        {/* ================= SECTION 2: STORY STRIP / ABOUT BANNER ================= */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
            <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
              2
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900">
                Story Strip / About Banner
              </h3>
              <p className="text-[11px] text-gray-400">
                The soft mint banner strip that introduces your brand story and establishes trust
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Story Banner Title / Motto
            </label>
            <input
              type="text"
              value={
                custom.storyTitle !== undefined
                  ? custom.storyTitle
                  : custom.bannerTitle !== undefined
                  ? custom.bannerTitle
                  : "Where Every Page Tells a Story"
              }
              onChange={(e) => {
                handleFieldChange("storyTitle", e.target.value);
                handleFieldChange("bannerTitle", e.target.value);
              }}
              placeholder="e.g. Where Every Page Tells a Story"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
            />
            <span className="text-[10px] text-gray-400 mt-1 block">
              Motto or narrative title displayed in the banner strip (Default: Where Every Page Tells a Story)
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Story Detailed Narrative / Mission Statement
            </label>
            <textarea
              rows={2}
              value={
                custom.storyText !== undefined
                  ? custom.storyText
                  : custom.bannerSubtitle !== undefined
                  ? custom.bannerSubtitle
                  : "Since 2012 we have supplied students, artists and offices with trusted stationery."
              }
              onChange={(e) => {
                handleFieldChange("storyText", e.target.value);
                handleFieldChange("bannerSubtitle", e.target.value);
              }}
              placeholder="Tell your customers about your background, heritage or quality commitment"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 leading-relaxed"
            />
            <span className="text-[10px] text-gray-400 mt-1 block">
              Detailed narrative or trust statement displayed alongside the story banner title
            </span>
          </div>
        </div>

        {/* ================= SECTION 3: CATALOG SECTION LABELS ================= */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
            <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-xs">
              3
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900">
                Catalog Section Headings
              </h3>
              <p className="text-[11px] text-gray-400">
                Labels appearing directly above your products grid
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Catalog Heading
              </label>
              <input
                type="text"
                value={custom.catalogHeading !== undefined ? custom.catalogHeading : "FEATURED CATALOG ITEMS"}
                onChange={(e) => handleFieldChange("catalogHeading", e.target.value)}
                placeholder="e.g. FEATURED CATALOG ITEMS or OUR POPULAR PRODUCTS"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Header label for the product catalog section (Default: FEATURED CATALOG ITEMS)
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Right-Hand Status / Tag
              </label>
              <input
                type="text"
                value={custom.catalogBadge !== undefined ? custom.catalogBadge : "Online ordering enabled"}
                onChange={(e) => handleFieldChange("catalogBadge", e.target.value)}
                placeholder="e.g. Online ordering enabled or Direct store pickup"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Status note tag opposite the catalog heading (Default: Online ordering enabled)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
