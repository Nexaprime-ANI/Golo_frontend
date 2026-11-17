"use client";

import React, { useRef } from "react";
import { X, Plus, UploadCloud } from "lucide-react";

/**
 * Step 2: Branding & Images
 */
export default function Step2BrandingImages({
  formData,
  onChange,
  errors = {},
}) {
  const logoInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const businessImagesInputRef = useRef(null);
  const otherImagesInputRef = useRef(null);

  // Logo file upload handler
  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onChange({ logoUrl: url, logoFile: file });
    }
  };

  const handleRemoveLogo = (e) => {
    e.stopPropagation();
    onChange({ logoUrl: null, logoFile: null, logoCleared: true });
  };

  // Banner file upload handler
  const handleBannerUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onChange({ bannerUrl: url, bannerFile: file });
    }
  };

  const handleRemoveBanner = (e) => {
    e.stopPropagation();
    onChange({ bannerUrl: null, bannerFile: null, bannerCleared: true });
  };

  // Business images upload handler
  const handleBusinessImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const currentImages = formData.businessImages || [];
    const availableSlots = 6 - currentImages.length;
    const newItems = files.slice(0, availableSlots).map((file, idx) => ({
      id: `img-${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      file,
    }));

    onChange({ businessImages: [...currentImages, ...newItems] });
  };

  const handleRemoveBusinessImage = (idToRemove) => {
    const currentImages = formData.businessImages || [];
    onChange({
      businessImages: currentImages.filter((img) => img.id !== idToRemove),
    });
  };

  // Other images upload handler
  const handleOtherImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const currentOthers = formData.otherImages || [];
    const newItems = files.map((file, idx) => ({
      id: `other-${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      name: file.name,
    }));

    onChange({ otherImages: [...currentOthers, ...newItems] });
  };

  const businessImages = formData.businessImages || [];
  const imageCount = businessImages.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Branding & Images
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Your logo, banner and photos make your website look professional.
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
                className="w-24 h-24 rounded-2xl border border-amber-200 bg-[#fef9c3]/60 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-90 transition-all shadow-2xs group"
              >
                {formData.logoUrl ? (
                  <img
                    src={formData.logoUrl}
                    alt="Logo"
                    className="w-full h-full object-cover"
                  />
                ) : !formData.logoCleared ? (
                  <span className="text-2xl font-black text-amber-700 tracking-wider">
                    {formData.logoInitials || "MC"}
                  </span>
                ) : (
                  <div className="flex flex-col items-center justify-center p-2 text-center">
                    <UploadCloud size={20} className="text-amber-600 mb-1" />
                    <span className="text-[10px] font-bold text-amber-700">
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
                Square image, at least 400 × 400 px.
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
              className="w-full h-36 sm:h-44 rounded-2xl border border-sky-100 bg-[#e0f2fe]/40 overflow-hidden relative cursor-pointer hover:opacity-95 transition-all flex items-center justify-center group"
            >
              {formData.bannerUrl ? (
                <img
                  src={formData.bannerUrl}
                  alt="Banner"
                  className="w-full h-full object-cover"
                />
              ) : !formData.bannerCleared ? (
                /* Default illustration banner matching screenshot */
                <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-gradient-to-r from-sky-50 via-teal-50 to-sky-50">
                  <div className="absolute inset-0 flex items-center justify-center opacity-85">
                    {/* SVG Graphic Elements Matching Stationery & Gifts */}
                    <svg viewBox="0 0 600 160" className="w-full h-full max-h-40">
                      <circle cx="150" cy="110" r="70" fill="#bae6fd" opacity="0.4" />
                      <circle cx="450" cy="110" r="70" fill="#bae6fd" opacity="0.4" />
                      {/* Stylized colorful pencil/palette icon */}
                      <g transform="translate(260, 40)">
                        <rect x="10" y="25" width="14" height="60" rx="3" fill="#ef4444" />
                        <rect x="30" y="10" width="14" height="75" rx="3" fill="#eab308" />
                        <rect x="50" y="15" width="14" height="70" rx="3" fill="#0ea5e9" />
                        <rect x="70" y="20" width="14" height="65" rx="3" fill="#10b981" />
                        <path d="M 0 55 C 0 85 95 85 95 55 Z" fill="#b91c1c" />
                      </g>
                    </svg>
                  </div>
                  <div className="absolute bottom-2 left-3 bg-white/80 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[11px] font-semibold text-gray-700 shadow-2xs">
                    Stationery Showcase Banner
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-4">
                  <UploadCloud size={28} className="text-sky-600 mb-1" />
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
            {(!formData.bannerCleared || formData.bannerUrl) && (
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
            Recommended size 1440 × 600 px.
          </p>
          {errors.banner && (
            <p className="text-xs text-rose-500 font-medium mt-1">
              {errors.banner}
            </p>
          )}
        </div>

        {/* 3. Business Images (add at least 3, up to 6) */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-bold text-gray-700">
              Business Images <span className="text-rose-500">*</span>{" "}
              <span className="font-normal text-gray-400">
                (add at least 3, up to 6)
              </span>
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
            {businessImages.map((imgItem) => (
              <div
                key={imgItem.id}
                className="relative h-24 rounded-2xl overflow-hidden border border-gray-200/90 shadow-2xs group bg-white flex items-center justify-center"
              >
                {imgItem.url ? (
                  <img
                    src={imgItem.url}
                    alt="Business Photo"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  /* Stylized Graphic Previews Matching Screenshot */
                  <div
                    className={`w-full h-full flex items-center justify-center p-2 ${
                      imgItem.type === "stationery-1"
                        ? "bg-[#ecfdf5]"
                        : imgItem.type === "stationery-2"
                        ? "bg-[#fefce8]"
                        : imgItem.type === "stationery-3"
                        ? "bg-[#f0f9ff]"
                        : "bg-[#fff1f2]"
                    }`}
                  >
                    {imgItem.type === "stationery-1" && (
                      <div className="w-12 h-6 flex flex-col justify-between">
                        <div className="h-2.5 w-full bg-emerald-500 rounded-sm" />
                        <div className="h-2.5 w-full bg-amber-400 rounded-sm" />
                      </div>
                    )}
                    {imgItem.type === "stationery-2" && (
                      <div className="w-8 h-10 border-2 border-amber-400 bg-white rounded flex flex-col justify-center px-1.5 space-y-1">
                        <div className="h-0.5 bg-gray-300 w-full rounded" />
                        <div className="h-0.5 bg-gray-300 w-4/5 rounded" />
                        <div className="h-0.5 bg-gray-300 w-full rounded" />
                      </div>
                    )}
                    {imgItem.type === "stationery-3" && (
                      <div className="w-10 h-10 rounded-full bg-amber-200/80 flex items-center justify-center relative">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 absolute top-2 left-2" />
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 absolute top-2 right-2" />
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 absolute bottom-2 left-3" />
                      </div>
                    )}
                    {imgItem.type === "stationery-4" && (
                      <div className="flex items-end gap-1 h-8">
                        <span className="w-1.5 h-6 bg-red-400 rounded-t" />
                        <span className="w-1.5 h-8 bg-amber-400 rounded-t" />
                        <span className="w-1.5 h-7 bg-blue-500 rounded-t" />
                        <span className="w-1.5 h-6 bg-emerald-400 rounded-t" />
                      </div>
                    )}
                  </div>
                )}

                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => handleRemoveBusinessImage(imgItem.id)}
                  title="Remove image"
                  className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-white/95 border border-gray-200 text-gray-400 hover:text-gray-700 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
                >
                  <X size={11} className="stroke-[2.5]" />
                </button>
              </div>
            ))}

            {/* Add Image Slot (if < 6) */}
            {imageCount < 6 && (
              <button
                type="button"
                onClick={() => businessImagesInputRef.current?.click()}
                className="h-24 rounded-2xl border-2 border-dashed border-gray-200 hover:border-emerald-500 hover:bg-emerald-50/20 text-gray-400 hover:text-emerald-700 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer group"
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

        {/* 4. Other Images (optional) */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-2">
            Other Images <span className="font-normal text-gray-400">(optional)</span>
          </label>
          <div
            onClick={() => otherImagesInputRef.current?.click()}
            className="w-full py-6 px-4 rounded-2xl border-2 border-dashed border-gray-200 hover:border-emerald-500 bg-gray-50/40 hover:bg-emerald-50/20 text-center cursor-pointer transition-all flex flex-col items-center justify-center group"
          >
            <UploadCloud
              size={24}
              className="text-gray-400 group-hover:text-emerald-600 transition-colors mb-2"
            />
            <p className="text-xs font-bold text-[#15803d] group-hover:underline">
              Click to upload <span className="text-gray-500 font-normal">or drag and drop</span>
            </p>
            <p className="text-[11px] text-gray-400 mt-1">
              PNG, JPG or WEBP, up to 5 MB
            </p>

            <input
              ref={otherImagesInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleOtherImageUpload}
              className="hidden"
            />
          </div>

          {/* List of other uploaded images if any */}
          {formData.otherImages?.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {formData.otherImages.map((img) => (
                <span
                  key={img.id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-100 text-xs text-gray-700 font-medium"
                >
                  <span className="truncate max-w-[150px]">{img.name || "Image"}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onChange({
                        otherImages: formData.otherImages.filter((i) => i.id !== img.id),
                      });
                    }}
                    className="text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

