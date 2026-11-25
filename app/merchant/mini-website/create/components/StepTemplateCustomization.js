"use client";

import React from "react";
import { Sparkles } from "lucide-react";

/**
 * StepTemplateCustomization Component
 * Dedicated Step 6 in the Business Form: "Template Content & Customization"
 * Maps directly into the teammate's original single-page template (Jumbo Stationary)
 * with complete fallbacks to the original template copy.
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
            Personalize your store headline, highlights, story, and customer quote for{" "}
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
          The fields below correspond to the sections of your chosen template. Every field has been pre-filled with recommended defaults. If left empty, the template automatically falls back to its original design defaults.
        </p>
      </div>

      <div className="space-y-6">
        {/* ================= SECTION 1: HERO SECTION ================= */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
            <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
              1
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900">
                Hero Section
              </h3>
              <p className="text-[11px] text-gray-400">
                Main storefront headline, key highlights, and primary call-to-action
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Store Headline */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Hero Store Headline
              </label>
              <input
                type="text"
                value={
                  custom.heroHeadline !== undefined
                    ? custom.heroHeadline
                    : formData.businessName || "Jumbo Stationary"
                }
                onChange={(e) => handleFieldChange("heroHeadline", e.target.value)}
                placeholder="e.g. Jumbo Stationary"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Large bold title displayed in the golden hero section
              </span>
            </div>

            {/* CTA Button Text */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Explore Button Label
              </label>
              <input
                type="text"
                value={
                  custom.heroBtnText !== undefined
                    ? custom.heroBtnText
                    : "Explore All Our Products"
                }
                onChange={(e) => handleFieldChange("heroBtnText", e.target.value)}
                placeholder="e.g. Explore All Our Products"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Button label scrolling customers directly to your catalog
              </span>
            </div>
          </div>

          {/* 2 Highlight Badges Grid */}
          <div className="pt-2">
            <label className="block text-xs font-bold text-gray-700 mb-2">
              Key Store Highlights (2 Badges)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Highlight 1 */}
              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200/80 space-y-2">
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">
                  Highlight #1
                </span>
                <div>
                  <input
                    type="text"
                    value={
                      custom.highlight1Title !== undefined
                        ? custom.highlight1Title
                        : "10,000+ Customers"
                    }
                    onChange={(e) =>
                      handleFieldChange("highlight1Title", e.target.value)
                    }
                    placeholder="e.g. 10,000+ Customers"
                    className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-900 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <textarea
                    rows={2}
                    value={
                      custom.highlight1Desc !== undefined
                        ? custom.highlight1Desc
                        : "Providing reliable products for your everyday needs."
                    }
                    onChange={(e) =>
                      handleFieldChange("highlight1Desc", e.target.value)
                    }
                    placeholder="Short description"
                    className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 focus:outline-none focus:border-emerald-600 leading-snug"
                  />
                </div>
              </div>

              {/* Highlight 2 */}
              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200/80 space-y-2">
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">
                  Highlight #2
                </span>
                <div>
                  <input
                    type="text"
                    value={
                      custom.highlight2Title !== undefined
                        ? custom.highlight2Title
                        : "Best Quality"
                    }
                    onChange={(e) =>
                      handleFieldChange("highlight2Title", e.target.value)
                    }
                    placeholder="e.g. Best Quality"
                    className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-900 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <textarea
                    rows={2}
                    value={
                      custom.highlight2Desc !== undefined
                        ? custom.highlight2Desc
                        : "Find all your stationary needs in one place with best quality."
                    }
                    onChange={(e) =>
                      handleFieldChange("highlight2Desc", e.target.value)
                    }
                    placeholder="Short description"
                    className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 focus:outline-none focus:border-emerald-600 leading-snug"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SECTION 2: OUR STORY SECTION ================= */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
            <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
              2
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900">
                Our Story Section
              </h3>
              <p className="text-[11px] text-gray-400">
                The soft blue split section establishing your brand narrative and craft
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Story Headline
            </label>
            <input
              type="text"
              value={
                custom.storyTitle !== undefined
                  ? custom.storyTitle
                  : "Where Every Cup Tells a Story"
              }
              onChange={(e) => handleFieldChange("storyTitle", e.target.value)}
              placeholder="e.g. Where Every Cup Tells a Story"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
            />
            <span className="text-[10px] text-gray-400 mt-1 block">
              Serif heading displayed on the soft blue story banner
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Story Narrative (Paragraph 1)
            </label>
            <textarea
              rows={2}
              value={
                custom.storyText1 !== undefined
                  ? custom.storyText1
                  : formData.businessDescription ||
                    "Immerse yourself in our collection and discover the joy of creating your best work with Jumbo Stationary. Let us fuel your creativity. Every product we make is crafted with premium quality materials, and a commitment to excellence."
              }
              onChange={(e) => handleFieldChange("storyText1", e.target.value)}
              placeholder="Tell your customers about your background, collection, and quality commitment"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Brand Philosophy (Paragraph 2)
            </label>
            <textarea
              rows={2}
              value={
                custom.storyText2 !== undefined
                  ? custom.storyText2
                  : 'When you put pen to paper, it gives you peace of mind. Let your ideas flow freely, with a trusted brand behind you, and a world of imagination ahead. Discover why "Jumbo" is a name you can trust, with quality in your hand.'
              }
              onChange={(e) => handleFieldChange("storyText2", e.target.value)}
              placeholder="A second sentence or quote about why customers can trust your brand"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 leading-relaxed"
            />
          </div>
        </div>

        {/* ================= SECTION 3: TESTIMONIAL QUOTE ================= */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
            <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-xs">
              3
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900">
                Customer Testimonial Section
              </h3>
              <p className="text-[11px] text-gray-400">
                Featured customer review displayed with circular avatar
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Featured Customer Quote
            </label>
            <textarea
              rows={2}
              value={
                custom.testimonialQuote !== undefined
                  ? custom.testimonialQuote
                  : '"Highly recommended stationary store in town. Best quality products, wide selection, and great service. I\'ve found everything I needed for my artwork!"'
              }
              onChange={(e) =>
                handleFieldChange("testimonialQuote", e.target.value)
              }
              placeholder='e.g. "Highly recommended store in town. Best quality products and great service!"'
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 leading-relaxed italic"
            />
            <span className="text-[10px] text-gray-400 mt-1 block">
              Customer endorsement quote displayed in italics on the testimonial banner
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
