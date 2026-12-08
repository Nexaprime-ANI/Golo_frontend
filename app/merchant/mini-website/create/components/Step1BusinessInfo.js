"use client";

import React from "react";
import { Phone, Mail, Clock, MapPin, ChevronDown, MessageSquare } from "lucide-react";
import WorkingHoursPicker from "./WorkingHoursPicker";

const CATEGORIES = [
  "Stationery & Gifts",
  "Grocery & Supermarket",
  "Clothing & Apparel",
  "Electronics & Gadgets",
  "Restaurant & Cafe",
  "Beauty & Salon",
  "Health & Pharmacy",
  "Hardware & Electricals",
  "Automotive & Services",
  "Books & Stationery",
  "Photography & Studio",
  "Real Estate & Property",
  "Home Maintenance & Repairs",
  "Bakery & Confectionery",
  "Jewellery & Accessories",
  "General Store",
  "Other",
];

/**
 * Step 1: Business Information
 */
export default function Step1BusinessInfo({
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
  const handleInputChange = (field, value) => {
    onChange({ [field]: value });
  };

  const descriptionLength = (formData.businessDescription || "").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Business Information
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            This information appears on your website. You can edit it later.
          </p>
        </div>
        <span className="text-xs font-semibold text-rose-500 flex-shrink-0">
          * Required
        </span>
      </div>

      <div className="space-y-4">
        {/* Row 1: Business Name & Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Business Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={formData.businessName || ""}
              onChange={(e) => handleInputChange("businessName", e.target.value)}
              placeholder={
                isTemplate6
                  ? "e.g. Sand & Saga Bakery"
                  : isTemplate5
                  ? "e.g. Sand & Saga Cafe"
                  : isTemplate4
                  ? "e.g. Clean Home Services"
                  : isTemplate3
                  ? "e.g. Aura Estates"
                  : isTemplate2
                  ? "e.g. Aura Studio"
                  : "e.g. Mahalakshmi Chembers"
              }
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none transition-all ${
                errors.businessName
                  ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                  : "border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50"
              }`}
            />
            {errors.businessName && (
              <p className="text-xs text-rose-500 font-medium mt-1">
                {errors.businessName}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Business Category <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <select
                value={formData.category || "Stationery & Gifts"}
                onChange={(e) => handleInputChange("category", e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-900 bg-white appearance-none focus:outline-none transition-all pr-10 cursor-pointer ${
                  errors.category
                    ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                    : "border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50"
                }`}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
            {errors.category && (
              <p className="text-xs text-rose-500 font-medium mt-1">
                {errors.category}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Business Description */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1.5">
            Business Description <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={3}
            maxLength={500}
            value={formData.businessDescription || ""}
            onChange={(e) => handleInputChange("businessDescription", e.target.value)}
            placeholder={
              isTemplate5
                ? "Where artisanal coffee roasting meets comforting culinary warmth. Specialty brews, sourdough pastries, and warm cafe ambience."
                : isTemplate4
                ? "Your home, perfectly maintained. Reliable plumbing, electrical, AC servicing, and deep home cleaning by verified technicians."
                : isTemplate3
                ? "Explore our curated collection of luxury villas, modern apartments, and premium estates tailored to your unique lifestyle."
                : isTemplate2
                ? "Experience a hand-picked collection where timeless sophistication meets contemporary comfort."
                : "Stationery, art supplies and gifts for students, offices and artists. Trusted in Kolhapur since 2012."
            }
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none transition-all resize-y ${
              errors.businessDescription
                ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                : "border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50"
            }`}
          />
          <div className="flex items-center justify-between text-xs mt-1">
            {errors.businessDescription ? (
              <span className="text-rose-500 font-medium">
                {errors.businessDescription}
              </span>
            ) : (
              <span className="text-gray-400">Brief summary of your business</span>
            )}
            <span
              className={`font-medium ${
                descriptionLength > 480 ? "text-amber-600" : "text-gray-400"
              }`}
            >
              {descriptionLength} / 500 characters
            </span>
          </div>
        </div>

        {/* Row 3: Contact Number & WhatsApp Number */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Contact Number <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Phone
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="tel"
                value={formData.contactNumber || ""}
                onChange={(e) => handleInputChange("contactNumber", e.target.value)}
                placeholder="+91 98765 43210"
                className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none transition-all ${
                  errors.contactNumber
                    ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                    : "border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50"
                }`}
              />
            </div>
            {errors.contactNumber && (
              <p className="text-xs text-rose-500 font-medium mt-1">
                {errors.contactNumber}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              WhatsApp Number <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <MessageSquare
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="tel"
                value={formData.whatsappNumber || ""}
                onChange={(e) => handleInputChange("whatsappNumber", e.target.value)}
                placeholder="+91 98765 43210"
                className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none transition-all ${
                  errors.whatsappNumber
                    ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                    : "border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50"
                }`}
              />
            </div>
            {errors.whatsappNumber && (
              <p className="text-xs text-rose-500 font-medium mt-1">
                {errors.whatsappNumber}
              </p>
            )}
          </div>
        </div>

        {/* Row 4: Email */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1.5">
            Email <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="email"
              value={formData.email || ""}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder={
                isTemplate6
                  ? "orders@sandandsagabakery.in"
                  : isTemplate5
                  ? "hello@sandandsagacafe.in"
                  : isTemplate4
                  ? "help@cleanhomeservices.in"
                  : isTemplate3
                  ? "contact@auraestates.in"
                  : isTemplate2
                  ? "hello@aurastudio.in"
                  : "hello@mahalakshmichembers.in"
              }
              className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none transition-all ${
                errors.email
                  ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                  : "border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50"
              }`}
            />
          </div>
          {errors.email && (
            <p className="text-xs text-rose-500 font-medium mt-1">
              {errors.email}
            </p>
          )}
        </div>

        {/* Row 5: Interactive Working Hours / Schedule Picker */}
        <div>
          <WorkingHoursPicker
            value={formData.workingHours}
            onChange={(val) => handleInputChange("workingHours", val)}
            error={errors.workingHours}
          />
        </div>

        {/* Row 5: Address */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1.5">
            Address <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <MapPin
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={formData.address || ""}
              onChange={(e) => handleInputChange("address", e.target.value)}
              placeholder="124 Market Road, Near Bus Stand, Kolhapur"
              className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none transition-all ${
                errors.address
                  ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                  : "border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50"
              }`}
            />
          </div>
          {errors.address && (
            <p className="text-xs text-rose-500 font-medium mt-1">
              {errors.address}
            </p>
          )}
        </div>

        {/* Row 6: Location (Area, City) */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1.5">
            Location (Area, City) <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <MapPin
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={formData.location || ""}
              onChange={(e) => handleInputChange("location", e.target.value)}
              placeholder="Laxmipuri, Kolhapur"
              className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none transition-all ${
                errors.location
                  ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                  : "border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50"
              }`}
            />
          </div>
          {errors.location && (
            <p className="text-xs text-rose-500 font-medium mt-1">
              {errors.location}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

