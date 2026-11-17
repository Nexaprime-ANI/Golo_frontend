"use client";

import React from "react";
import { CheckCircle2, ArrowRight, ExternalLink, X, Globe, ShoppingBag, Tag } from "lucide-react";
import Link from "next/link";

export default function PreviewSubmissionModal({
  isOpen,
  onClose,
  formData,
  selectedTemplate,
  onViewPreview,
}) {
  if (!isOpen) return null;

  const subdomain =
    formData.domainType === "subdomain"
      ? `${formData.subdomain || "mahalakshmi"}.ajubaju.com`
      : formData.customDomain || "www.yourbusiness.com";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative space-y-6">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Header with success badge */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-[#15803d] border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
            <CheckCircle2 size={30} className="stroke-[2.5]" />
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
            Website Configuration Complete!
          </h3>
          <p className="text-xs sm:text-sm text-gray-500">
            Your business details and catalog have been successfully configured for your Mini Website.
          </p>
        </div>

        {/* Summary Card */}
        <div className="bg-gray-50/80 rounded-2xl p-4 border border-gray-200/80 space-y-2.5 text-xs sm:text-sm">
          <div className="flex items-center justify-between pb-2 border-b border-gray-200">
            <span className="text-gray-500 font-medium">Business Name</span>
            <span className="font-bold text-gray-900">{formData.businessName}</span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-gray-200">
            <span className="text-gray-500 font-medium">Chosen Template</span>
            <span className="font-bold text-emerald-800">
              {selectedTemplate?.title || "Stationery & Gifts"}
            </span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-gray-200">
            <span className="text-gray-500 font-medium flex items-center gap-1">
              <Globe size={13} className="text-gray-400" /> Website Address
            </span>
            <span className="font-bold text-gray-900">{subdomain}</span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-gray-200">
            <span className="text-gray-500 font-medium flex items-center gap-1">
              <ShoppingBag size={13} className="text-gray-400" /> Products Added
            </span>
            <span className="font-bold text-gray-900">
              {formData.products?.length || 0} products
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-500 font-medium flex items-center gap-1">
              <Tag size={13} className="text-gray-400" /> Initial Activation
            </span>
            <span className="font-extrabold text-[#15803d]">₹824 (incl. GST)</span>
          </div>
        </div>

        {/* Call to Actions */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={onViewPreview}
            className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white bg-[#15803d] hover:bg-[#166534] active:scale-[0.99] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>View Full Website Preview</span>
            <ArrowRight size={16} />
          </button>

          <Link
            href="/merchant/mini-website"
            className="w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 active:scale-[0.99] shadow-2xs transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
          >
            Back to Mini Website Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

