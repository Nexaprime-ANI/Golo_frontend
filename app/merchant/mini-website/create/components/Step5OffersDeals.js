"use client";

import React, { useState, useRef } from "react";
import {
  Pencil,
  Trash2,
  Calendar,
  UploadCloud,
  Tag,
  Gift,
  Sparkles,
} from "lucide-react";

/**
 * Step 5: Offers / Deals
 */
export default function Step5OffersDeals({
  formData,
  onChange,
  errors = {},
}) {
  const offers = formData.offers || [];
  const fileInputRef = useRef(null);

  // Form state
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState("");
  const [validity, setValidity] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [formError, setFormError] = useState("");

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageUrl(URL.createObjectURL(file));
    }
  };

  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    setFormError("");

    if (!title.trim()) {
      setFormError("Please enter an offer title.");
      return;
    }
    if (!validity.trim()) {
      setFormError("Please enter offer validity.");
      return;
    }
    if (!description.trim()) {
      setFormError("Please enter offer description.");
      return;
    }

    if (editingId) {
      const updated = offers.map((off) =>
        off.id === editingId
          ? {
              ...off,
              title: title.trim(),
              validity: validity.trim().startsWith("Valid till")
                ? validity.trim()
                : `Valid till ${validity.trim()}`,
              description: description.trim(),
              imageUrl: imageUrl || off.imageUrl,
            }
          : off
      );
      onChange({ offers: updated });
      resetForm();
    } else {
      const newOffer = {
        id: `off-${Date.now()}`,
        title: title.trim(),
        validity: validity.trim().startsWith("Valid till")
          ? validity.trim()
          : `Valid till ${validity.trim()}`,
        description: description.trim(),
        imageUrl: imageUrl,
        iconType: offers.length % 2 === 0 ? "tag" : "gift",
      };
      onChange({ offers: [...offers, newOffer] });
      resetForm();
    }
  };

  const handleStartEdit = (off) => {
    setEditingId(off.id);
    setTitle(off.title);
    setValidity(off.validity?.replace("Valid till ", "") || "");
    setDescription(off.description);
    setImageUrl(off.imageUrl || "");
    setFormError("");
  };

  const handleDelete = (id) => {
    onChange({ offers: offers.filter((o) => o.id !== id) });
    if (editingId === id) resetForm();
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setValidity("");
    setDescription("");
    setImageUrl("");
    setFormError("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Offers / Deals
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Offers are optional. Skip this step if you have none.
          </p>
        </div>
        <span className="text-xs font-semibold text-rose-500 flex-shrink-0">
          * Required
        </span>
      </div>

      {/* Added Offers List */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Added offers ({offers.length})
          </p>
        </div>

        <div className="space-y-2.5">
          {offers.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3.5 rounded-2xl border border-gray-200/90 bg-white shadow-2xs hover:border-gray-300 transition-all"
            >
              <div className="flex items-center gap-3.5 min-w-0 pr-4">
                {/* Offer Icon Thumbnail */}
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    item.iconType === "tag"
                      ? "bg-amber-50 text-amber-600 border border-amber-100"
                      : "bg-sky-50 text-sky-600 border border-sky-100"
                  }`}
                >
                  {item.iconType === "tag" ? (
                    <Tag size={20} className="stroke-[2.2]" />
                  ) : (
                    <Gift size={20} className="stroke-[2.2]" />
                  )}
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-gray-900 truncate">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-500 truncate mt-0.5 font-normal">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                {/* Validity Pill */}
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-300">
                  {item.validity}
                </span>

                <button
                  type="button"
                  onClick={() => handleStartEdit(item)}
                  title="Edit offer"
                  className="p-1.5 text-gray-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Pencil size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  title="Delete offer"
                  className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}

          {offers.length === 0 && (
            <div className="p-6 text-center rounded-2xl border border-dashed border-gray-200 text-gray-400 text-xs">
              No offers added yet. Offers are optional and you can continue without adding any.
            </div>
          )}
        </div>
      </div>

      {/* "Add an offer" Box */}
      <div className="border border-gray-200/90 rounded-2xl p-5 bg-white space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">
            {editingId ? "Edit Offer" : "Add an offer"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-gray-400 hover:text-gray-700 underline cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        {formError && (
          <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-600 font-medium">
            {formError}
          </div>
        )}

        <div className="space-y-4">
          {/* Row 1: Title and Validity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Offer Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Diwali Special"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Validity <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Calendar
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={validity}
                  onChange={(e) => setValidity(e.target.value)}
                  placeholder="DD/MM/YYYY - DD/MM/YYYY"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Row 2: Description */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Offer Description <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the offer"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
            />
          </div>

          {/* Row 3: Offer Image */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Offer Image <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-5 px-4 rounded-2xl border-2 border-dashed border-gray-200 hover:border-emerald-500 bg-gray-50/40 hover:bg-emerald-50/20 text-center cursor-pointer transition-all flex flex-col items-center justify-center group"
            >
              {imageUrl ? (
                <div className="flex items-center gap-3">
                  <img
                    src={imageUrl}
                    alt="Offer preview"
                    className="w-12 h-12 rounded-xl object-cover border border-gray-200"
                  />
                  <span className="text-xs font-bold text-emerald-700">
                    Image selected (click to change)
                  </span>
                </div>
              ) : (
                <>
                  <UploadCloud
                    size={22}
                    className="text-gray-400 group-hover:text-emerald-600 transition-colors mb-1.5"
                  />
                  <p className="text-xs font-bold text-[#15803d] group-hover:underline">
                    Click to upload <span className="text-gray-500 font-normal">or drag and drop</span>
                  </p>
                </>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="button"
              onClick={handleAddOrUpdate}
              className="px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-[#15803d] hover:bg-[#166534] active:scale-[0.99] shadow-xs transition-all cursor-pointer"
            >
              {editingId ? "Update Offer" : "+ Add Offer"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

