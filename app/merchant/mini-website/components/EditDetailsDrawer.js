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
  onSaveAndPreview,
}) {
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

  const handleSocialChange = (network, value) => {
    setFormState((prev) => ({
      ...prev,
      socialLinks: {
        ...(prev.socialLinks || {}),
        [network]: value,
      },
    }));
  };

  const tabs = [
    { id: "business-info", label: "Business Information" },
    { id: "branding", label: "Branding & Images" },
    { id: "social", label: "Social Media" },
    { id: "products", label: "Products / Services" },
    { id: "offers", label: "Offers / Deals" },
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
                  Business Logo (URL or initial)
                </label>
                <input
                  type="text"
                  value={formState.businessLogo || ""}
                  onChange={(e) => handleChange("businessLogo", e.target.value)}
                  placeholder="Logo URL or short monogram (MC)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Cover / Banner Image URL
                </label>
                <input
                  type="text"
                  value={formState.bannerImage || ""}
                  onChange={(e) => handleChange("bannerImage", e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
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
                    value={formState.socialLinks?.instagram || ""}
                    onChange={(e) => handleSocialChange("instagram", e.target.value)}
                    placeholder="instagram.com/mahalakshmichembers"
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
                    value={formState.socialLinks?.facebook || ""}
                    onChange={(e) => handleSocialChange("facebook", e.target.value)}
                    placeholder="facebook.com/mahalakshmichembers"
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
                    value={formState.socialLinks?.youtube || ""}
                    onChange={(e) => handleSocialChange("youtube", e.target.value)}
                    placeholder="youtube.com/@yourchannel"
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

          {/* TAB 5: Offers / Deals */}
          {activeTab === "offers" && (
            <div className="space-y-3">
              <p className="text-xs text-gray-500">
                Promotional deals configured ({formState.offers?.length || 0}):
              </p>
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {(formState.offers || []).map((offer, idx) => (
                  <div
                    key={offer.id || idx}
                    className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-bold text-gray-900">{offer.title}</p>
                      <p className="text-gray-500">{offer.description}</p>
                    </div>
                    <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                      {offer.validity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: Template Customization */}
          {activeTab === "template-custom" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Hero Top Badge
                </label>
                <input
                  type="text"
                  value={formState.templateCustomization?.heroBadge || ""}
                  onChange={(e) =>
                    handleChange("templateCustomization", {
                      ...(formState.templateCustomization || {}),
                      heroBadge: e.target.value,
                    })
                  }
                  placeholder="e.g. FEATURED STORE"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Hero Slogan / Headline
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
                  placeholder="e.g. Mahalakshmi Chambers – Stationery & Gifts"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Hero Short Description
                </label>
                <textarea
                  rows={2}
                  value={formState.templateCustomization?.heroDescription || ""}
                  onChange={(e) =>
                    handleChange("templateCustomization", {
                      ...(formState.templateCustomization || {}),
                      heroDescription: e.target.value,
                    })
                  }
                  placeholder="Short introductory description under headline"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Hero Button Label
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
                  placeholder="e.g. Learn About Our Products"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Story Banner Motto / Headline
                </label>
                <input
                  type="text"
                  value={
                    formState.templateCustomization?.storyTitle ||
                    formState.templateCustomization?.bannerTitle ||
                    ""
                  }
                  onChange={(e) =>
                    handleChange("templateCustomization", {
                      ...(formState.templateCustomization || {}),
                      storyTitle: e.target.value,
                      bannerTitle: e.target.value,
                    })
                  }
                  placeholder="e.g. Where Every Page Tells a Story"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Story Detailed Narrative
                </label>
                <textarea
                  rows={2}
                  value={
                    formState.templateCustomization?.storyText ||
                    formState.templateCustomization?.bannerSubtitle ||
                    ""
                  }
                  onChange={(e) =>
                    handleChange("templateCustomization", {
                      ...(formState.templateCustomization || {}),
                      storyText: e.target.value,
                      bannerSubtitle: e.target.value,
                    })
                  }
                  placeholder="Tell your customers about your background or quality commitment"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Catalog Section Heading
                </label>
                <input
                  type="text"
                  value={formState.templateCustomization?.catalogHeading || ""}
                  onChange={(e) =>
                    handleChange("templateCustomization", {
                      ...(formState.templateCustomization || {}),
                      catalogHeading: e.target.value,
                    })
                  }
                  placeholder="e.g. FEATURED CATALOG ITEMS"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          )}

          {/* TAB 6: Website / Domain */}
          {activeTab === "domain" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Subdomain Slug
                </label>
                <div className="flex items-center">
                  <input
                    type="text"
                    value={formState.subdomain || ""}
                    onChange={(e) => handleChange("subdomain", e.target.value)}
                    placeholder="mahalakshmi"
                    className="w-full px-3.5 py-2.5 rounded-l-xl border border-r-0 border-gray-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                  <span className="px-3.5 py-2.5 bg-gray-100 border border-gray-200 rounded-r-xl text-xs font-semibold text-gray-600 whitespace-nowrap">
                    .ajubaju.com
                  </span>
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
