"use client";

import React, { useState, useEffect } from "react";
import { X, Phone, Globe, Instagram, Facebook, Youtube, Link as LinkIcon, Plus, Trash2, Image as ImageIcon } from "lucide-react";

/**
 * EditDetailsDrawer Component
 * Slide-over drawer / modal strictly matching media_1795335027118_7265982c.png
 * Allows merchants to quickly update any step's details directly from the Live Preview page.
 */
export default function EditDetailsDrawer({
  isOpen,
  onClose,
  initialData,
  templateId = "template1",
  onSaveAndPreview,
}) {
  const isTemplate2 = templateId === "template2";
  const isTemplate3 = templateId === "template3";
  const isTemplate4 = templateId === "template4";
  const isTemplate5 = templateId === "template5";
  const isTemplate6 = templateId === "template6";
  const [activeTab, setActiveTab] = useState("business-info");
  const [formState, setFormState] = useState(initialData || {});

  useEffect(() => {
    if (initialData) {
      setFormState(initialData);
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const socialObj = formState.socialMedia || formState.socialLinks || {};

  const handleSocialChange = (network, value) => {
    setFormState((prev) => ({
      ...prev,
      socialMedia: {
        ...(prev.socialMedia || prev.socialLinks || {}),
        [network]: value,
      },
      socialLinks: {
        ...(prev.socialLinks || prev.socialMedia || {}),
        [network]: value,
      },
    }));
  };

  const tabs = [
    { id: "business-info", label: "Business Information" },
    { id: "branding", label: "Branding & Images" },
    { id: "social", label: "Social Media" },
    { id: "products", label: "Products / Services" },
    { id: "template-custom", label: "Template Customization" },
    { id: "domain", label: "Website / Domain" },
  ];

  const handleSave = () => {
    onSaveAndPreview(formState);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        {/* Top Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Edit Details
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Step Pill Filter Tags */}
          <div className="flex flex-wrap gap-2 pb-2 border-b border-gray-100">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "border border-emerald-600 text-emerald-800 bg-emerald-50/60 shadow-2xs"
                      : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: Business Information */}
          {activeTab === "business-info" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Business Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formState.businessName || ""}
                  onChange={(e) => handleChange("businessName", e.target.value)}
                  placeholder="e.g. Mahalakshmi Chembers"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <Phone size={14} />
                  </div>
                  <input
                    type="tel"
                    value={formState.contactNumber || ""}
                    onChange={(e) => handleChange("contactNumber", e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Business Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={formState.businessDescription || ""}
                  onChange={(e) => handleChange("businessDescription", e.target.value)}
                  placeholder="Stationery, art supplies and gifts for students, offices and artists."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Store Address
                </label>
                <input
                  type="text"
                  value={formState.address || ""}
                  onChange={(e) => handleChange("address", e.target.value)}
                  placeholder="124 Market Road, Near Bus Stand, Kolhapur"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          )}

          {/* TAB 2: Branding & Images */}
          {activeTab === "branding" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Business Logo URL
                </label>
                <input
                  type="text"
                  value={formState.logoUrl || formState.businessLogo || ""}
                  onChange={(e) => {
                    handleChange("logoUrl", e.target.value);
                    handleChange("logoCleared", false);
                  }}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Cover / Banner Image URL
                </label>
                <input
                  type="text"
                  value={formState.bannerUrl || formState.bannerImage || ""}
                  onChange={(e) => {
                    handleChange("bannerUrl", e.target.value);
                    handleChange("bannerCleared", false);
                  }}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              {isTemplate6 && (
                <>
                  <div className="pt-2 border-t border-gray-100 space-y-2">
                    <label className="block text-xs font-bold text-gray-800">
                      Our Story Feature Photo (Upload or Paste URL)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={formState.templateCustomization?.storyImageUrl || ""}
                        onChange={(e) =>
                          handleChange("templateCustomization", {
                            ...(formState.templateCustomization || {}),
                            storyImageUrl: e.target.value,
                          })
                        }
                        placeholder="Paste Our Story image URL or upload →"
                        className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-emerald-600"
                      />
                      <label className="px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-bold text-gray-700 cursor-pointer shrink-0">
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            const objUrl = URL.createObjectURL(f);
                            handleChange("templateCustomization", {
                              ...(formState.templateCustomization || {}),
                              storyImageUrl: objUrl,
                            });
                            if (f.size <= 1.5 * 1024 * 1024 && typeof FileReader !== "undefined") {
                              const r = new FileReader();
                              r.onload = (ev) => {
                                if (typeof ev.target?.result === "string") {
                                  handleChange("templateCustomization", {
                                    ...(formState.templateCustomization || {}),
                                    storyImageUrl: ev.target.result,
                                  });
                                }
                              };
                              r.readAsDataURL(f);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Quick Story Strip & Gallery Editor inside Drawer */}
                  <div className="pt-2 border-t border-gray-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-800">
                        Our Story Top Strip ({(formState.storyImages || []).length}/4)
                      </span>
                      {(formState.storyImages || []).length < 4 && (
                        <label className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer">
                          + Add Photo
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (!f) return;
                              const newId = `story-${Date.now()}`;
                              const base = formState.storyImages || [];
                              const objUrl = URL.createObjectURL(f);
                              const added = [
                                ...base,
                                { id: newId, url: objUrl, label: `Story ${base.length + 1}`, isCustom: true },
                              ];
                              setFormState((prev) => ({
                                ...prev,
                                storyImages: added,
                                storyImagesCustomized: true,
                              }));
                              if (f.size <= 1.5 * 1024 * 1024 && typeof FileReader !== "undefined") {
                                const r = new FileReader();
                                r.onload = (ev) => {
                                  if (typeof ev.target?.result === "string") {
                                    setFormState((prev) => ({
                                      ...prev,
                                      storyImages: (prev.storyImages || []).map((item) =>
                                        item.id === newId ? { ...item, url: ev.target.result } : item
                                      ),
                                      storyImagesCustomized: true,
                                    }));
                                  }
                                };
                                r.readAsDataURL(f);
                              }
                            }}
                          />
                        </label>
                      )}
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {(formState.storyImages || []).map((img, idx) => (
                        <div key={img.id || idx} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                          <img src={img.url || img.src} alt={img.label || "Story"} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() =>
                              setFormState((prev) => ({
                                ...prev,
                                storyImages: (prev.storyImages || []).filter((x) => x.id !== img.id),
                                storyImagesCustomized: true,
                              }))
                            }
                            className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white text-gray-600 hover:text-rose-600 flex items-center justify-center shadow text-[10px] cursor-pointer"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-800">
                        Gallery Section Photos ({(formState.galleryImages || []).length}/9)
                      </span>
                      {(formState.galleryImages || []).length < 9 && (
                        <label className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer">
                          + Upload Photo
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (!f) return;
                              const newId = `gal-${Date.now()}`;
                              const base = formState.galleryImages || [];
                              const objUrl = URL.createObjectURL(f);
                              const added = [
                                ...base,
                                { id: newId, url: objUrl, label: `Gallery ${base.length + 1}`, isCustom: true },
                              ];
                              setFormState((prev) => ({
                                ...prev,
                                galleryImages: added,
                                galleryImagesCustomized: true,
                              }));
                              if (f.size <= 1.5 * 1024 * 1024 && typeof FileReader !== "undefined") {
                                const r = new FileReader();
                                r.onload = (ev) => {
                                  if (typeof ev.target?.result === "string") {
                                    setFormState((prev) => ({
                                      ...prev,
                                      galleryImages: (prev.galleryImages || []).map((item) =>
                                        item.id === newId ? { ...item, url: ev.target.result } : item
                                      ),
                                      galleryImagesCustomized: true,
                                    }));
                                  }
                                };
                                r.readAsDataURL(f);
                              }
                            }}
                          />
                        </label>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {(formState.galleryImages || []).map((img, idx) => (
                        <div key={img.id || idx} className="relative aspect-[4/3] rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                          <img src={img.url || img.src} alt={img.label || "Gallery"} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() =>
                              setFormState((prev) => ({
                                ...prev,
                                galleryImages: (prev.galleryImages || []).filter((x) => x.id !== img.id),
                                galleryImagesCustomized: true,
                              }))
                            }
                            className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white text-gray-600 hover:text-rose-600 flex items-center justify-center shadow text-[10px] cursor-pointer"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 3: Social Media */}
          {activeTab === "social" && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Instagram Handle / URL
                </label>
                <div className="relative">
                  <Instagram size={14} className="absolute left-3.5 top-3.5 text-gray-400" />
                  <input
                    type="text"
                    value={socialObj.instagram || ""}
                    onChange={(e) => handleSocialChange("instagram", e.target.value)}
                    placeholder={isTemplate2 ? "instagram.com/aurastudio" : "instagram.com/mahalakshmichembers"}
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Facebook URL
                </label>
                <div className="relative">
                  <Facebook size={14} className="absolute left-3.5 top-3.5 text-gray-400" />
                  <input
                    type="text"
                    value={socialObj.facebook || ""}
                    onChange={(e) => handleSocialChange("facebook", e.target.value)}
                    placeholder={isTemplate2 ? "facebook.com/aurastudio" : "facebook.com/mahalakshmichembers"}
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  YouTube Channel
                </label>
                <div className="relative">
                  <Youtube size={14} className="absolute left-3.5 top-3.5 text-gray-400" />
                  <input
                    type="text"
                    value={socialObj.youtube || ""}
                    onChange={(e) => handleSocialChange("youtube", e.target.value)}
                    placeholder={isTemplate2 ? "https://youtube.com/@aurastudio" : "youtube.com/@yourchannel"}
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Products / Services */}
          {activeTab === "products" && (
            <div className="space-y-3">
              <p className="text-xs text-gray-500">
                Products configured in this draft ({formState.products?.length || 0}):
              </p>
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {(formState.products || []).map((prod, idx) => (
                  <div
                    key={prod.id || idx}
                    className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-bold text-gray-900">{prod.name}</p>
                      <p className="text-gray-500">{prod.description || "No description"}</p>
                    </div>
                    <span className="font-extrabold text-emerald-800">₹{prod.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: Template Customization */}
          {activeTab === "template-custom" && (
            <div className="space-y-4">
              {(isTemplate2 || isTemplate3 || isTemplate4 || isTemplate5 || isTemplate6) && (
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    {isTemplate6
                      ? "Header Status / Action Pill"
                      : isTemplate5
                      ? "Header Dining Mode Pill"
                      : isTemplate4
                      ? "Header Booking CTA Label"
                      : isTemplate3
                      ? "Header CTA Label"
                      : "Header Status Badge"}
                  </label>
                  <input
                    type="text"
                    value={formState.templateCustomization?.statusBadge || ""}
                    onChange={(e) =>
                      handleChange("templateCustomization", {
                        ...(formState.templateCustomization || {}),
                        statusBadge: e.target.value,
                      })
                    }
                    placeholder={
                      isTemplate6
                        ? "e.g. Shop Now / Enquire Now"
                        : isTemplate5
                        ? "e.g. Dine In / Takeaway"
                        : isTemplate4
                        ? "e.g. Book Now"
                        : isTemplate3
                        ? "e.g. Enquire"
                        : "e.g. Studio Open"
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  {isTemplate2 || isTemplate3 || isTemplate4 || isTemplate5 || isTemplate6
                    ? "Hero Headline"
                    : "Hero Store Headline"}
                </label>
                <input
                  type="text"
                  value={formState.templateCustomization?.heroHeadline || ""}
                  onChange={(e) =>
                    handleChange("templateCustomization", {
                      ...(formState.templateCustomization || {}),
                      heroHeadline: e.target.value,
                    })
                  }
                  placeholder={
                    isTemplate6
                      ? "e.g. Your Store or Brand Name"
                      : isTemplate5
                      ? "e.g. Sand & Saga Cafe"
                      : isTemplate4
                      ? "e.g. Your Home, Perfectly Maintained."
                      : isTemplate3
                      ? "e.g. Find Your Perfect Home with Aura Estates."
                      : isTemplate2
                      ? "e.g. Capturing Life's Radiance"
                      : "e.g. Jumbo Stationary"
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  {isTemplate2 || isTemplate3 || isTemplate4 || isTemplate5 || isTemplate6
                    ? "Primary CTA Button Label"
                    : "Explore Button Label"}
                </label>
                <input
                  type="text"
                  value={formState.templateCustomization?.heroBtnText || ""}
                  onChange={(e) =>
                    handleChange("templateCustomization", {
                      ...(formState.templateCustomization || {}),
                      heroBtnText: e.target.value,
                    })
                  }
                  placeholder={
                    isTemplate6
                      ? "e.g. Explore Our Catalogue"
                      : isTemplate5
                      ? "e.g. View Full Menu"
                      : isTemplate4
                      ? "e.g. Explore All Services"
                      : isTemplate3
                      ? "e.g. Explore Properties"
                      : isTemplate2
                      ? "e.g. Explore Our Portfolios"
                      : "e.g. Explore All Our Products"
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              {isTemplate5 || isTemplate6 ? (
                <>
                  {isTemplate6 && (
                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-200/80 space-y-2.5">
                      <span className="block text-[11px] font-bold text-[#1f284c] uppercase tracking-wider">
                        Navbar Option Names
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {[
                          { key: "navHomeLabel", label: "Tab 1", placeholder: "Home" },
                          { key: "navProductsLabel", label: "Tab 2", placeholder: "Catalogue" },
                          { key: "navAboutLabel", label: "Tab 3", placeholder: "Our Story" },
                          { key: "navGalleryLabel", label: "Tab 4", placeholder: "Gallery" },
                          { key: "navFaqsLabel", label: "Tab 5", placeholder: "FAQs" },
                          { key: "navContactLabel", label: "Tab 6", placeholder: "Contact" },
                        ].map((navField) => (
                          <input
                            key={navField.key}
                            type="text"
                            value={formState.templateCustomization?.[navField.key] ?? navField.placeholder}
                            onChange={(e) =>
                              handleChange("templateCustomization", {
                                ...(formState.templateCustomization || {}),
                                [navField.key]: e.target.value,
                              })
                            }
                            placeholder={navField.placeholder}
                            className="px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:border-emerald-600"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      Welcome Banner Headline
                    </label>
                    <input
                      type="text"
                      value={formState.templateCustomization?.welcomeHeadline || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          welcomeHeadline: e.target.value,
                        })
                      }
                      placeholder={
                        isTemplate6
                          ? "e.g. Welcome to Our Store"
                          : "e.g. Welcome to Sand & Saga Cafe"
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      {isTemplate6 ? "Story Section Headline" : "Culinary Story Headline"}
                    </label>
                    <input
                      type="text"
                      value={formState.templateCustomization?.storyTitle || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          storyTitle: e.target.value,
                        })
                      }
                      placeholder={
                        isTemplate6 ? "e.g. Our Story & Craftsmanship" : "e.g. Our Culinary Heritage"
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      {isTemplate6 ? "Brand / Story Narrative" : "Culinary Heritage Story"}
                    </label>
                    <textarea
                      rows={2}
                      value={formState.templateCustomization?.aboutStory || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          aboutStory: e.target.value,
                        })
                      }
                      placeholder={
                        isTemplate6
                          ? "Tell customers about your craft, quality standards, and brand story"
                          : "Tell guests about your sourcing, roasting, and cafe kitchen"
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600 leading-relaxed"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      {isTemplate6 ? "Catalogue Page Title" : "Menu Page Title"}
                    </label>
                    <input
                      type="text"
                      value={formState.templateCustomization?.portfolioTitle || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          portfolioTitle: e.target.value,
                        })
                      }
                      placeholder={isTemplate6 ? "e.g. Products & Offerings" : "e.g. Artisanal Menu"}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  {isTemplate6 && (
                    <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/90 text-[11px] text-[#1f284c] leading-relaxed">
                      Tip: Switch the toolbar pill to <strong className="font-bold">Admin Panel</strong> at the top of this preview page to edit Navbar Labels, Products, Gallery Images, FAQs, Story, and Contact Info interactively.
                    </div>
                  )}
                </>
              ) : isTemplate4 ? (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      About Us Overview
                    </label>
                    <textarea
                      rows={2}
                      value={formState.templateCustomization?.aboutStory || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          aboutStory: e.target.value,
                        })
                      }
                      placeholder="Describe your certified team and service guarantee"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600 leading-relaxed"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      Specialty Skill Badges
                    </label>
                    <input
                      type="text"
                      value={formState.templateCustomization?.specialties || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          specialties: e.target.value,
                        })
                      }
                      placeholder="Carpentry, Plumbing, Electrical, Painting"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1">
                        Jobs
                      </label>
                      <input
                        type="text"
                        value={formState.templateCustomization?.highlight1Title || ""}
                        onChange={(e) =>
                          handleChange("templateCustomization", {
                            ...(formState.templateCustomization || {}),
                            highlight1Title: e.target.value,
                          })
                        }
                        placeholder="482+"
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1">
                        Rating
                      </label>
                      <input
                        type="text"
                        value={formState.templateCustomization?.highlight2Title || ""}
                        onChange={(e) =>
                          handleChange("templateCustomization", {
                            ...(formState.templateCustomization || {}),
                            highlight2Title: e.target.value,
                          })
                        }
                        placeholder="4.95 ★"
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1">
                        Experience
                      </label>
                      <input
                        type="text"
                        value={formState.templateCustomization?.highlight3Title || ""}
                        onChange={(e) =>
                          handleChange("templateCustomization", {
                            ...(formState.templateCustomization || {}),
                            highlight3Title: e.target.value,
                          })
                        }
                        placeholder="15+ Yrs"
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      {isTemplate3
                        ? "What We Offer Heading"
                        : isTemplate2
                        ? "About Us Headline"
                        : "Story Headline"}
                    </label>
                    <input
                      type="text"
                      value={formState.templateCustomization?.storyTitle || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          storyTitle: e.target.value,
                        })
                      }
                      placeholder={
                        isTemplate3
                          ? "e.g. What We Offer"
                          : isTemplate2
                          ? "e.g. Crafting Timeless Moments Since Inception"
                          : "e.g. Where Every Cup Tells a Story"
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      {isTemplate3
                        ? "What We Offer Subtitle"
                        : isTemplate2
                        ? "About Studio Story"
                        : "Story Narrative (Paragraph 1)"}
                    </label>
                    <textarea
                      rows={2}
                      value={formState.templateCustomization?.storyText1 || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          storyText1: e.target.value,
                        })
                      }
                      placeholder="Tell your customers about your background, services, and commitment"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600 leading-relaxed"
                    />
                  </div>
                </>
              )}

              {isTemplate3 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      Pillar #1
                    </label>
                    <input
                      type="text"
                      value={formState.templateCustomization?.highlight1Title || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          highlight1Title: e.target.value,
                        })
                      }
                      placeholder="Luxury Residential"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      Pillar #2
                    </label>
                    <input
                      type="text"
                      value={formState.templateCustomization?.highlight2Title || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          highlight2Title: e.target.value,
                        })
                      }
                      placeholder="Commercial Spaces"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      Pillar #3
                    </label>
                    <input
                      type="text"
                      value={formState.templateCustomization?.highlight3Title || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          highlight3Title: e.target.value,
                        })
                      }
                      placeholder="Property Management"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>
              ) : isTemplate2 ? (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      Metric #1 Value
                    </label>
                    <input
                      type="text"
                      value={formState.templateCustomization?.highlight1Title || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          highlight1Title: e.target.value,
                        })
                      }
                      placeholder="1,200+"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      Metric #2 Value
                    </label>
                    <input
                      type="text"
                      value={formState.templateCustomization?.highlight2Title || ""}
                      onChange={(e) =>
                        handleChange("templateCustomization", {
                          ...(formState.templateCustomization || {}),
                          highlight2Title: e.target.value,
                        })
                      }
                      placeholder="15+"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Featured Customer Quote
                  </label>
                  <textarea
                    rows={2}
                    value={formState.templateCustomization?.testimonialQuote || ""}
                    onChange={(e) =>
                      handleChange("templateCustomization", {
                        ...(formState.templateCustomization || {}),
                        testimonialQuote: e.target.value,
                      })
                    }
                    placeholder='e.g. "Highly recommended stationary store in town..."'
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600 leading-relaxed italic"
                  />
                </div>
              )}
            </div>
          )}

          {/* TAB 6: Website / Domain */}
          {activeTab === "domain" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Store URL Slug
                </label>
                <div className="flex items-center">
                  <span className="px-3.5 py-2.5 bg-gray-100 border border-r-0 border-gray-200 rounded-l-xl text-xs font-semibold text-gray-600 whitespace-nowrap">
                    ajubaju.co.in/
                  </span>
                  <input
                    type="text"
                    value={formState.subdomain || ""}
                    onChange={(e) => handleChange("subdomain", e.target.value)}
                    placeholder="mahalakshmi"
                    className="w-full px-3.5 py-2.5 rounded-r-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Action Footer */}
        <div className="p-6 border-t border-gray-100 bg-white flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-[#0e623b] hover:bg-[#0a482b] active:bg-[#073620] text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
          >
            Save and Preview Again
          </button>
        </div>
      </div>
    </div>
  );
}
