"use client";

import React from "react";
import { Instagram, Facebook, Youtube, Link as LinkIcon, Plus, X } from "lucide-react";

/**
 * Step 3: Social Media
 */
export default function Step3SocialMedia({
  formData,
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
  const social = formData.socialMedia || {
    instagram: "",
    facebook: "",
    youtube: "",
    otherLink: "",
    customLinks: [],
  };

  const updateField = (key, val) => {
    onChange({
      socialMedia: {
        ...social,
        [key]: val,
      },
    });
  };

  const handleAddCustomLink = () => {
    const existing = social.customLinks || [];
    onChange({
      socialMedia: {
        ...social,
        customLinks: [
          ...existing,
          { id: `link-${Date.now()}`, label: "Website", url: "" },
        ],
      },
    });
  };

  const handleUpdateCustomLink = (id, field, val) => {
    const existing = social.customLinks || [];
    onChange({
      socialMedia: {
        ...social,
        customLinks: existing.map((item) =>
          item.id === id ? { ...item, [field]: val } : item
        ),
      },
    });
  };

  const handleRemoveCustomLink = (id) => {
    const existing = social.customLinks || [];
    onChange({
      socialMedia: {
        ...social,
        customLinks: existing.filter((item) => item.id !== id),
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Social Media
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Add links so customers can follow you. All fields are optional.
          </p>
        </div>
        <span className="text-xs font-semibold text-rose-500 flex-shrink-0">
          * Required
        </span>
      </div>

      <div className="space-y-5">
        {/* Row 1: Instagram & Facebook */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Instagram
            </label>
            <div className="relative">
              <Instagram
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={social.instagram || ""}
                onChange={(e) => updateField("instagram", e.target.value)}
                placeholder={
                  isTemplate6
                    ? "instagram.com/sandandsagabakery"
                    : isTemplate5
                    ? "instagram.com/sandandsaga"
                    : isTemplate4
                    ? "instagram.com/cleanhome"
                    : isTemplate3
                    ? "instagram.com/auraestates"
                    : isTemplate2
                    ? "instagram.com/aurastudio"
                    : "instagram.com/mahalakshmichembers"
                }
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Facebook
            </label>
            <div className="relative">
              <Facebook
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={social.facebook || ""}
                onChange={(e) => updateField("facebook", e.target.value)}
                placeholder={
                  isTemplate6
                    ? "facebook.com/sandandsagabakery"
                    : isTemplate5
                    ? "facebook.com/sandandsaga"
                    : isTemplate4
                    ? "facebook.com/cleanhome"
                    : isTemplate3
                    ? "facebook.com/auraestates"
                    : isTemplate2
                    ? "facebook.com/aurastudio"
                    : "facebook.com/mahalakshmichembers"
                }
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Row 2: YouTube & Other Link */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              YouTube
            </label>
            <div className="relative">
              <Youtube
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={social.youtube || ""}
                onChange={(e) => updateField("youtube", e.target.value)}
                placeholder="https://youtube.com/@yourchannel"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
              />
            </div>
            <p className="text-xs text-gray-400 mt-1 font-normal">
              Paste your channel link starting with https://
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Other Link
            </label>
            <div className="relative">
              <LinkIcon
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={social.otherLink || ""}
                onChange={(e) => updateField("otherLink", e.target.value)}
                placeholder="https://www.mahalakshmichembers.in"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Dynamic Custom Links */}
        {social.customLinks?.map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <input
              type="text"
              value={item.label}
              onChange={(e) =>
                handleUpdateCustomLink(item.id, "label", e.target.value)
              }
              placeholder="Link Label"
              className="w-1/3 px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600 transition-all"
            />
            <div className="relative flex-1">
              <LinkIcon
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={item.url}
                onChange={(e) =>
                  handleUpdateCustomLink(item.id, "url", e.target.value)
                }
                placeholder="https://..."
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600 transition-all"
              />
            </div>
            <button
              type="button"
              onClick={() => handleRemoveCustomLink(item.id)}
              className="p-2 text-gray-400 hover:text-rose-500 cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        ))}

        {/* Add Another Link Button */}
        <div>
          <button
            type="button"
            onClick={handleAddCustomLink}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803d] hover:text-[#166534] hover:underline cursor-pointer"
          >
            <Plus size={15} className="stroke-[3]" />
            <span>Add another link</span>
          </button>
        </div>
      </div>
    </div>
  );
}

