"use client";

import React, { useRef, useState } from "react";
import { X, Plus, UploadCloud, RefreshCw } from "lucide-react";
import { getTemplateBrandingDefaults } from "../../../templates/utils/templateBrandingDefaults";

/**
 * Step 2: Branding & Images
 * Displays the active template's real banner, header emblem, and gallery/product images
 * so the merchant clearly sees what each uploaded replacement updates on the template.
 */
export default function Step2BrandingImages({
  formData,
  onChange,
  selectedTemplate = null,
  errors = {},
}) {
  const logoInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const businessImagesInputRef = useRef(null);
  const replaceBusinessImageInputRef = useRef(null);
  const [replacingImageId, setReplacingImageId] = useState(null);

  const templateId = selectedTemplate?.id || "template1";
  const templateBranding = getTemplateBrandingDefaults(templateId);

  const readFilePreview = (file, applyUrl) => {
    const objectUrl = URL.createObjectURL(file);
    applyUrl(objectUrl);

    if (file.size <= 1.5 * 1024 * 1024 && typeof FileReader !== "undefined") {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const dataUrl = evt.target?.result;
        if (dataUrl && typeof dataUrl === "string") {
          applyUrl(dataUrl);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Logo file upload handler
  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      readFilePreview(file, (url) => {
        onChange({ logoUrl: url, logoCleared: false });
      });
    }
    e.target.value = "";
  };

  const handleRemoveLogo = (e) => {
    e.stopPropagation();
    onChange({ logoUrl: null, logoFile: null, logoCleared: true });
  };

  // Banner file upload handler
  const handleBannerUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      readFilePreview(file, (url) => {
        onChange({ bannerUrl: url, bannerCleared: false });
      });
    }
    e.target.value = "";
  };

  const handleRemoveBanner = (e) => {
    e.stopPropagation();
    onChange({ bannerUrl: null, bannerFile: null, bannerCleared: true });
  };

  // Business images upload handler (add new slots up to 6)
  const handleBusinessImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const currentImages = formData.businessImages || [];
    const availableSlots = 6 - currentImages.length;
    const filesToAdd = files.slice(0, availableSlots);

    const newItems = filesToAdd.map((file, idx) => ({
      id: `img-${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      label: `Custom Photo ${currentImages.length + idx + 1}`,
      isDefault: false,
      isCustom: true,
    }));

    let latestList = [...currentImages, ...newItems];
    onChange({ businessImages: latestList });

    // Persist small uploads as data URLs so they survive reloads per template
    filesToAdd.forEach((file, idx) => {
      const targetId = newItems[idx].id;
      if (file.size <= 1.5 * 1024 * 1024 && typeof FileReader !== "undefined") {
        const reader = new FileReader();
        reader.onload = (evt) => {
          const dataUrl = evt.target?.result;
          if (dataUrl && typeof dataUrl === "string") {
            latestList = latestList.map((img) =>
              img.id === targetId ? { ...img, url: dataUrl } : img
            );
            onChange({ businessImages: latestList });
          }
        };
        reader.readAsDataURL(file);
      }
    });

    e.target.value = "";
  };

  // Replace a specific business image slot in-place
  const handleReplaceBusinessImage = (e) => {
    const file = e.target.files?.[0];
    if (!file || !replacingImageId) return;

    const targetId = replacingImageId;
    setReplacingImageId(null);

    readFilePreview(file, (url) => {
      const currentImages = formData.businessImages || [];
      onChange({
        businessImages: currentImages.map((img) =>
          img.id === targetId
            ? { ...img, url, isDefault: false, isCustom: true }
            : img
        ),
      });
    });

    e.target.value = "";
  };

  const triggerReplaceBusinessImage = (id) => {
    setReplacingImageId(id);
    replaceBusinessImageInputRef.current?.click();
  };

  const handleRemoveBusinessImage = (e, idToRemove) => {
    e.stopPropagation();
    const currentImages = formData.businessImages || [];
    onChange({
      businessImages: currentImages.filter((img) => img.id !== idToRemove),
    });
  };

  const businessImages = formData.businessImages || [];
  const imageCount = businessImages.length;
  const effectiveBannerUrl = formData.bannerCleared
    ? null
    : formData.bannerUrl || templateBranding.bannerUrl;
  const isCustomBanner = Boolean(formData.bannerUrl);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Branding & Images
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Your logo, banner and photos below match your chosen template. Click any image to replace it.
          </p>
        </div>
        <span className="text-xs font-semibold text-rose-500 flex-shrink-0">
          * Required
        </span>
      </div>

      <div className="space-y-6">
        {/* 1. Business Logo */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-2">
            Business Logo <span className="text-rose-500">*</span>
          </label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Square Logo Box */}
            <div className="relative">
              <div
                onClick={() => logoInputRef.current?.click()}
                className="w-24 h-24 rounded-2xl border border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-90 transition-all shadow-2xs group relative"
              >
                {formData.logoUrl ? (
                  <img
                    src={formData.logoUrl}
                    alt="Business Logo"
                    className="w-full h-full object-cover"
                  />
                ) : !formData.logoCleared ? (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center gap-1.5"
                    style={{ backgroundColor: templateBranding.logoStyle.ring }}
                  >
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center font-black text-base shadow-xs"
                      style={{
                        backgroundColor: templateBranding.logoStyle.bg,
                        color: templateBranding.logoStyle.text,
                      }}
                    >
                      {formData.businessName
                        ? formData.businessName
                            .split(" ")
                            .filter(Boolean)
                            .slice(0, 2)
                            .map((w) => w[0].toUpperCase())
                            .join("")
                        : templateBranding.logoStyle.initials}
                    </div>
                    <span className="text-[9px] font-bold text-gray-700 uppercase tracking-wider">
                      {templateBranding.logoStyle.label}
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-2 text-center">
                    <UploadCloud size={20} className="text-emerald-600 mb-1" />
                    <span className="text-[10px] font-bold text-gray-700">
                      Upload
                    </span>
                  </div>
                )}
              </div>

              {/* Delete Logo Button */}
              {(!formData.logoCleared || formData.logoUrl) && (
                <button
                  type="button"
                  onClick={handleRemoveLogo}
                  title="Remove Logo"
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-gray-700 hover:bg-gray-50 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
                >
                  <X size={13} className="stroke-[2.5]" />
                </button>
              )}
            </div>

            {/* Helper Text and Trigger */}
            <div className="space-y-1">
              <p className="text-xs text-gray-600 font-normal">
                Square image, at least 400 × 400 px. Shown in the template navbar header.
              </p>
              <p className="text-xs text-gray-400">
                PNG, JPG or WEBP, up to 5 MB.
              </p>
              <button
                type="button"
                onClick={() => logoInputRef.current?.click()}
                className="text-xs font-bold text-[#15803d] hover:text-[#166534] hover:underline cursor-pointer pt-1"
              >
                {formData.logoUrl || !formData.logoCleared
                  ? "Change Logo"
                  : "Upload Logo"}
              </button>
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
            </div>
          </div>
          {errors.logo && (
            <p className="text-xs text-rose-500 font-medium mt-1.5">
              {errors.logo}
            </p>
          )}
        </div>

        {/* 2. Banner / Cover Image */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-2">
            Banner / Cover Image <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div
              onClick={() => bannerInputRef.current?.click()}
              className="w-full h-40 sm:h-48 rounded-2xl border border-gray-200 bg-gray-100 overflow-hidden relative cursor-pointer hover:opacity-95 transition-all flex items-center justify-center group"
            >
              {effectiveBannerUrl ? (
                <>
                  <img
                    src={effectiveBannerUrl}
                    alt={templateBranding.bannerLabel}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-gray-900 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                      <RefreshCw size={13} />
                      Replace Hero Banner
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-3 bg-black/70 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white shadow-2xs">
                    {isCustomBanner
                      ? "Custom Hero Banner · Click to change"
                      : `${templateBranding.bannerLabel} · Click to replace`}
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-4">
                  <UploadCloud size={28} className="text-emerald-600 mb-1" />
                  <span className="text-xs font-bold text-gray-700">
                    Click to upload banner
                  </span>
                  <span className="text-[11px] text-gray-400 mt-0.5">
                    Recommended 1440 × 600 px
                  </span>
                </div>
              )}
            </div>

            {/* Remove Banner Button */}
            {effectiveBannerUrl && (
              <button
                type="button"
                onClick={handleRemoveBanner}
                title="Remove Banner"
                className="absolute top-3 right-3 w-6 h-6 rounded-full bg-white/95 border border-gray-200 text-gray-400 hover:text-gray-700 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
              >
                <X size={13} className="stroke-[2.5]" />
              </button>
            )}

            <input
              ref={bannerInputRef}
              type="file"
              accept="image/*"
              onChange={handleBannerUpload}
              className="hidden"
            />
          </div>
          <p className="text-xs text-gray-400 mt-1.5 font-normal">
            Recommended size 1440 × 600 px. Displayed as the main hero image on your template.
          </p>
          {errors.banner && (
            <p className="text-xs text-rose-500 font-medium mt-1">
              {errors.banner}
            </p>
          )}
        </div>

        {/* 3. Business Images (add at least 3, up to 6) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
            <label className="block text-xs font-bold text-gray-700">
              Business Images <span className="text-rose-500">*</span>{" "}
              <span className="font-normal text-gray-400">
                (add at least 3, up to 6 — click any photo to replace)
              </span>
            </label>
          </div>
          {templateId === "template6" && (
            <p className="text-[11px] text-emerald-700 bg-emerald-50/70 border border-emerald-200/80 rounded-xl px-3 py-2 mb-3">
              Photos you upload here populate your storefront <strong>Gallery</strong> &amp; <strong>Our Story</strong> strip automatically. You can also add or manage dedicated Our Story &amp; Gallery photos in Step 5 or your Store Admin Panel.
            </p>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
            {businessImages.map((imgItem, idx) => {
              const fallbackImage = templateBranding.businessImages[idx];
              const displayUrl = imgItem.url || fallbackImage?.url;
              const slotLabel =
                imgItem.label || fallbackImage?.label || `Photo ${idx + 1}`;

              return (
                <div
                  key={imgItem.id}
                  onClick={() => triggerReplaceBusinessImage(imgItem.id)}
                  className="relative h-28 rounded-2xl overflow-hidden border border-gray-200/90 shadow-2xs group bg-gray-100 flex items-center justify-center cursor-pointer"
                >
                  {displayUrl ? (
                    <img
                      src={displayUrl}
                      alt={slotLabel}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-gray-400 text-xs">
                      <UploadCloud size={18} className="mb-1" />
                      <span>Upload</span>
                    </div>
                  )}

                  {/* Hover Replace Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-gray-900 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                      <RefreshCw size={10} />
                      Replace
                    </span>
                  </div>

                  {/* Template Slot Label */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent px-2 py-1.5 pointer-events-none">
                    <p className="text-[10px] font-semibold text-white truncate">
                      {slotLabel}
                    </p>
                  </div>

                  {/* Remove button */}
                  <button
                    type="button"
                    onClick={(e) => handleRemoveBusinessImage(e, imgItem.id)}
                    title="Remove image"
                    className="absolute top-1.5 right-1.5 z-10 w-5 h-5 rounded-full bg-white/95 border border-gray-200 text-gray-400 hover:text-gray-700 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
                  >
                    <X size={11} className="stroke-[2.5]" />
                  </button>
                </div>
              );
            })}

            {/* Add Image Slot (if < 6) */}
            {imageCount < 6 && (
              <button
                type="button"
                onClick={() => businessImagesInputRef.current?.click()}
                className="h-28 rounded-2xl border-2 border-dashed border-gray-200 hover:border-emerald-500 hover:bg-emerald-50/20 text-gray-400 hover:text-emerald-700 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer group"
              >
                <Plus size={18} className="group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-gray-600 group-hover:text-emerald-700">
                  Add image
                </span>
              </button>
            )}

            <input
              ref={businessImagesInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleBusinessImageUpload}
              className="hidden"
            />
            <input
              ref={replaceBusinessImageInputRef}
              type="file"
              accept="image/*"
              onChange={handleReplaceBusinessImage}
              className="hidden"
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between">
            <p className="text-xs font-semibold text-emerald-700">
              {imageCount} of 6 images added
            </p>
            {errors.businessImages && (
              <p className="text-xs text-rose-500 font-medium">
                {errors.businessImages}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
