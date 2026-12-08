"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  RefreshCw,
  MessageCircle,
  FileText,
  Clock,
  Sparkles,
  ArrowRight,
  Sliders,
  ExternalLink,
  ShieldCheck,
  Check,
} from "lucide-react";

import MerchantNavbar from "../../MerchantNavbar";
import MerchantFooter from "../../MerchantFooter";
import {
  getTemplateFormDefaults,
  loadTemplateDraft,
} from "../../templates/utils/templateBrandingDefaults";

function DeploymentStatusContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateIdParam = searchParams.get("template") || "template1";

  const [formData, setFormData] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [syncPercent, setSyncPercent] = useState(68);
  const [syncedCount, setSyncedCount] = useState(32);
  const totalItems = 48;
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const storedTemplate = localStorage.getItem("selected_template");
        const parsedTemplate = storedTemplate ? JSON.parse(storedTemplate) : null;
        if (parsedTemplate) setSelectedTemplate(parsedTemplate);

        const activeId = searchParams.get("template") || parsedTemplate?.id || "template1";
        const draft = loadTemplateDraft(activeId);
        setFormData(draft || getTemplateFormDefaults(activeId));
      } catch (e) {}
    }
  }, [searchParams]);

  const merchantName = formData?.businessName || "Mahalakshmi Chembers";
  const category = formData?.businessCategory || "Stationery & Gifts";
  const subdomain =
    formData?.domainType === "custom" && formData?.customDomain
      ? formData.customDomain
      : `ajubaju.co.in/${formData?.subdomain || "mahalakshmi"}`;

  const handleManualSyncRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setSyncPercent((prev) => Math.min(100, prev + 10));
      setSyncedCount((prev) => Math.min(totalItems, prev + 5));
    }, 800);
  };

  const handleProceedToFinalPayment = () => {
    router.push(
      `/merchant/mini-website/activation-payment?template=${selectedTemplate?.id || templateIdParam}`
    );
  };

  // Sample product images for ledger preview
  const productImages = [
    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=150&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=150&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=150&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?w=150&auto=format&fit=crop&q=80",
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-900 font-sans flex flex-col justify-between selection:bg-[#0e623b] selection:text-white">
      {/* 1. Global Navigation */}
      <MerchantNavbar isLayoutNavbar={false} />

      {/* 2. Breadcrumbs Bar */}
      <div className="w-full bg-white border-b border-gray-200/90 shadow-2xs">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium">
            <Link href="/merchant" className="hover:text-gray-900 transition-colors">
              Overview
            </Link>
            <span>&gt;</span>
            <Link
              href={`/merchant/mini-website/create?step=6&template=${selectedTemplate?.id || templateIdParam}`}
              className="hover:text-gray-900 transition-colors"
            >
              Mini Website Setup
            </Link>
            <span>&gt;</span>
            <span className="text-gray-900 font-bold">Deployment Status</span>
          </nav>
        </div>
      </div>

      {/* 3. Main Workspace Grid */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ================= LEFT COLUMN: Pipeline, Summary & Specialist (4 Cols) ================= */}
          <div className="lg:col-span-4 space-y-5">
            {/* 1. Setup Progress Card */}
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 space-y-5">
              <div className="flex items-center justify-between pb-1 border-b border-gray-100">
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  SETUP PROGRESS
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 text-[10px] font-extrabold uppercase border border-orange-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                  IN PROGRESS
                </span>
              </div>

              <h3 className="text-sm font-bold text-gray-900">Website Pipeline</h3>

              <div className="space-y-4 text-xs">
                {/* Step 1 */}
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <CheckCircle2 size={13} className="stroke-[3]" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">1. Processing Fee &amp; Details</p>
                    <p className="text-gray-400 text-[11px]">Verified (₹589 Paid)</p>
                  </div>
                </div>

                {/* Step 2 - Active */}
                <div className="flex items-start gap-3 bg-orange-50/70 p-2.5 rounded-xl border border-orange-200/80 -mx-1">
                  <div className="w-5 h-5 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs animate-spin">
                    <RefreshCw size={12} className="stroke-[2.5]" />
                  </div>
                  <div>
                    <p className="font-bold text-orange-900">2. Catalog &amp; Media Sync</p>
                    <p className="text-orange-700 text-[11px]">
                      {syncPercent}% Completed ({syncedCount}/{totalItems} Items)
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-3 opacity-75">
                  <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-300 text-gray-600 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                    3
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">3. Technical Review &amp; SEO</p>
                    <p className="text-gray-400 text-[11px]">Schema injection queued</p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex items-start gap-3 opacity-75">
                  <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-300 text-gray-600 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                    4
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">4. Approval &amp; Template Fee</p>
                    <p className="text-gray-400 text-[11px]">Preview &amp; launch (₹1,999)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Configuration Summary Card */}
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <span className="font-bold text-gray-900">Configuration Summary</span>
                <Sliders size={14} className="text-gray-400" />
              </div>

              <div className="space-y-3">
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                    MERCHANT DETAILS
                  </span>
                  <p className="font-bold text-gray-900">{merchantName}</p>
                  <p className="text-[11px] text-gray-400">ID: AJU-TN-8820</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                    ALLOCATED SUBDOMAIN
                  </span>
                  <p className="font-mono font-bold text-emerald-800">{subdomain}</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                    LAYOUT FORMAT
                  </span>
                  <p className="font-medium text-gray-800">
                    {category} (Single Page)
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Dedicated Specialist Card */}
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 space-y-3 text-xs">
              <div className="flex items-center gap-2 pb-1">
                <Headphones size={15} className="text-emerald-700" />
                <span className="font-bold text-gray-900 uppercase text-[11px] tracking-wider">
                  DEDICATED SPECIALIST
                </span>
              </div>

              <p className="text-gray-500 text-[11px] leading-relaxed">
                Need changes to store categories or catalog before the build locks?
              </p>

              <div className="flex items-center gap-3 pt-1">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-xs shrink-0 border border-emerald-200">
                  KS
                </div>
                <div>
                  <p className="font-bold text-gray-900">Karthik S.</p>
                  <p className="text-[11px] text-gray-400">Senior Web Specialist</p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0e623b] hover:bg-[#0a482b] text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  <MessageCircle size={14} />
                  <span>Chat on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => alert("Store Dossier PDF generating...")}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-xs transition-colors cursor-pointer"
                >
                  <FileText size={13} />
                  <span>View Store Dossier</span>
                </button>
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: Build Job Header, Ledger & Actions (8 Cols) ================= */}
          <div className="lg:col-span-8 space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold text-gray-400 font-mono tracking-wider">
                  BUILD JOB #MC-9942
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-1">
                  Your Mini Website Is Being Created!
                </h2>
                <p className="text-xs text-gray-500 mt-1 max-w-xl">
                  Processing Fee verified. Automated deployment bots are populating your catalog and configuring your custom layout.
                </p>
              </div>

              <button
                type="button"
                onClick={handleManualSyncRefresh}
                className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 text-xs font-semibold text-gray-700 transition-colors cursor-pointer shrink-0"
              >
                <RefreshCw size={13} className={isRefreshing ? "animate-spin text-emerald-700" : ""} />
                <span>ENGINE SYNC {syncPercent}% Done</span>
              </button>
            </div>

            {/* Upcoming Step Notice Box */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5 flex items-start gap-3.5 text-xs text-amber-900">
              <Clock size={18} className="text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-amber-950 text-sm">
                  Upcoming Step: Template Activation Fee ₹1,999
                </p>
                <p className="text-amber-800 leading-relaxed">
                  The one-time template fee will only be charged in the next step once your staging preview is generated and ready for your final review and launch approval.
                </p>
              </div>
            </div>

            {/* Detailed Build Ledger */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider text-xs">
                Detailed Build Ledger
              </h3>

              {/* Step 1 Ledger Card */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <CheckCircle2 size={13} className="stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">
                      1. Processing Fee &amp; Merchant Verification
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                      Merchant authentication, GSTIN compliance clearance, and processing payment confirmed (₹589 Paid, Ref: AJU-TX-2025091).
                    </p>
                  </div>
                </div>

                <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  <Check size={12} className="stroke-[3]" />
                  COMPLETED
                </span>
              </div>

              {/* Step 2 Ledger Card - Active Sync */}
              <div className="bg-white rounded-2xl border-2 border-orange-400 p-5 shadow-xs space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs animate-spin">
                      <RefreshCw size={12} className="stroke-[2.5]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">
                        2. Catalog &amp; Media Sync
                      </h4>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-1">
                        <span>Category: {category}</span>
                        <span>•</span>
                        <span className="text-emerald-700 font-medium">WebP Compression active</span>
                      </div>
                    </div>
                  </div>

                  <span className="shrink-0 inline-flex items-center gap-1.5 text-[10px] font-extrabold text-orange-800 bg-orange-50 px-3 py-1 rounded-full border border-orange-200 uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                    SYNCING ({syncedCount} OF {totalItems} ITEMS)
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-orange-500 to-emerald-600 h-full rounded-full transition-all duration-700"
                      style={{ width: `${syncPercent}%` }}
                    />
                  </div>
                </div>

                {/* Thumbnail Previews Row */}
                <div className="flex items-center gap-3 overflow-x-auto pt-1">
                  {productImages.map((src, idx) => (
                    <div
                      key={idx}
                      className="w-14 h-14 rounded-xl border border-gray-200 overflow-hidden shrink-0 shadow-2xs relative"
                    >
                      <img src={src} alt="Product" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <div className="w-14 h-14 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0 text-gray-400">
                    <FileText size={18} />
                  </div>
                  <div className="w-14 h-14 rounded-xl border border-dashed border-gray-300 bg-gray-50/70 flex items-center justify-center shrink-0 text-xs font-bold text-gray-500">
                    +{totalItems - 4}
                  </div>
                </div>
              </div>

              {/* Step 3 Ledger Card */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs flex items-start justify-between gap-4 opacity-75">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-300 text-gray-600 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                    &lt;&gt;
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-800">
                      3. Technical Review &amp; SEO Schema
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      Schema.org LocalBusiness structured data injection and responsive mobile testing.
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-[10px] font-extrabold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  QUEUED
                </span>
              </div>

              {/* Step 4 Ledger Card - Approval & Template Payment */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                    4
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">
                      4. Ready for Merchant Approval &amp; Template Payment
                    </h4>
                    <p className="text-xs text-emerald-700 flex items-center gap-1.5 mt-1">
                      <Clock size={12} />
                      Estimated Turnaround: Within 12 Hours (Today by 10:30 PM)
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleProceedToFinalPayment}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#0e623b] hover:bg-[#0a482b] text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Proceed to Final Activation (₹2,594)</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 4. Global Footer */}
      <MerchantFooter />
    </div>
  );
}

export default function MerchantDeploymentStatusPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
          <div className="w-8 h-8 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <DeploymentStatusContent />
    </Suspense>
  );
}
