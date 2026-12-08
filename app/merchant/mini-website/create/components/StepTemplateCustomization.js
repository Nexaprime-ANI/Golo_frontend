"use client";

import React, { useRef, useState } from "react";
import {
  Sparkles,
  UploadCloud,
  X,
  Plus,
  Trash2,
  SlidersHorizontal,
  HelpCircle,
  RefreshCw,
  Images,
  RotateCcw,
} from "lucide-react";
import {
  getTemplateCustomizationDefaults,
  getTemplateBrandingDefaults,
} from "../../../templates/utils/templateBrandingDefaults";

/**
 * StepTemplateCustomization Component
 * Dedicated Step 5 in the Business Form: "Template Content & Customization"
 * Renders template-specific sections & defaults for template1, template2, and template3.
 */
export default function StepTemplateCustomization({
  formData = {},
  onChange,
  selectedTemplate = null,
  errors = {},
}) {
  const templateId = selectedTemplate?.id || "template1";
  const isTemplate2 = templateId === "template2";
  const isTemplate3 = templateId === "template3";
  const isTemplate4 = templateId === "template4";
  const isTemplate5 = templateId === "template5";
  const isTemplate6 = templateId === "template6";
  const defaults = getTemplateCustomizationDefaults(templateId);
  const brandingDefaults = getTemplateBrandingDefaults(templateId);
  const custom = formData.templateCustomization || {};
  const storyStripInputRef = useRef(null);
  const storyStripReplaceRef = useRef(null);
  const galleryAddInputRef = useRef(null);
  const galleryReplaceInputRef = useRef(null);
  const [replacingStoryId, setReplacingStoryId] = useState(null);
  const [replacingGalleryId, setReplacingGalleryId] = useState(null);

  const storyStripItems = Array.isArray(formData.storyImages)
    ? formData.storyImages
    : brandingDefaults.storyImages || brandingDefaults.businessImages || [];
  const galleryItems = Array.isArray(formData.galleryImages)
    ? formData.galleryImages
    : brandingDefaults.galleryImages || [];

  const readSingleFile = (file, onUrl) => {
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    onUrl(blobUrl);
    if (file.size <= 1.5 * 1024 * 1024 && typeof FileReader !== "undefined") {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const dataUrl = evt.target?.result;
        if (dataUrl && typeof dataUrl === "string") {
          onUrl(dataUrl);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddStoryStripFiles = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const available = Math.max(0, 4 - storyStripItems.length);
    const chosen = files.slice(0, available);
    const newItems = chosen.map((file, idx) => ({
      id: `story-${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      label: `Story Photo ${storyStripItems.length + idx + 1}`,
      isDefault: false,
      isCustom: true,
    }));
    let latest = [...storyStripItems, ...newItems];
    onChange({ storyImages: latest, storyImagesCustomized: true });
    chosen.forEach((file, idx) => {
      const tid = newItems[idx].id;
      readSingleFile(file, (dataUrl) => {
        latest = latest.map((item) => (item.id === tid ? { ...item, url: dataUrl } : item));
        onChange({ storyImages: latest, storyImagesCustomized: true });
      });
    });
    e.target.value = "";
  };

  const handleReplaceStoryStripFile = (e) => {
    const file = e.target.files?.[0];
    const targetId = replacingStoryId;
    setReplacingStoryId(null);
    if (!file || !targetId) return;
    readSingleFile(file, (url) => {
      onChange({
        storyImages: storyStripItems.map((item) =>
          item.id === targetId ? { ...item, url, isDefault: false, isCustom: true } : item
        ),
        storyImagesCustomized: true,
      });
    });
    e.target.value = "";
  };

  const handleRemoveStoryStripItem = (id) => {
    onChange({
      storyImages: storyStripItems.filter((item) => item.id !== id),
      storyImagesCustomized: true,
    });
  };

  const handleResetStoryStrip = () => {
    const defaultsList = (brandingDefaults.storyImages || brandingDefaults.businessImages || []).map(
      (img) => ({ ...img })
    );
    onChange({ storyImages: defaultsList, storyImagesCustomized: false });
  };

  const handleAddGalleryFiles = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const available = Math.max(0, 9 - galleryItems.length);
    const chosen = files.slice(0, available);
    const newItems = chosen.map((file, idx) => ({
      id: `gal-${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      label: `Gallery Photo ${galleryItems.length + idx + 1}`,
      isDefault: false,
      isCustom: true,
    }));
    let latest = [...galleryItems, ...newItems];
    onChange({ galleryImages: latest, galleryImagesCustomized: true });
    chosen.forEach((file, idx) => {
      const tid = newItems[idx].id;
      readSingleFile(file, (dataUrl) => {
        latest = latest.map((item) => (item.id === tid ? { ...item, url: dataUrl } : item));
        onChange({ galleryImages: latest, galleryImagesCustomized: true });
      });
    });
    e.target.value = "";
  };

  const handleReplaceGalleryFile = (e) => {
    const file = e.target.files?.[0];
    const targetId = replacingGalleryId;
    setReplacingGalleryId(null);
    if (!file || !targetId) return;
    readSingleFile(file, (url) => {
      onChange({
        galleryImages: galleryItems.map((item) =>
          item.id === targetId ? { ...item, url, isDefault: false, isCustom: true } : item
        ),
        galleryImagesCustomized: true,
      });
    });
    e.target.value = "";
  };

  const handleUpdateGalleryCaption = (id, label) => {
    onChange({
      galleryImages: galleryItems.map((item) => (item.id === id ? { ...item, label } : item)),
      galleryImagesCustomized: true,
    });
  };

  const handleRemoveGalleryItem = (id) => {
    onChange({
      galleryImages: galleryItems.filter((item) => item.id !== id),
      galleryImagesCustomized: true,
    });
  };

  const handleResetGallery = () => {
    const defaultsList = (brandingDefaults.galleryImages || []).map((img) => ({ ...img }));
    onChange({ galleryImages: defaultsList, galleryImagesCustomized: false });
  };

  const faqItems =
    Array.isArray(formData.faqs) && formData.faqs.length > 0
      ? formData.faqs
      : brandingDefaults.faqs || [];

  const handleFaqChange = (idx, field, val) => {
    const next = faqItems.map((item, i) => (i === idx ? { ...item, [field]: val } : item));
    onChange({ faqs: next });
  };

  const handleAddFaq = () => {
    onChange({
      faqs: [
        ...faqItems,
        {
          id: `faq-${Date.now()}`,
          question: "Do you offer eggless or custom celebration cakes?",
          answer: "Yes! Most seasonal pastries and celebration cakes can be customized eggless with 24 hours notice.",
        },
      ],
    });
  };

  const handleRemoveFaq = (idx) => {
    onChange({
      faqs: faqItems.filter((_, i) => i !== idx),
    });
  };
  const storyImageInputRef = useRef(null);
  const testimonialImageInputRef = useRef(null);

  const handleFieldChange = (field, value) => {
    onChange({
      templateCustomization: {
        ...custom,
        [field]: value,
      },
    });
  };

  const handleStoryImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const blobUrl = URL.createObjectURL(file);
      handleFieldChange("storyImageUrl", blobUrl);

      // Read as Data URL so the custom image persists in localStorage drafts across reloads
      const reader = new FileReader();
      reader.onload = (uploadEvt) => {
        const dataUrl = uploadEvt.target?.result;
        if (dataUrl && typeof dataUrl === "string") {
          handleFieldChange("storyImageUrl", dataUrl);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveStoryImage = (e) => {
    e?.stopPropagation?.();
    if (storyImageInputRef.current) {
      storyImageInputRef.current.value = "";
    }
    handleFieldChange("storyImageUrl", null);
  };

  const handleTestimonialImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const blobUrl = URL.createObjectURL(file);
      handleFieldChange("testimonialImageUrl", blobUrl);

      // Read as Data URL so the custom image persists in localStorage drafts across reloads
      const reader = new FileReader();
      reader.onload = (uploadEvt) => {
        const dataUrl = uploadEvt.target?.result;
        if (dataUrl && typeof dataUrl === "string") {
          handleFieldChange("testimonialImageUrl", dataUrl);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveTestimonialImage = (e) => {
    e?.stopPropagation?.();
    if (testimonialImageInputRef.current) {
      testimonialImageInputRef.current.value = "";
    }
    handleFieldChange("testimonialImageUrl", null);
  };

  const templateName =
    selectedTemplate?.title ||
    (isTemplate6
      ? "Full Storefront + Admin Panel"
      : isTemplate5
      ? "Cafe & Restaurant"
      : isTemplate4
      ? "Home Services"
      : isTemplate3
      ? "Real Estate"
      : isTemplate2
      ? "Photography & Studio"
      : "Stationery & Gifts (Single Page)");

  return (
    <div className="space-y-6">
      {/* Step Header */}
      <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              Template Content &amp; Customization
            </h2>
            <span className="bg-emerald-50 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-200 uppercase tracking-wider">
              {isTemplate6
                ? "Full Website + Admin Panel"
                : isTemplate5
                ? "Cafe & Bistro Template"
                : isTemplate4
                ? "Home Services Pro Template"
                : isTemplate3
                ? "Real Estate Portfolio Template"
                : isTemplate2
                ? "Studio Portfolio Template"
                : "Single-Page Template"}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            {isTemplate6
              ? "Personalize navbar option names, Hero copy, Story, Catalogue, Gallery, FAQs, and Contact sections for "
              : isTemplate5
              ? "Personalize your Hero showcase, Culinary Heritage story, and Menu / Contact headings for "
              : isTemplate4
              ? "Personalize your Hero banner, contractor profile & stats, and Services / Contact page copy for "
              : isTemplate3
              ? "Personalize your Hero banner, What We Offer pillars, Featured Properties, and About/Details sections for "
              : isTemplate2
              ? "Personalize your Hero showcase, About Us story, studio metrics, and portfolio labels for "
              : "Personalize your store headline, highlights, story, and customer quote for "}
            <span className="font-semibold text-gray-800">{templateName}</span>.
          </p>
        </div>
        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 shrink-0">
          Step 5 of 6
        </span>
      </div>

      {/* Info Callout */}
      <div className="bg-[#f0f9ff] rounded-2xl border border-sky-100 p-4 flex items-start gap-3 text-xs text-sky-950">
        <Sparkles size={18} className="text-sky-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          The fields below correspond to the sections of your chosen template. Every field has been pre-filled with recommended defaults. If left empty, the template automatically falls back to its original design defaults.
        </p>
      </div>

      {isTemplate2 ? (
        <div className="space-y-6">
          {/* ================= TEMPLATE 2 SECTION 1: HEADER & HOME HERO ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                1
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Header &amp; Home Hero Section
                </h3>
                <p className="text-[11px] text-gray-400">
                  Studio availability pill, main hero headline, CTA button, and services preview heading
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Hero Headline
                </label>
                <textarea
                  rows={2}
                  value={
                    custom.heroHeadline !== undefined
                      ? custom.heroHeadline
                      : defaults.heroHeadline || "Capturing\nLife's Radiance"
                  }
                  onChange={(e) => handleFieldChange("heroHeadline", e.target.value)}
                  placeholder={"Capturing\nLife's Radiance"}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium resize-none"
                />
                <span className="text-[10px] text-gray-400 mt-1 block">
                  Put the highlighted phrase on a second line for the sage italic style
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Primary CTA Button Label
                  </label>
                  <input
                    type="text"
                    value={
                      custom.heroBtnText !== undefined
                        ? custom.heroBtnText
                        : defaults.heroBtnText || "Explore Our Portfolios"
                    }
                    onChange={(e) => handleFieldChange("heroBtnText", e.target.value)}
                    placeholder="e.g. Explore Our Portfolios"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Header Status Badge
                  </label>
                  <input
                    type="text"
                    value={
                      custom.statusBadge !== undefined
                        ? custom.statusBadge
                        : defaults.statusBadge || "Studio Open"
                    }
                    onChange={(e) => handleFieldChange("statusBadge", e.target.value)}
                    placeholder="e.g. Studio Open"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Home Services Eyebrow Label
                </label>
                <input
                  type="text"
                  value={
                    custom.servicesEyebrow !== undefined
                      ? custom.servicesEyebrow
                      : defaults.servicesEyebrow || "OUR EXPERTISE"
                  }
                  onChange={(e) => handleFieldChange("servicesEyebrow", e.target.value)}
                  placeholder="e.g. OUR EXPERTISE"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Home Services Section Heading
                </label>
                <input
                  type="text"
                  value={
                    custom.servicesSectionTitle !== undefined
                      ? custom.servicesSectionTitle
                      : defaults.servicesSectionTitle || "Curated Photography Services"
                  }
                  onChange={(e) =>
                    handleFieldChange("servicesSectionTitle", e.target.value)
                  }
                  placeholder="e.g. Curated Photography Services"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* ================= TEMPLATE 2 SECTION 2: ABOUT US PAGE & STUDIO STORY ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
                2
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  About Us Page &amp; Studio Highlights
                </h3>
                <p className="text-[11px] text-gray-400">
                  Controls the About Us story section, portrait photo, and key achievement counters
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  About Eyebrow Label
                </label>
                <input
                  type="text"
                  value={
                    custom.aboutEyebrow !== undefined
                      ? custom.aboutEyebrow
                      : defaults.aboutEyebrow || "OUR ESSENCE"
                  }
                  onChange={(e) => handleFieldChange("aboutEyebrow", e.target.value)}
                  placeholder="e.g. OUR ESSENCE"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  About Us Headline
                </label>
                <input
                  type="text"
                  value={
                    custom.storyTitle !== undefined
                      ? custom.storyTitle
                      : defaults.storyTitle || "Crafting Timeless Moments Since Inception"
                  }
                  onChange={(e) => handleFieldChange("storyTitle", e.target.value)}
                  placeholder="e.g. Crafting Timeless Moments Since Inception"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>
            </div>

            {/* About Us / Studio Portrait Image Upload */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-gray-700">
                  About Us Studio Photo
                </label>
                {custom.storyImageUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveStoryImage}
                    className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
                  >
                    Remove Image
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="relative">
                  <div
                    onClick={() => storyImageInputRef.current?.click()}
                    className="w-28 h-32 sm:w-32 sm:h-36 rounded-2xl border border-teal-200 bg-teal-50/50 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-90 transition-all shadow-2xs group relative"
                  >
                    <img
                      src={
                        custom.storyImageUrl ||
                        defaults.defaultStoryImageUrl ||
                        "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=900&q=80"
                      }
                      alt="About Studio Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold">
                      {custom.storyImageUrl ? "Change Photo" : "Replace Photo"}
                    </div>
                  </div>

                  {custom.storyImageUrl && (
                    <button
                      type="button"
                      onClick={handleRemoveStoryImage}
                      title="Remove custom studio photo"
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
                    >
                      <X size={13} className="stroke-[2.5]" />
                    </button>
                  )}
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-gray-700 font-semibold">
                    {custom.storyImageUrl
                      ? "Custom studio portrait uploaded"
                      : "Default studio portrait active"}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    Portrait ratio (4:5) recommended for the About Us page showcase.
                  </p>
                  <p className="text-[10px] text-gray-400">
                    Your Step 2 Business Images also automatically populate the Studio Gallery below it.
                  </p>
                  <div className="pt-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => storyImageInputRef.current?.click()}
                      className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline cursor-pointer"
                    >
                      {custom.storyImageUrl ? "Change Studio Photo" : "Upload Studio Photo"}
                    </button>
                    {custom.storyImageUrl && (
                      <>
                        <span className="text-gray-300 text-xs">·</span>
                        <button
                          type="button"
                          onClick={handleRemoveStoryImage}
                          className="text-xs font-medium text-gray-500 hover:text-rose-600 cursor-pointer"
                        >
                          Reset to default
                        </button>
                      </>
                    )}
                  </div>
                  <input
                    ref={storyImageInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleStoryImageUpload}
                    className="hidden"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                About Studio Story
              </label>
              <textarea
                rows={3}
                value={
                  custom.storyText1 !== undefined
                    ? custom.storyText1
                    : formData.businessDescription || defaults.storyText1 || ""
                }
                onChange={(e) => handleFieldChange("storyText1", e.target.value)}
                placeholder="Share your studio journey, photography philosophy, and what makes sessions special"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 leading-relaxed"
              />
            </div>

            {/* Two Studio Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200/80 space-y-2">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                  Studio Metric #1
                </span>
                <input
                  type="text"
                  value={
                    custom.highlight1Title !== undefined
                      ? custom.highlight1Title
                      : defaults.highlight1Title || "1,200+"
                  }
                  onChange={(e) => handleFieldChange("highlight1Title", e.target.value)}
                  placeholder="e.g. 1,200+"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-900 focus:outline-none focus:border-emerald-600"
                />
                <input
                  type="text"
                  value={
                    custom.highlight1Desc !== undefined
                      ? custom.highlight1Desc
                      : defaults.highlight1Desc || "Sessions Captured"
                  }
                  onChange={(e) => handleFieldChange("highlight1Desc", e.target.value)}
                  placeholder="e.g. Sessions Captured"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200/80 space-y-2">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                  Studio Metric #2
                </span>
                <input
                  type="text"
                  value={
                    custom.highlight2Title !== undefined
                      ? custom.highlight2Title
                      : defaults.highlight2Title || "15+"
                  }
                  onChange={(e) => handleFieldChange("highlight2Title", e.target.value)}
                  placeholder="e.g. 15+"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-900 focus:outline-none focus:border-emerald-600"
                />
                <input
                  type="text"
                  value={
                    custom.highlight2Desc !== undefined
                      ? custom.highlight2Desc
                      : defaults.highlight2Desc || "Studio Awards"
                  }
                  onChange={(e) => handleFieldChange("highlight2Desc", e.target.value)}
                  placeholder="e.g. Studio Awards"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                About CTA Button Label
              </label>
              <input
                type="text"
                value={
                  custom.aboutBtnText !== undefined
                    ? custom.aboutBtnText
                    : defaults.aboutBtnText || "View Our Services"
                }
                onChange={(e) => handleFieldChange("aboutBtnText", e.target.value)}
                placeholder="e.g. View Our Services"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          {/* ================= TEMPLATE 2 SECTION 3: SERVICES PORTFOLIO HEADER ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                3
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Services Page Header
                </h3>
                <p className="text-[11px] text-gray-400">
                  Heading and subtitle shown at the top of your dedicated Services catalog page
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Catalog Eyebrow
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioBadge !== undefined
                      ? custom.portfolioBadge
                      : defaults.portfolioBadge || "AURA PORTFOLIO"
                  }
                  onChange={(e) => handleFieldChange("portfolioBadge", e.target.value)}
                  placeholder="e.g. AURA PORTFOLIO"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Catalog Page Title
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioTitle !== undefined
                      ? custom.portfolioTitle
                      : defaults.portfolioTitle || "Our Photography Services"
                  }
                  onChange={(e) => handleFieldChange("portfolioTitle", e.target.value)}
                  placeholder="e.g. Our Photography Services"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Catalog Subtitle
              </label>
              <input
                type="text"
                value={
                  custom.portfolioSubtitle !== undefined
                    ? custom.portfolioSubtitle
                    : defaults.portfolioSubtitle ||
                      "Browse our packages or search to find the ideal setup for your next session."
                }
                onChange={(e) => handleFieldChange("portfolioSubtitle", e.target.value)}
                placeholder="Short intro above the search & sort bar"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>
        </div>
      ) : isTemplate3 ? (
        <div className="space-y-6">
          {/* ================= TEMPLATE 3 SECTION 1: HEADER & HERO SHOWCASE ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-rose-100 text-rose-800 flex items-center justify-center font-bold text-xs">
                1
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Header &amp; Hero Showcase
                </h3>
                <p className="text-[11px] text-gray-400">
                  Top enquiry CTA pill, trust badge, hero headline, and properties CTA button
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Hero Headline
                </label>
                <textarea
                  rows={2}
                  value={
                    custom.heroHeadline !== undefined
                      ? custom.heroHeadline
                      : defaults.heroHeadline || "Find Your Perfect Home\nwith Aura Estates."
                  }
                  onChange={(e) => handleFieldChange("heroHeadline", e.target.value)}
                  placeholder={"Find Your Perfect Home\nwith Aura Estates."}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium resize-none"
                />
                <span className="text-[10px] text-gray-400 mt-1 block">
                  Put the second line in terracotta italic serif for editorial emphasis
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Hero Trust Badge
                  </label>
                  <input
                    type="text"
                    value={
                      custom.heroBadge !== undefined
                        ? custom.heroBadge
                        : defaults.heroBadge || "Trusted Real Estate Partner"
                    }
                    onChange={(e) => handleFieldChange("heroBadge", e.target.value)}
                    placeholder="e.g. Trusted Real Estate Partner"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Explore CTA Label
                    </label>
                    <input
                      type="text"
                      value={
                        custom.heroBtnText !== undefined
                          ? custom.heroBtnText
                          : defaults.heroBtnText || "Explore Properties"
                      }
                      onChange={(e) => handleFieldChange("heroBtnText", e.target.value)}
                      placeholder="Explore Properties"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Header Button Label
                    </label>
                    <input
                      type="text"
                      value={
                        custom.statusBadge !== undefined
                          ? custom.statusBadge
                          : defaults.statusBadge || "Enquire"
                      }
                      onChange={(e) => handleFieldChange("statusBadge", e.target.value)}
                      placeholder="Enquire"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= TEMPLATE 3 SECTION 2: WHAT WE OFFER (3 PILLARS) ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                2
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  &ldquo;What We Offer&rdquo; Services Section
                </h3>
                <p className="text-[11px] text-gray-400">
                  Customize the 3 advisory pillars displayed in the warm beige band on Home
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Section Heading
                </label>
                <input
                  type="text"
                  value={
                    custom.storyTitle !== undefined
                      ? custom.storyTitle
                      : defaults.storyTitle || "What We Offer"
                  }
                  onChange={(e) => handleFieldChange("storyTitle", e.target.value)}
                  placeholder="e.g. What We Offer"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Section Subtitle
                </label>
                <input
                  type="text"
                  value={
                    custom.storyText1 !== undefined
                      ? custom.storyText1
                      : defaults.storyText1 ||
                        "Tailored real estate solutions whether you are purchasing, leasing, or investing."
                  }
                  onChange={(e) => handleFieldChange("storyText1", e.target.value)}
                  placeholder="Short summary of your advisory services"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              {/* Pillar 1 */}
              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200/80 space-y-2">
                <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider">
                  Pillar #1
                </span>
                <input
                  type="text"
                  value={
                    custom.highlight1Title !== undefined
                      ? custom.highlight1Title
                      : defaults.highlight1Title || "Luxury Residential"
                  }
                  onChange={(e) => handleFieldChange("highlight1Title", e.target.value)}
                  placeholder="e.g. Luxury Residential"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-900 focus:outline-none focus:border-emerald-600"
                />
                <textarea
                  rows={2}
                  value={
                    custom.highlight1Desc !== undefined
                      ? custom.highlight1Desc
                      : defaults.highlight1Desc || ""
                  }
                  onChange={(e) => handleFieldChange("highlight1Desc", e.target.value)}
                  placeholder="Pillar description"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 focus:outline-none focus:border-emerald-600 leading-snug"
                />
              </div>

              {/* Pillar 2 */}
              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200/80 space-y-2">
                <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider">
                  Pillar #2
                </span>
                <input
                  type="text"
                  value={
                    custom.highlight2Title !== undefined
                      ? custom.highlight2Title
                      : defaults.highlight2Title || "Commercial Spaces"
                  }
                  onChange={(e) => handleFieldChange("highlight2Title", e.target.value)}
                  placeholder="e.g. Commercial Spaces"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-900 focus:outline-none focus:border-emerald-600"
                />
                <textarea
                  rows={2}
                  value={
                    custom.highlight2Desc !== undefined
                      ? custom.highlight2Desc
                      : defaults.highlight2Desc || ""
                  }
                  onChange={(e) => handleFieldChange("highlight2Desc", e.target.value)}
                  placeholder="Pillar description"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 focus:outline-none focus:border-emerald-600 leading-snug"
                />
              </div>

              {/* Pillar 3 */}
              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200/80 space-y-2">
                <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider">
                  Pillar #3
                </span>
                <input
                  type="text"
                  value={
                    custom.highlight3Title !== undefined
                      ? custom.highlight3Title
                      : defaults.highlight3Title || "Property Management"
                  }
                  onChange={(e) => handleFieldChange("highlight3Title", e.target.value)}
                  placeholder="e.g. Property Management"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-900 focus:outline-none focus:border-emerald-600"
                />
                <textarea
                  rows={2}
                  value={
                    custom.highlight3Desc !== undefined
                      ? custom.highlight3Desc
                      : defaults.highlight3Desc || ""
                  }
                  onChange={(e) => handleFieldChange("highlight3Desc", e.target.value)}
                  placeholder="Pillar description"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 focus:outline-none focus:border-emerald-600 leading-snug"
                />
              </div>
            </div>
          </div>

          {/* ================= TEMPLATE 3 SECTION 3: PORTFOLIO, PROPERTIES & ABOUT PAGES ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
                3
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Portfolio Headings, Details &amp; About Legacy
                </h3>
                <p className="text-[11px] text-gray-400">
                  Headings across Featured Properties, Properties catalog, Property Details, and About Us
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Home Portfolio Eyebrow
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioBadge !== undefined
                      ? custom.portfolioBadge
                      : defaults.portfolioBadge || "PORTFOLIO"
                  }
                  onChange={(e) => handleFieldChange("portfolioBadge", e.target.value)}
                  placeholder="PORTFOLIO"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Home Featured Section Title
                </label>
                <input
                  type="text"
                  value={
                    custom.servicesSectionTitle !== undefined
                      ? custom.servicesSectionTitle
                      : defaults.servicesSectionTitle || "Featured Properties"
                  }
                  onChange={(e) =>
                    handleFieldChange("servicesSectionTitle", e.target.value)
                  }
                  placeholder="Featured Properties"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Properties Page Title
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioTitle !== undefined
                      ? custom.portfolioTitle
                      : defaults.portfolioTitle || "Exclusive Properties"
                  }
                  onChange={(e) => handleFieldChange("portfolioTitle", e.target.value)}
                  placeholder="Exclusive Properties"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Properties Page Subtitle
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioSubtitle !== undefined
                      ? custom.portfolioSubtitle
                      : defaults.portfolioSubtitle || ""
                  }
                  onChange={(e) => handleFieldChange("portfolioSubtitle", e.target.value)}
                  placeholder="Explore curated residential and commercial listings."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Property Details Mandate Badge
                </label>
                <input
                  type="text"
                  value={
                    custom.detailBadge !== undefined
                      ? custom.detailBadge
                      : defaults.detailBadge || "EXCLUSIVE MANDATE"
                  }
                  onChange={(e) => handleFieldChange("detailBadge", e.target.value)}
                  placeholder="EXCLUSIVE MANDATE"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  About Page Eyebrow
                </label>
                <input
                  type="text"
                  value={
                    custom.aboutEyebrow !== undefined
                      ? custom.aboutEyebrow
                      : defaults.aboutEyebrow || "OUR LEGACY"
                  }
                  onChange={(e) => handleFieldChange("aboutEyebrow", e.target.value)}
                  placeholder="OUR LEGACY"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                About Us Agency Story
              </label>
              <textarea
                rows={3}
                value={
                  custom.aboutStory !== undefined
                    ? custom.aboutStory
                    : defaults.aboutStory || formData.businessDescription || ""
                }
                onChange={(e) => handleFieldChange("aboutStory", e.target.value)}
                placeholder="Share your agency legacy, RERA credentials, and market expertise"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 leading-relaxed"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Your Step 2 Business Images also automatically populate the Featured Spaces &amp; Property Details galleries.
              </span>
            </div>
          </div>
        </div>
      ) : isTemplate4 ? (
        <div className="space-y-6">
          {/* ================= TEMPLATE 4 SECTION 1: HEADER & HERO SHOWCASE ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                1
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Header, Hero Banner &amp; Home Services
                </h3>
                <p className="text-[11px] text-gray-400">
                  Booking pill button, verified badge, main headline, CTA button, and Home section headings
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Hero Headline
                </label>
                <textarea
                  rows={2}
                  value={
                    custom.heroHeadline !== undefined
                      ? custom.heroHeadline
                      : defaults.heroHeadline || "Your Home,\nPerfectly Maintained."
                  }
                  onChange={(e) => handleFieldChange("heroHeadline", e.target.value)}
                  placeholder={"Your Home,\nPerfectly Maintained."}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium resize-none"
                />
                <span className="text-[10px] text-gray-400 mt-1 block">
                  Put the highlighted phrase on the second line in warm amber
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Hero Verification Badge
                  </label>
                  <input
                    type="text"
                    value={
                      custom.heroBadge !== undefined
                        ? custom.heroBadge
                        : defaults.heroBadge || "Verified & Insured Pros"
                    }
                    onChange={(e) => handleFieldChange("heroBadge", e.target.value)}
                    placeholder="e.g. Verified & Insured Pros"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Primary CTA Label
                    </label>
                    <input
                      type="text"
                      value={
                        custom.heroBtnText !== undefined
                          ? custom.heroBtnText
                          : defaults.heroBtnText || "Explore All Services"
                      }
                      onChange={(e) => handleFieldChange("heroBtnText", e.target.value)}
                      placeholder="Explore All Services"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Header Button Label
                    </label>
                    <input
                      type="text"
                      value={
                        custom.statusBadge !== undefined
                          ? custom.statusBadge
                          : defaults.statusBadge || "Book Now"
                      }
                      onChange={(e) => handleFieldChange("statusBadge", e.target.value)}
                      placeholder="Book Now"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Home Services Eyebrow
                </label>
                <input
                  type="text"
                  value={
                    custom.servicesEyebrow !== undefined
                      ? custom.servicesEyebrow
                      : defaults.servicesEyebrow || "WHAT WE DO"
                  }
                  onChange={(e) => handleFieldChange("servicesEyebrow", e.target.value)}
                  placeholder="WHAT WE DO"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Home Services Heading
                </label>
                <input
                  type="text"
                  value={
                    custom.servicesSectionTitle !== undefined
                      ? custom.servicesSectionTitle
                      : defaults.servicesSectionTitle || "Our Premium Services"
                  }
                  onChange={(e) =>
                    handleFieldChange("servicesSectionTitle", e.target.value)
                  }
                  placeholder="Our Premium Services"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* ================= TEMPLATE 4 SECTION 2: ABOUT US / CONTRACTOR PROFILE ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-xs">
                2
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  About Us Profile, Specialties &amp; Track Record
                </h3>
                <p className="text-[11px] text-gray-400">
                  Lead technician portrait, story, trade skill badges, and 3 experience counters
                </p>
              </div>
            </div>

            {/* Portrait Image Upload */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-gray-700">
                  Team / Contractor Profile Photo
                </label>
                {custom.storyImageUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveStoryImage}
                    className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
                  >
                    Remove Image
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="relative">
                  <div
                    onClick={() => storyImageInputRef.current?.click()}
                    className="w-28 h-32 sm:w-32 sm:h-36 rounded-2xl border border-purple-200 bg-purple-50/40 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-90 transition-all shadow-2xs group relative"
                  >
                    <img
                      src={
                        custom.storyImageUrl ||
                        defaults.defaultStoryImageUrl ||
                        "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=800&q=80"
                      }
                      alt="Team Profile Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold">
                      {custom.storyImageUrl ? "Change Photo" : "Replace Photo"}
                    </div>
                  </div>

                  {custom.storyImageUrl && (
                    <button
                      type="button"
                      onClick={handleRemoveStoryImage}
                      title="Remove custom team photo"
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
                    >
                      <X size={13} className="stroke-[2.5]" />
                    </button>
                  )}
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-gray-700 font-semibold">
                    {custom.storyImageUrl
                      ? "Custom profile photo uploaded"
                      : "Default contractor portrait active"}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    Portrait photo shown inside the violet corner-accent frame on About Us.
                  </p>
                  <p className="text-[10px] text-gray-400">
                    Step 2 Business Images also automatically appear in the Team &amp; Service Gallery below it.
                  </p>
                  <div className="pt-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => storyImageInputRef.current?.click()}
                      className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline cursor-pointer"
                    >
                      {custom.storyImageUrl ? "Change Profile Photo" : "Upload Profile Photo"}
                    </button>
                    {custom.storyImageUrl && (
                      <>
                        <span className="text-gray-300 text-xs">·</span>
                        <button
                          type="button"
                          onClick={handleRemoveStoryImage}
                          className="text-xs font-medium text-gray-500 hover:text-rose-600 cursor-pointer"
                        >
                          Reset to default
                        </button>
                      </>
                    )}
                  </div>
                  <input
                    ref={storyImageInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleStoryImageUpload}
                    className="hidden"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                About Us Overview
              </label>
              <textarea
                rows={2}
                value={
                  custom.aboutStory !== undefined
                    ? custom.aboutStory
                    : defaults.aboutStory || formData.businessDescription || ""
                }
                onChange={(e) => handleFieldChange("aboutStory", e.target.value)}
                placeholder="Describe your certified team, safety standards, and guarantee"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Specialty Skill Badges (comma-separated)
                </label>
                <input
                  type="text"
                  value={
                    custom.specialties !== undefined
                      ? custom.specialties
                      : defaults.specialties || "Carpentry, Plumbing, Electrical, Painting"
                  }
                  onChange={(e) => handleFieldChange("specialties", e.target.value)}
                  placeholder="Carpentry, Plumbing, Electrical, Painting"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  About CTA Button Label
                </label>
                <input
                  type="text"
                  value={
                    custom.aboutBtnText !== undefined
                      ? custom.aboutBtnText
                      : defaults.aboutBtnText || "Book Consultation"
                  }
                  onChange={(e) => handleFieldChange("aboutBtnText", e.target.value)}
                  placeholder="Book Consultation"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            {/* 3 Track-Record Counters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200/80 space-y-2">
                <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">
                  Counter #1
                </span>
                <input
                  type="text"
                  value={
                    custom.highlight1Title !== undefined
                      ? custom.highlight1Title
                      : defaults.highlight1Title || "482+"
                  }
                  onChange={(e) => handleFieldChange("highlight1Title", e.target.value)}
                  placeholder="482+"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-900 focus:outline-none focus:border-emerald-600"
                />
                <input
                  type="text"
                  value={
                    custom.highlight1Desc !== undefined
                      ? custom.highlight1Desc
                      : defaults.highlight1Desc || "JOBS COMPLETED"
                  }
                  onChange={(e) => handleFieldChange("highlight1Desc", e.target.value)}
                  placeholder="JOBS COMPLETED"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200/80 space-y-2">
                <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">
                  Counter #2
                </span>
                <input
                  type="text"
                  value={
                    custom.highlight2Title !== undefined
                      ? custom.highlight2Title
                      : defaults.highlight2Title || "4.95 ★"
                  }
                  onChange={(e) => handleFieldChange("highlight2Title", e.target.value)}
                  placeholder="4.95 ★"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-900 focus:outline-none focus:border-emerald-600"
                />
                <input
                  type="text"
                  value={
                    custom.highlight2Desc !== undefined
                      ? custom.highlight2Desc
                      : defaults.highlight2Desc || "CLIENT RATING"
                  }
                  onChange={(e) => handleFieldChange("highlight2Desc", e.target.value)}
                  placeholder="CLIENT RATING"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200/80 space-y-2">
                <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">
                  Counter #3
                </span>
                <input
                  type="text"
                  value={
                    custom.highlight3Title !== undefined
                      ? custom.highlight3Title
                      : defaults.highlight3Title || "15+ Yrs"
                  }
                  onChange={(e) => handleFieldChange("highlight3Title", e.target.value)}
                  placeholder="15+ Yrs"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-900 focus:outline-none focus:border-emerald-600"
                />
                <input
                  type="text"
                  value={
                    custom.highlight3Desc !== undefined
                      ? custom.highlight3Desc
                      : defaults.highlight3Desc || "EXPERIENCE"
                  }
                  onChange={(e) => handleFieldChange("highlight3Desc", e.target.value)}
                  placeholder="EXPERIENCE"
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* ================= TEMPLATE 4 SECTION 3: SERVICES & CONTACT PAGES ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
                3
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Services Directory &amp; Contact Page
                </h3>
                <p className="text-[11px] text-gray-400">
                  Titles and intro copy for the Services filter catalog and Contact dispatch page
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Services Eyebrow Label
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioBadge !== undefined
                      ? custom.portfolioBadge
                      : defaults.portfolioBadge || "HOME SERVICES"
                  }
                  onChange={(e) => handleFieldChange("portfolioBadge", e.target.value)}
                  placeholder="HOME SERVICES"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Services Page Title
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioTitle !== undefined
                      ? custom.portfolioTitle
                      : defaults.portfolioTitle || "All Repair & Maintenance Services"
                  }
                  onChange={(e) => handleFieldChange("portfolioTitle", e.target.value)}
                  placeholder="All Repair & Maintenance Services"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Services Page Subtitle
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioSubtitle !== undefined
                      ? custom.portfolioSubtitle
                      : defaults.portfolioSubtitle || ""
                  }
                  onChange={(e) => handleFieldChange("portfolioSubtitle", e.target.value)}
                  placeholder="Certified technicians ready for on-demand doorstep service."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Contact Page Heading
                </label>
                <input
                  type="text"
                  value={
                    custom.contactHeadline !== undefined
                      ? custom.contactHeadline
                      : defaults.contactHeadline || "Emergency & Scheduled Service"
                  }
                  onChange={(e) => handleFieldChange("contactHeadline", e.target.value)}
                  placeholder="Emergency & Scheduled Service"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Contact Page Subtitle
                </label>
                <input
                  type="text"
                  value={
                    custom.contactSubtitle !== undefined
                      ? custom.contactSubtitle
                      : defaults.contactSubtitle || ""
                  }
                  onChange={(e) => handleFieldChange("contactSubtitle", e.target.value)}
                  placeholder="We provide round-the-clock technician dispatch at transparent rates."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          </div>
        </div>
      ) : isTemplate5 ? (
        <div className="space-y-6">
          {/* ================= TEMPLATE 5 SECTION 1: HEADER, HERO & MENU HIGHLIGHTS ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                1
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Header, Hero Banner &amp; Menu Highlights
                </h3>
                <p className="text-[11px] text-gray-400">
                  Service mode badge, hero title, CTA button, and Home Menu Highlights headings
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={
                    custom.heroHeadline !== undefined
                      ? custom.heroHeadline
                      : defaults.heroHeadline || formData.businessName || "Sand & Saga Cafe"
                  }
                  onChange={(e) => handleFieldChange("heroHeadline", e.target.value)}
                  placeholder="e.g. Sand & Saga Cafe"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Hero Cuisine / Bistro Pill
                </label>
                <input
                  type="text"
                  value={
                    custom.heroBadge !== undefined
                      ? custom.heroBadge
                      : defaults.heroBadge || "ARTISAN COFFEE & BISTRO"
                  }
                  onChange={(e) => handleFieldChange("heroBadge", e.target.value)}
                  placeholder="e.g. ARTISAN COFFEE & BISTRO"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Primary CTA Button Label
                </label>
                <input
                  type="text"
                  value={
                    custom.heroBtnText !== undefined
                      ? custom.heroBtnText
                      : defaults.heroBtnText || "View Full Menu"
                  }
                  onChange={(e) => handleFieldChange("heroBtnText", e.target.value)}
                  placeholder="View Full Menu"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Header Dining Mode Pill
                </label>
                <input
                  type="text"
                  value={
                    custom.statusBadge !== undefined
                      ? custom.statusBadge
                      : defaults.statusBadge || "Dine In / Takeaway"
                  }
                  onChange={(e) => handleFieldChange("statusBadge", e.target.value)}
                  placeholder="e.g. Dine In / Takeaway"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Highlights Eyebrow Label
                </label>
                <input
                  type="text"
                  value={
                    custom.servicesEyebrow !== undefined
                      ? custom.servicesEyebrow
                      : defaults.servicesEyebrow || "SEASONAL SELECTIONS"
                  }
                  onChange={(e) => handleFieldChange("servicesEyebrow", e.target.value)}
                  placeholder="SEASONAL SELECTIONS"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Highlights Section Heading
                </label>
                <input
                  type="text"
                  value={
                    custom.servicesSectionTitle !== undefined
                      ? custom.servicesSectionTitle
                      : defaults.servicesSectionTitle || "Menu Highlights"
                  }
                  onChange={(e) =>
                    handleFieldChange("servicesSectionTitle", e.target.value)
                  }
                  placeholder="Menu Highlights"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* ================= TEMPLATE 5 SECTION 2: WELCOME & OUR STORY PAGE ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-xs">
                2
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Our Story Page &amp; Culinary Heritage
                </h3>
                <p className="text-[11px] text-gray-400">
                  Welcome banner headline, heritage narrative, CTA button, and diagonal split photo
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Welcome Banner Headline
                </label>
                <input
                  type="text"
                  value={
                    custom.welcomeHeadline !== undefined
                      ? custom.welcomeHeadline
                      : defaults.welcomeHeadline ||
                        `Welcome to ${formData.businessName || "Sand & Saga Cafe"}`
                  }
                  onChange={(e) => handleFieldChange("welcomeHeadline", e.target.value)}
                  placeholder="e.g. Welcome to Sand & Saga Cafe"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Culinary Story Headline
                </label>
                <input
                  type="text"
                  value={
                    custom.storyTitle !== undefined
                      ? custom.storyTitle
                      : defaults.storyTitle || "Our Culinary Heritage"
                  }
                  onChange={(e) => handleFieldChange("storyTitle", e.target.value)}
                  placeholder="Our Culinary Heritage"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>
            </div>

            {/* Cafe Story Image Upload */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-gray-700">
                  Culinary Heritage Feature Photo
                </label>
                {custom.storyImageUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveStoryImage}
                    className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
                  >
                    Remove Image
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="relative">
                  <div
                    onClick={() => storyImageInputRef.current?.click()}
                    className="w-36 h-24 sm:w-44 sm:h-28 rounded-2xl border border-amber-200 bg-amber-50/40 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-90 transition-all shadow-2xs group relative"
                  >
                    <img
                      src={
                        custom.storyImageUrl ||
                        defaults.defaultStoryImageUrl ||
                        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
                      }
                      alt="Our Story Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold">
                      {custom.storyImageUrl ? "Change Photo" : "Replace Story Photo"}
                    </div>
                  </div>

                  {custom.storyImageUrl && (
                    <button
                      type="button"
                      onClick={handleRemoveStoryImage}
                      title="Remove custom story photo"
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
                    >
                      <X size={13} className="stroke-[2.5]" />
                    </button>
                  )}
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-gray-700 font-semibold">
                    {custom.storyImageUrl
                      ? "Custom heritage photo uploaded"
                      : "Default cafe brewing photo active"}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    Displayed in the angled right panel of the Our Story page.
                  </p>
                  <p className="text-[10px] text-gray-400">
                    Step 2 Business Images appear automatically in the top 4-photo collage strip above the Welcome banner.
                  </p>
                  <div className="pt-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => storyImageInputRef.current?.click()}
                      className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline cursor-pointer"
                    >
                      {custom.storyImageUrl ? "Change Photo" : "Upload Story Photo"}
                    </button>
                    {custom.storyImageUrl && (
                      <>
                        <span className="text-gray-300 text-xs">·</span>
                        <button
                          type="button"
                          onClick={handleRemoveStoryImage}
                          className="text-xs font-medium text-gray-500 hover:text-rose-600 cursor-pointer"
                        >
                          Reset to default
                        </button>
                      </>
                    )}
                  </div>
                  <input
                    ref={storyImageInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleStoryImageUpload}
                    className="hidden"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Culinary Heritage Story
              </label>
              <textarea
                rows={3}
                value={
                  custom.aboutStory !== undefined
                    ? custom.aboutStory
                    : defaults.aboutStory || formData.businessDescription || ""
                }
                onChange={(e) => handleFieldChange("aboutStory", e.target.value)}
                placeholder="Tell guests about your sourcing, roasting philosophy, and kitchen craft"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Story CTA Button Label
              </label>
              <input
                type="text"
                value={
                  custom.aboutBtnText !== undefined
                    ? custom.aboutBtnText
                    : defaults.aboutBtnText || "Explore Our Menu"
                }
                onChange={(e) => handleFieldChange("aboutBtnText", e.target.value)}
                placeholder="Explore Our Menu"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          {/* ================= TEMPLATE 5 SECTION 3: MENU & CONTACT PAGES ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
                3
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Full Menu &amp; Contact Page Headings
                </h3>
                <p className="text-[11px] text-gray-400">
                  Titles and subtitles shown on the searchable Menu and Contact pages
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Menu Page Eyebrow
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioBadge !== undefined
                      ? custom.portfolioBadge
                      : defaults.portfolioBadge || "FRESH SIPS & EATS"
                  }
                  onChange={(e) => handleFieldChange("portfolioBadge", e.target.value)}
                  placeholder="FRESH SIPS & EATS"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Menu Page Title
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioTitle !== undefined
                      ? custom.portfolioTitle
                      : defaults.portfolioTitle || "Artisanal Menu"
                  }
                  onChange={(e) => handleFieldChange("portfolioTitle", e.target.value)}
                  placeholder="Artisanal Menu"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Menu Page Subtitle
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioSubtitle !== undefined
                      ? custom.portfolioSubtitle
                      : defaults.portfolioSubtitle || ""
                  }
                  onChange={(e) => handleFieldChange("portfolioSubtitle", e.target.value)}
                  placeholder="Small-batch brews, warm bakes, and seasonal kitchen plates."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Contact Page Heading
                </label>
                <input
                  type="text"
                  value={
                    custom.contactHeadline !== undefined
                      ? custom.contactHeadline
                      : defaults.contactHeadline || "Locations & Service Hours"
                  }
                  onChange={(e) => handleFieldChange("contactHeadline", e.target.value)}
                  placeholder="Locations & Service Hours"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Contact Page Subtitle
                </label>
                <input
                  type="text"
                  value={
                    custom.contactSubtitle !== undefined
                      ? custom.contactSubtitle
                      : defaults.contactSubtitle || ""
                  }
                  onChange={(e) => handleFieldChange("contactSubtitle", e.target.value)}
                  placeholder="We're always brewing fresh cups for our community."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          </div>
        </div>
      ) : isTemplate6 ? (
        <div className="space-y-6">
          {/* Admin Panel Highlight Callout */}
          <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-[#1f284c] to-[#27335f] text-white p-4 sm:p-5 flex items-start gap-3.5 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-[#d4a329] text-[#1f284c] flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
              <SlidersHorizontal size={18} />
            </div>
            <div className="space-y-1 text-xs">
              <p className="font-bold text-sm text-white">
                Built for Any Business · Includes Dedicated Store Admin Panel
              </p>
              <p className="text-gray-200 leading-relaxed">
                Rename every navbar option, product label, story, gallery, FAQ, and contact heading for your exact business type — and switch between <strong className="text-[#fde08d]">Website Preview</strong> and <strong className="text-[#fde08d]">Admin Panel</strong> anytime to edit everything live.
              </p>
            </div>
          </div>

          {/* ================= TEMPLATE 6 SECTION 0: NAVBAR MENU OPTION NAMES ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2.5 pb-2 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#1f284c] text-white flex items-center justify-center font-bold text-xs">
                  ★
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-900">
                    Navigation Bar Option Names
                  </h3>
                  <p className="text-[11px] text-gray-400">
                    Rename all 6 header navbar links for your business (e.g. Shop, Services, Menu, Treatments, Lookbook, Visit Us)
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Tab 1 (Home)
                </label>
                <input
                  type="text"
                  value={custom.navHomeLabel ?? defaults.navHomeLabel ?? "Home"}
                  onChange={(e) => handleFieldChange("navHomeLabel", e.target.value)}
                  placeholder="Home"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Tab 2 (Catalogue)
                </label>
                <input
                  type="text"
                  value={custom.navProductsLabel ?? defaults.navProductsLabel ?? "Catalogue"}
                  onChange={(e) => handleFieldChange("navProductsLabel", e.target.value)}
                  placeholder="e.g. Shop, Services, Menu"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Tab 3 (About / Story)
                </label>
                <input
                  type="text"
                  value={custom.navAboutLabel ?? defaults.navAboutLabel ?? "Our Story"}
                  onChange={(e) => handleFieldChange("navAboutLabel", e.target.value)}
                  placeholder="e.g. About Us, Our Story"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Tab 4 (Gallery)
                </label>
                <input
                  type="text"
                  value={custom.navGalleryLabel ?? defaults.navGalleryLabel ?? "Gallery"}
                  onChange={(e) => handleFieldChange("navGalleryLabel", e.target.value)}
                  placeholder="e.g. Gallery, Portfolio"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Tab 5 (FAQs)
                </label>
                <input
                  type="text"
                  value={custom.navFaqsLabel ?? defaults.navFaqsLabel ?? "FAQs"}
                  onChange={(e) => handleFieldChange("navFaqsLabel", e.target.value)}
                  placeholder="e.g. FAQs, Help"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Tab 6 (Contact)
                </label>
                <input
                  type="text"
                  value={custom.navContactLabel ?? defaults.navContactLabel ?? "Contact"}
                  onChange={(e) => handleFieldChange("navContactLabel", e.target.value)}
                  placeholder="e.g. Contact, Visit Us"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* ================= TEMPLATE 6 SECTION 1: HEADER, HERO & FEATURED OFFERINGS ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                1
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Header, Hero Banner &amp; Featured Offerings
                </h3>
                <p className="text-[11px] text-gray-400">
                  Header action pill, hero headline, CTA button labels, and Home section heading
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={
                    custom.heroHeadline !== undefined
                      ? custom.heroHeadline
                      : defaults.heroHeadline || formData.businessName || "Your Business Name"
                  }
                  onChange={(e) => handleFieldChange("heroHeadline", e.target.value)}
                  placeholder="e.g. Luxe Silk Boutique / Sand & Saga"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Hero Eyebrow Pill
                </label>
                <input
                  type="text"
                  value={
                    custom.heroBadge !== undefined
                      ? custom.heroBadge
                      : defaults.heroBadge || "CRAFTED WITH EXCELLENCE"
                  }
                  onChange={(e) => handleFieldChange("heroBadge", e.target.value)}
                  placeholder="e.g. CRAFTED WITH EXCELLENCE"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Primary Hero CTA Label
                </label>
                <input
                  type="text"
                  value={
                    custom.heroBtnText !== undefined
                      ? custom.heroBtnText
                      : defaults.heroBtnText || "Explore Our Catalogue"
                  }
                  onChange={(e) => handleFieldChange("heroBtnText", e.target.value)}
                  placeholder="e.g. Explore Our Catalogue"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Header Status / Action Pill
                </label>
                <input
                  type="text"
                  value={
                    custom.statusBadge !== undefined
                      ? custom.statusBadge
                      : defaults.statusBadge || "Enquire Now"
                  }
                  onChange={(e) => handleFieldChange("statusBadge", e.target.value)}
                  placeholder="e.g. Shop Now / Book Visit / Enquire Now"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Home Featured Section Heading
                </label>
                <input
                  type="text"
                  value={
                    custom.servicesSectionTitle !== undefined
                      ? custom.servicesSectionTitle
                      : defaults.servicesSectionTitle || "Signature Offerings"
                  }
                  onChange={(e) => handleFieldChange("servicesSectionTitle", e.target.value)}
                  placeholder="e.g. Signature Offerings / Top Services"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Item Card Action Button Text
                </label>
                <input
                  type="text"
                  value={
                    custom.itemCtaText !== undefined
                      ? custom.itemCtaText
                      : defaults.itemCtaText || "Order / Enquire"
                  }
                  onChange={(e) => handleFieldChange("itemCtaText", e.target.value)}
                  placeholder="e.g. Order / Enquire, Book Now, Add to Bag"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Hero Subtitle (overrides Step 1 summary on banner)
                </label>
                <input
                  type="text"
                  value={
                    custom.heroSubtitle !== undefined
                      ? custom.heroSubtitle
                      : defaults.heroSubtitle || ""
                  }
                  onChange={(e) => handleFieldChange("heroSubtitle", e.target.value)}
                  placeholder="Curated products & services crafted for modern customers..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* ================= TEMPLATE 6 SECTION 2: WELCOME BANNER & STORY PAGE ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-xs">
                2
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Our Story &amp; About Page
                </h3>
                <p className="text-[11px] text-gray-400">
                  Welcome banner headline, brand story narrative, CTA label, and feature photo
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Welcome Banner Headline
                </label>
                <input
                  type="text"
                  value={
                    custom.welcomeHeadline !== undefined
                      ? custom.welcomeHeadline
                      : defaults.welcomeHeadline ||
                        `Welcome to ${formData.businessName || "Our Store"}`
                  }
                  onChange={(e) => handleFieldChange("welcomeHeadline", e.target.value)}
                  placeholder="e.g. Welcome to Our Store"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Story Section Headline
                </label>
                <input
                  type="text"
                  value={
                    custom.storyTitle !== undefined
                      ? custom.storyTitle
                      : defaults.storyTitle || "Our Story & Craftsmanship"
                  }
                  onChange={(e) => handleFieldChange("storyTitle", e.target.value)}
                  placeholder="Our Story & Craftsmanship"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>
            </div>

            {/* Story Feature Image Upload */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-gray-700">
                  About / Story Feature Photo
                </label>
                {custom.storyImageUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveStoryImage}
                    className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
                  >
                    Remove Image
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="relative">
                  <div
                    onClick={() => storyImageInputRef.current?.click()}
                    className="w-36 h-24 sm:w-44 sm:h-28 rounded-2xl border border-amber-200 bg-amber-50/40 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-90 transition-all shadow-2xs group relative"
                  >
                    <img
                      src={
                        custom.storyImageUrl ||
                        defaults.defaultStoryImageUrl ||
                        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80"
                      }
                      alt="Story Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold">
                      {custom.storyImageUrl ? "Change Photo" : "Replace Story Photo"}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-gray-700 font-semibold">
                    {custom.storyImageUrl
                      ? "Custom story photo uploaded"
                      : "Default showcase photo active"}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    Shown inside the About / Story split card and editable anytime in your Store Admin Panel.
                  </p>
                  <button
                    type="button"
                    onClick={() => storyImageInputRef.current?.click()}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline cursor-pointer"
                  >
                    {custom.storyImageUrl ? "Change Photo" : "Upload Story Photo"}
                  </button>
                  <input
                    ref={storyImageInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleStoryImageUpload}
                    className="hidden"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Story / About Narrative
                </label>
                <textarea
                  rows={3}
                  value={
                    custom.aboutStory !== undefined
                      ? custom.aboutStory
                      : defaults.aboutStory || ""
                  }
                  onChange={(e) => handleFieldChange("aboutStory", e.target.value)}
                  placeholder="Share your brand story, quality standards, sourcing, and customer commitment..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Story Button Label
                </label>
                <input
                  type="text"
                  value={
                    custom.aboutBtnText !== undefined
                      ? custom.aboutBtnText
                      : defaults.aboutBtnText || "Browse Full Catalogue"
                  }
                  onChange={(e) => handleFieldChange("aboutBtnText", e.target.value)}
                  placeholder="Browse Full Catalogue"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            {/* Our Story Top 4-Photo Collage Strip */}
            <div className="pt-3 border-t border-gray-100 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <label className="block text-xs font-bold text-gray-700">
                    Our Story Top Photo Strip ({storyStripItems.length}/4)
                  </label>
                  <p className="text-[11px] text-gray-400">
                    Displayed across the top banner of your Story / About page. Click any photo to replace it.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetStoryStrip}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-500 hover:text-gray-800 cursor-pointer"
                  >
                    <RotateCcw size={12} /> Reset
                  </button>
                  {storyStripItems.length < 4 && (
                    <button
                      type="button"
                      onClick={() => storyStripInputRef.current?.click()}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl cursor-pointer"
                    >
                      <Plus size={13} /> Add Photo
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {storyStripItems.map((img, idx) => (
                  <div
                    key={img.id || idx}
                    onClick={() => {
                      setReplacingStoryId(img.id);
                      storyStripReplaceRef.current?.click();
                    }}
                    className="relative aspect-[4/3] rounded-xl overflow-hidden border border-gray-200 bg-gray-100 group cursor-pointer"
                  >
                    <img
                      src={img.url || img.src}
                      alt={img.label || `Story Strip ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-gray-900 text-[10px] font-bold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                        <RefreshCw size={10} /> Replace
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveStoryStripItem(img.id);
                      }}
                      className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-white/95 text-gray-500 hover:text-rose-600 flex items-center justify-center shadow-xs cursor-pointer"
                      title="Remove photo"
                    >
                      <X size={11} />
                    </button>
                  </div>
                ))}
              </div>
              <input
                ref={storyStripInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleAddStoryStripFiles}
                className="hidden"
              />
              <input
                ref={storyStripReplaceRef}
                type="file"
                accept="image/*"
                onChange={handleReplaceStoryStripFile}
                className="hidden"
              />
            </div>
          </div>

          {/* ================= TEMPLATE 6 SECTION 3: CATALOG, GALLERY & CONTACT PAGE HEADINGS ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100">
              <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
                3
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  Catalogue, Gallery &amp; Contact Pages
                </h3>
                <p className="text-[11px] text-gray-400">
                  Titles and subtitles shown on the Catalogue, Photo Gallery, and Contact pages
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Catalogue Page Eyebrow
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioBadge !== undefined
                      ? custom.portfolioBadge
                      : defaults.portfolioBadge || "OUR CATALOGUE"
                  }
                  onChange={(e) => handleFieldChange("portfolioBadge", e.target.value)}
                  placeholder="OUR CATALOGUE"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Catalogue Page Title
                </label>
                <input
                  type="text"
                  value={
                    custom.portfolioTitle !== undefined
                      ? custom.portfolioTitle
                      : defaults.portfolioTitle || "Products & Offerings"
                  }
                  onChange={(e) => handleFieldChange("portfolioTitle", e.target.value)}
                  placeholder="Products & Offerings"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Gallery Page Title
                </label>
                <input
                  type="text"
                  value={
                    custom.galleryTitle !== undefined
                      ? custom.galleryTitle
                      : defaults.galleryTitle || "Our Gallery"
                  }
                  onChange={(e) => handleFieldChange("galleryTitle", e.target.value)}
                  placeholder="Our Gallery"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Gallery Page Subtitle
                </label>
                <input
                  type="text"
                  value={
                    custom.gallerySubtitle !== undefined
                      ? custom.gallerySubtitle
                      : defaults.gallerySubtitle || ""
                  }
                  onChange={(e) => handleFieldChange("gallerySubtitle", e.target.value)}
                  placeholder="Step 2 Business Images populate the Gallery & Story collage automatically"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Contact Page Title
                </label>
                <input
                  type="text"
                  value={
                    custom.contactHeadline !== undefined
                      ? custom.contactHeadline
                      : defaults.contactHeadline || "Visit or Contact Us"
                  }
                  onChange={(e) => handleFieldChange("contactHeadline", e.target.value)}
                  placeholder="Visit or Contact Us"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Contact Page Subtitle
                </label>
                <input
                  type="text"
                  value={
                    custom.contactSubtitle !== undefined
                      ? custom.contactSubtitle
                      : defaults.contactSubtitle || ""
                  }
                  onChange={(e) => handleFieldChange("contactSubtitle", e.target.value)}
                  placeholder="Reach out anytime for orders, bookings, or store directions."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            {/* Dedicated Gallery Section Photos Manager */}
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Images size={15} className="text-emerald-700" />
                  <div>
                    <label className="block text-xs font-bold text-gray-800">
                      Gallery Page Photos ({galleryItems.length}/9)
                    </label>
                    <p className="text-[11px] text-gray-400">
                      Upload your own showcase images and edit captions for the Gallery page. Click any photo to replace it.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetGallery}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-500 hover:text-gray-800 cursor-pointer"
                  >
                    <RotateCcw size={12} /> Reset
                  </button>
                  {galleryItems.length < 9 && (
                    <button
                      type="button"
                      onClick={() => galleryAddInputRef.current?.click()}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl cursor-pointer"
                    >
                      <Plus size={14} /> Upload Gallery Photos
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {galleryItems.map((img, idx) => (
                  <div
                    key={img.id || idx}
                    className="rounded-xl border border-gray-200 overflow-hidden bg-white flex flex-col"
                  >
                    <div
                      onClick={() => {
                        setReplacingGalleryId(img.id);
                        galleryReplaceInputRef.current?.click();
                      }}
                      className="relative aspect-[4/3] bg-gray-100 group cursor-pointer"
                    >
                      <img
                        src={img.url || img.src}
                        alt={img.label || `Gallery ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-gray-900 text-[10px] font-bold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                          <RefreshCw size={10} /> Replace
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveGalleryItem(img.id);
                        }}
                        className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white/95 text-gray-500 hover:text-rose-600 flex items-center justify-center shadow-xs cursor-pointer"
                        title="Remove photo"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                    <div className="p-2 bg-gray-50/70">
                      <input
                        type="text"
                        value={img.label || ""}
                        onChange={(e) => handleUpdateGalleryCaption(img.id, e.target.value)}
                        placeholder={`Photo caption ${idx + 1}`}
                        className="w-full px-2 py-1 text-[11px] font-medium text-gray-800 bg-white border border-gray-200 focus:border-emerald-600 rounded-lg focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <input
                ref={galleryAddInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleAddGalleryFiles}
                className="hidden"
              />
              <input
                ref={galleryReplaceInputRef}
                type="file"
                accept="image/*"
                onChange={handleReplaceGalleryFile}
                className="hidden"
              />
            </div>
          </div>

          {/* ================= TEMPLATE 6 SECTION 4: FAQs MANAGER ================= */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3 pb-2 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-800 flex items-center justify-center font-bold text-xs">
                  <HelpCircle size={15} />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-900">
                    FAQs Page Content ({faqItems.length})
                  </h3>
                  <p className="text-[11px] text-gray-400">
                    Questions answered on your FAQs page (also editable later in Admin Panel)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleAddFaq}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
              >
                <Plus size={14} /> Add FAQ
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  FAQ Page Title
                </label>
                <input
                  type="text"
                  value={
                    custom.faqTitle !== undefined
                      ? custom.faqTitle
                      : defaults.faqTitle || "Frequently Asked Questions"
                  }
                  onChange={(e) => handleFieldChange("faqTitle", e.target.value)}
                  placeholder="Frequently Asked Questions"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  FAQ Page Subtitle
                </label>
                <input
                  type="text"
                  value={
                    custom.faqSubtitle !== undefined
                      ? custom.faqSubtitle
                      : defaults.faqSubtitle || ""
                  }
                  onChange={(e) => handleFieldChange("faqSubtitle", e.target.value)}
                  placeholder="Everything about custom celebration cakes, pre-orders, and allergens."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div className="space-y-3 pt-1">
              {faqItems.map((faq, idx) => (
                <div
                  key={faq.id || idx}
                  className="rounded-xl border border-gray-200/90 bg-gray-50/50 p-3.5 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      FAQ #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveFaq(idx)}
                      className="text-gray-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 cursor-pointer transition-colors"
                      title="Remove FAQ"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={faq.question || ""}
                    onChange={(e) => handleFaqChange(idx, "question", e.target.value)}
                    placeholder="Question..."
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs sm:text-sm font-semibold text-gray-900 bg-white focus:outline-none focus:border-emerald-600"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer || ""}
                    onChange={(e) => handleFaqChange(idx, "answer", e.target.value)}
                    placeholder="Answer..."
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs text-gray-700 bg-white focus:outline-none focus:border-emerald-600 leading-relaxed"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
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

          {/* Story Image Upload Field */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-gray-700">
                Story Image
              </label>
              {custom.storyImageUrl && (
                <button
                  type="button"
                  onClick={handleRemoveStoryImage}
                  className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
                >
                  Remove Image
                </button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Image Preview Box */}
              <div className="relative">
                <div
                  onClick={() => storyImageInputRef.current?.click()}
                  className="w-32 h-24 sm:w-40 sm:h-28 rounded-2xl border border-teal-200 bg-teal-50/50 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-90 transition-all shadow-2xs group relative"
                >
                  <img
                    src={
                      custom.storyImageUrl ||
                      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=80"
                    }
                    alt="Story Preview"
                    className="w-full h-full object-cover"
                  />

                  {/* Hover overlay hint */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold">
                    {custom.storyImageUrl ? "Change Photo" : "Replace Story Photo"}
                  </div>
                </div>

                {/* Remove button badge */}
                {custom.storyImageUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveStoryImage}
                    title="Remove custom story image"
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
                  >
                    <X size={13} className="stroke-[2.5]" />
                  </button>
                )}
              </div>

              {/* Helper text & file trigger buttons */}
              <div className="space-y-1">
                <p className="text-xs text-gray-700 font-semibold">
                  {custom.storyImageUrl
                    ? "Custom story image uploaded"
                    : "Default template story image active"}
                </p>
                <p className="text-[11px] text-gray-500">
                  Recommended portrait or landscape photo (at least 800 × 600 px).
                </p>
                <p className="text-[10px] text-gray-400">
                  Displayed alongside your story narrative in the Our Story section.
                </p>
                <div className="pt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => storyImageInputRef.current?.click()}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline cursor-pointer"
                  >
                    {custom.storyImageUrl ? "Change Story Image" : "Upload Story Image"}
                  </button>
                  {custom.storyImageUrl && (
                    <>
                      <span className="text-gray-300 text-xs">·</span>
                      <button
                        type="button"
                        onClick={handleRemoveStoryImage}
                        className="text-xs font-medium text-gray-500 hover:text-rose-600 cursor-pointer"
                      >
                        Reset to default
                      </button>
                    </>
                  )}
                </div>
                <input
                  ref={storyImageInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleStoryImageUpload}
                  className="hidden"
                />
              </div>
            </div>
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

          {/* Customer Avatar / Photo Upload Field */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-gray-700">
                Customer Photo (Avatar)
              </label>
              {custom.testimonialImageUrl && (
                <button
                  type="button"
                  onClick={handleRemoveTestimonialImage}
                  className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
                >
                  Remove Photo
                </button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Circular Avatar Preview Box */}
              <div className="relative">
                <div
                  onClick={() => testimonialImageInputRef.current?.click()}
                  className="w-24 h-24 rounded-full border-2 border-sky-200 bg-sky-50/60 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-90 transition-all shadow-2xs group relative"
                >
                  {custom.testimonialImageUrl ? (
                    <img
                      src={custom.testimonialImageUrl}
                      alt="Customer Avatar Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-2 text-center">
                      <UploadCloud
                        size={20}
                        className="text-sky-600 mb-1 group-hover:scale-110 transition-transform"
                      />
                      <span className="text-[10px] font-bold text-sky-800">
                        Upload
                      </span>
                      <span className="text-[8px] text-sky-600/80">
                        Avatar
                      </span>
                    </div>
                  )}

                  {/* Hover overlay hint */}
                  {custom.testimonialImageUrl && (
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[9px] font-bold text-center px-1">
                      Change Photo
                    </div>
                  )}
                </div>

                {/* Remove button badge */}
                {custom.testimonialImageUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveTestimonialImage}
                    title="Remove custom customer photo"
                    className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
                  >
                    <X size={13} className="stroke-[2.5]" />
                  </button>
                )}
              </div>

              {/* Helper text & file trigger buttons */}
              <div className="space-y-1">
                <p className="text-xs text-gray-700 font-semibold">
                  {custom.testimonialImageUrl
                    ? "Custom customer photo uploaded"
                    : "Default customer avatar active"}
                </p>
                <p className="text-[11px] text-gray-500">
                  Square photo, recommended at least 200 × 200 px.
                </p>
                <p className="text-[10px] text-gray-400">
                  Displayed inside the circular avatar above the customer quote.
                </p>
                <div className="pt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => testimonialImageInputRef.current?.click()}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline cursor-pointer"
                  >
                    {custom.testimonialImageUrl
                      ? "Change Customer Photo"
                      : "Upload Customer Photo"}
                  </button>
                  {custom.testimonialImageUrl && (
                    <>
                      <span className="text-gray-300 text-xs">·</span>
                      <button
                        type="button"
                        onClick={handleRemoveTestimonialImage}
                        className="text-xs font-medium text-gray-500 hover:text-rose-600 cursor-pointer"
                      >
                        Reset to default
                      </button>
                    </>
                  )}
                </div>
                <input
                  ref={testimonialImageInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleTestimonialImageUpload}
                  className="hidden"
                />
              </div>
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
      )}
    </div>
  );
}
