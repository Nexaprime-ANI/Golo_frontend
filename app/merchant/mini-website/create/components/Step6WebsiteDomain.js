"use client";

import React from "react";
import { Receipt, Info, Check } from "lucide-react";

/**
 * Step 6: Website / Domain
 */
export default function Step6WebsiteDomain({
  formData,
  onChange,
  errors = {},
}) {
  const domainType = formData.domainType || "subdomain"; // "subdomain" | "custom"
  const subdomain = formData.subdomain || "mahalakshmi";
  const customDomain = formData.customDomain || "";

  const handleSubdomainChange = (e) => {
    // Only allow lowercase alphanumeric and hyphens
    const clean = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
    onChange({ subdomain: clean });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Website / Domain
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Choose how your website will be published and review setup charges.
          </p>
        </div>
        <span className="text-xs font-semibold text-rose-500 flex-shrink-0">
          * Required
        </span>
      </div>

      {/* Domain Options */}
      <div className="space-y-3.5">
        {/* Dedicated GOLO Subdomain */}
        <div
          className="rounded-2xl p-5 bg-white border-2 border-[#15803d] shadow-sm transition-all"
        >
          <div className="flex items-start gap-3">
            {/* Custom Radio Circle */}
            <div className="pt-0.5">
              <div className="w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#15803d] transition-colors">
                <div className="w-2.5 h-2.5 rounded-full bg-[#15803d]" />
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-gray-900">
                  GOLO Subdomain
                </h3>
                <span className="bg-emerald-50 text-[#15803d] text-[10px] font-extrabold px-2 py-0.5 rounded uppercase border border-emerald-200">
                  Included
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5 font-normal">
                Free and instant. Your storefront goes live on a high-speed GOLO address.
              </p>

              {/* Subdomain Input Group */}
              <div className="mt-3 max-w-md">
                <div className="flex rounded-xl border border-gray-200 overflow-hidden focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-50 transition-all bg-white">
                  <input
                    type="text"
                    value={subdomain}
                    onChange={handleSubdomainChange}
                    placeholder="yourshop"
                    className="px-3.5 py-2 text-sm text-gray-900 focus:outline-none flex-1 min-w-0"
                  />
                  <span className="bg-gray-100 text-gray-600 font-medium text-xs sm:text-sm px-3.5 py-2 border-l border-gray-200 flex items-center select-none">
                    .ajubaju.com
                  </span>
                </div>

                {/* Availability status */}
                {subdomain && (
                  <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5 mt-2">
                    <Check size={14} className="stroke-[3]" />
                    <span>
                      {subdomain}.ajubaju.com is available
                    </span>
                  </p>
                )}

                {errors.subdomain && (
                  <p className="text-xs text-rose-500 font-medium mt-1">
                    {errors.subdomain}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fee Specification & Initial Activation Card */}
      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-2xs mt-6">
        {/* Card Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
            <Receipt size={17} className="text-gray-500 stroke-[2.2]" />
            <span>Fee Specification & Initial Activation</span>
          </div>
          <span className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">
            Step 6 Summary
          </span>
        </div>

        {/* Pricing Rows */}
        <div className="divide-y divide-gray-100">
          {/* Row 1: Processing Fee */}
          <div className="px-5 py-3.5 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-gray-900">
                  Processing Fee
                </span>
                <span className="bg-red-600 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase">
                  NON-REFUNDABLE
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5 font-normal">
                Covers website configuration review, image compression, and catalog ingestion.
              </p>
            </div>
            <span className="text-sm font-bold text-gray-900">₹499</span>
          </div>

          {/* Row 2: GOLO Subdomain Charge */}
          <div className="px-5 py-3.5 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-gray-900">
                  GOLO Subdomain Charge
                </span>
                <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-medium px-2 py-0.5 rounded-full">
                  1-Yr Subdomain
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5 font-normal">
                1-Year cloud DNS hosting reservation & wildcard SSL certificate on ajubaju.com.
              </p>
            </div>
            <span className="text-sm font-bold text-gray-900">₹199</span>
          </div>

          {/* Row 3: GST */}
          <div className="px-5 py-3.5 flex items-start justify-between gap-4">
            <div>
              <span className="text-sm font-bold text-gray-900">
                Goods & Services Tax (GST)
              </span>
              <p className="text-xs text-gray-500 mt-0.5 font-normal">
                Statutory Government Levy @ 18%
              </p>
            </div>
            <span className="text-sm font-bold text-gray-900">₹126</span>
          </div>

          {/* Row 4: Total Summary Bar */}
          <div className="px-5 py-4 bg-sky-50/70 border-t border-sky-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-sky-950">
                Total Payable Now
              </p>
              <p className="text-xs text-sky-700 font-medium">
                Immediate Activation
              </p>
            </div>
            <span className="text-xl font-extrabold text-[#15803d]">
              ₹824
            </span>
          </div>
        </div>
      </div>

      {/* Information / Disclaimer Callout Box */}
      <div className="rounded-2xl border border-sky-100 bg-sky-50/50 p-4 flex items-start gap-3">
        <Info size={17} className="text-sky-600 mt-0.5 flex-shrink-0" />
        <div className="text-xs text-gray-600 space-y-1 font-normal leading-relaxed">
          <p>
            Your website is published on your dedicated GOLO subdomain after payment, review and approval.
          </p>
          <p>
            Template Fee (₹1,999) is <strong className="font-bold text-gray-800">NOT charged now</strong>. It will only be payable after your Mini Website is fully built and ready for launch.
          </p>
        </div>
      </div>
    </div>
  );
}

