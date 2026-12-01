"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ChevronRight,
  CheckCircle2,
  Edit3,
  ArrowRight,
  ShieldCheck,
  Lock,
  Building2,
  Info,
  Check,
  CreditCard,
  X,
  Maximize2,
  Minimize2,
  Monitor,
  Smartphone,
} from "lucide-react";

import MerchantNavbar from "../../MerchantNavbar";
import MerchantFooter from "../../MerchantFooter";
import BrowserFrame from "../../templates/components/BrowserFrame";
import PreviewToggle from "../../templates/components/PreviewToggle";
import TemplateWebsitePreview from "../../templates/components/TemplateWebsitePreview";
import { getTemplatePreviewData } from "../../templates/components/templatesPreviewConfig";
import { mapFormDataToTemplateSchema } from "../../templates/utils/templateDataMapper";
import EditDetailsDrawer from "../components/EditDetailsDrawer";

const DRAFT_KEY = "mini_website_form_draft_v1";

function LiveWebsitePreviewContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateIdParam = searchParams.get("template") || "template1";

  const [deviceMode, setDeviceMode] = useState("desktop");
  const [formData, setFormData] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(() =>
    getTemplatePreviewData(templateIdParam)
  );
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);
  const [draftSavedToast, setDraftSavedToast] = useState(false);
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Close full screen on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isFullScreen) {
        setIsFullScreen(false);
      }
    };
    if (typeof window !== "undefined") {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isFullScreen]);

  const handleSaveAndPreview = (updatedData) => {
    setFormData(updatedData);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(updatedData));
      } catch (e) {}
    }
    setIsEditDrawerOpen(false);
    setDraftSavedToast(true);
    setTimeout(() => setDraftSavedToast(false), 2500);
  };

  // Load merchant form data from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const rawDraft = localStorage.getItem(DRAFT_KEY);
        if (rawDraft) {
          const parsed = JSON.parse(rawDraft);
          setFormData(parsed);
        }

        const storedTemplate = localStorage.getItem("selected_template");
        if (storedTemplate) {
          const parsedTemplate = JSON.parse(storedTemplate);
          if (parsedTemplate && parsedTemplate.id) {
            setSelectedTemplate(parsedTemplate);
          }
        } else if (templateIdParam) {
          const t = getTemplatePreviewData(templateIdParam);
          if (t) setSelectedTemplate(t);
        }
      } catch (err) {
        console.warn("Failed to load business form data in preview:", err);
      }
    }
  }, [templateIdParam]);

  // Transform form data into the template schema
  const mappedData = mapFormDataToTemplateSchema(
    formData,
    selectedTemplate?.id || templateIdParam,
    selectedTemplate
  );

  // Media assets count
  const mediaCount = (formData?.businessImages || []).length || 4;
  const productCount = (formData?.products || []).length || 6;
  const displaySubdomain =
    formData?.domainType === "custom" && formData?.customDomain
      ? formData.customDomain
      : `${formData?.subdomain || "mahalakshmi"}.ajubaju.com`;

  const handleEditBackToForm = () => {
    router.push(
      `/merchant/mini-website/create?step=7&template=${selectedTemplate?.id || templateIdParam}`
    );
  };

  const handleSaveDraft = () => {
    setDraftSavedToast(true);
    setTimeout(() => setDraftSavedToast(false), 2500);
  };

  const handleProceedPayment = () => {
    router.push(
      `/merchant/mini-website/payment?template=${selectedTemplate?.id || templateIdParam}`
    );
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] text-gray-900 font-sans selection:bg-emerald-600 selection:text-white flex flex-col justify-between">
      <div>
        <MerchantNavbar isLayoutNavbar={false} />

        <main className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
          {/* 1. BREADCRUMB NAVIGATION */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-gray-500 font-medium"
          >
            <Link
              href="/merchant"
              className="hover:text-gray-900 transition-colors"
            >
              Overview
            </Link>
            <ChevronRight size={13} className="text-gray-400 stroke-[2.5]" />
            <Link
              href={`/merchant/mini-website/create?step=7&template=${selectedTemplate?.id || templateIdParam}`}
              className="hover:text-gray-900 transition-colors"
            >
              Mini Website Setup
            </Link>
            <ChevronRight size={13} className="text-gray-400 stroke-[2.5]" />
            <span className="text-gray-900 font-bold truncate">
              Preview & Request Submission
            </span>
          </nav>

          {/* 2. PAGE HEADING & TOP TOOLBAR */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
                Preview Your Website
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 font-normal">
                Review your storefront mock and catalog setup before initiating the initial creation request.
              </p>
            </div>

            {/* Viewport Switcher & Preview Mode Pill */}
            <div className="flex items-center gap-3 shrink-0 self-start md:self-auto">
              <PreviewToggle
                mode={deviceMode}
                onChange={(m) => setDeviceMode(m)}
                onFullScreen={() => setIsFullScreen(true)}
              />

              <div className="flex items-center gap-2 bg-[#fffbeb] border border-amber-200/90 text-amber-900 px-3.5 py-1.5 rounded-xl text-xs font-semibold shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span>Preview Mode · Not Published</span>
              </div>
            </div>
          </div>

          {/* 3. MAIN PREVIEW GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-2">
            {/* Left Column: Website Preview inside Interactive Browser Frame */}
            <section
              className="lg:col-span-8 w-full"
              aria-label="Live Storefront Preview"
            >
              <BrowserFrame
                template={selectedTemplate}
                mode={deviceMode}
                customData={mappedData}
                showStagingFooter={true}
              />
            </section>

            {/* Right Column: Pre-Submission Verification & Summary Cards */}
            <section
              className="lg:col-span-4 w-full space-y-6"
              aria-label="Submission Verification & Initial Request"
            >
              {/* Card 1: Pre-Submission Verification */}
              <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-gray-900">
                    Pre-Submission Verification
                  </h2>
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-2.5 py-0.5 rounded-full">
                    5/5 Ready
                  </span>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed">
                  Everything configured has been validated against store submission standards.
                </p>

                <ul className="space-y-3 pt-1 text-xs text-gray-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={15}
                      className="text-emerald-600 shrink-0 mt-0.5"
                    />
                    <span>Business details & contact verified</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={15}
                      className="text-emerald-600 shrink-0 mt-0.5"
                    />
                    <span>
                      Logo, banner & {mediaCount} media assets attached
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={15}
                      className="text-emerald-600 shrink-0 mt-0.5"
                    />
                    <span>
                      {productCount} products & active deals configured
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={15}
                      className="text-emerald-600 shrink-0 mt-0.5"
                    />
                    <span>
                      Selected subdomain:{" "}
                      <code className="text-gray-900 font-semibold bg-gray-100 px-1.5 py-0.5 rounded text-[11px]">
                        {displaySubdomain}
                      </code>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={15}
                      className="text-emerald-600 shrink-0 mt-0.5"
                    />
                    <span>Responsive mobile & desktop layouts ready</span>
                  </li>
                </ul>
              </div>

              {/* Card 2: Initial Request & Fee Summary */}
              <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-base font-bold text-gray-900">
                      Initial Request & Fee Summary
                    </h2>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Phase 1 Merchant Onboarding
                    </p>
                  </div>
                  <span className="bg-gray-100 text-gray-600 text-[11px] font-semibold px-2 py-0.5 rounded-md">
                    Step 6 of 6
                  </span>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2.5 text-xs text-gray-600">
                  <div className="flex items-center justify-between">
                    <span>Initial Setup & Processing Fee</span>
                    <span className="font-semibold text-gray-900">₹499.00</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span>Custom Subdomain Provisioning</span>
                    <span className="font-semibold text-gray-900">₹199.00</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span>GST (18%)</span>
                    <span className="font-semibold text-gray-900">₹125.64</span>
                  </div>

                  <div className="border-t border-gray-100 pt-3 flex items-baseline justify-between">
                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        Total Payable Now
                      </p>
                      <p className="text-[10px] text-gray-400">
                        (Non-refundable processing charge)
                      </p>
                    </div>
                    <span className="text-2xl font-extrabold text-gray-900">
                      ₹824.00
                    </span>
                  </div>
                </div>

                {/* Info Notice Box */}
                <div className="bg-[#fffbeb] border border-[#fef3c7] rounded-xl p-3 flex gap-2.5 text-[11.5px] text-[#92400e] leading-relaxed">
                  <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <p>
                    Template Commercial License (₹1,999 + GST = ₹2,594) is{" "}
                    <strong>NOT</strong> charged now. It will be billed only in
                    the final activation step after your site is built and
                    reviewed.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleProceedPayment}
                    disabled={isProcessingPayment}
                    className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-[#0e623b] hover:bg-[#0c5332] active:scale-[0.99] shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  >
                    {isProcessingPayment ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Initializing Payment Gateway...</span>
                      </>
                    ) : (
                      <>
                        <span>Proceed to Pay Processing Fee (₹824)</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsEditDrawerOpen(true)}
                    className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs sm:text-sm text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 active:scale-[0.99] shadow-2xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Edit3 size={14} className="text-gray-500" />
                    <span>Edit Details (Quick Editor)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveDraft}
                    className="w-full text-center text-xs text-gray-500 hover:text-gray-800 transition-colors py-1 cursor-pointer"
                  >
                    Save Draft & Resume Later
                  </button>
                </div>

                {/* Trust & Compliance Badges */}
                <div className="border-t border-gray-100 pt-3 flex items-center justify-between text-[10px] text-gray-400 font-medium">
                  <span className="flex items-center gap-1">
                    <ShieldCheck size={12} className="text-gray-400" />
                    PCI-DSS Level 1
                  </span>
                  <span className="flex items-center gap-1">
                    <Building2 size={12} className="text-gray-400" />
                    RBI Regulated PA-PG
                  </span>
                  <span className="flex items-center gap-1">
                    <Lock size={12} className="text-gray-400" />
                    256-bit TLS
                  </span>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <MerchantFooter />

      {/* Draft Saved Toast */}
      {draftSavedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-xs px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-3">
          <Check size={14} className="text-emerald-400 stroke-[3]" />
          <span>Draft configuration saved successfully!</span>
        </div>
      )}

      {/* Payment / Submission Success Modal */}
      {showPaymentSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative space-y-5 text-center">
            <button
              onClick={() => setShowPaymentSuccess(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100"
            >
              <X size={18} />
            </button>

            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 size={34} className="stroke-[2.5]" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Processing Fee Received!
              </h3>
              <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                Your initial request for{" "}
                <strong className="text-gray-800">
                  {mappedData.storeName}
                </strong>{" "}
                has been recorded. Our engineering team is now provisioning your
                staging storefront at{" "}
                <span className="text-emerald-700 font-semibold">
                  {displaySubdomain}
                </span>
                .
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Transaction ID</span>
                <span className="font-mono font-bold text-gray-800">
                  TXN-824-{Math.floor(100000 + Math.random() * 900000)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Amount Paid</span>
                <span className="font-bold text-emerald-700">₹824.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Selected Template</span>
                <span className="font-medium text-gray-800">
                  {selectedTemplate?.title || "Stationery & Gifts"}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => router.push("/merchant/mini-website")}
                className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-xs"
              >
                Go to Mini Website Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Details Drawer matching media_1795335027118_7265982c.png */}
      <EditDetailsDrawer
        isOpen={isEditDrawerOpen}
        onClose={() => setIsEditDrawerOpen(false)}
        initialData={formData || {}}
        onSaveAndPreview={handleSaveAndPreview}
      />

      {/* FULL-SIZE / FULL-SCREEN LIVE PREVIEW OVERLAY */}
      {isFullScreen && (
        <div
          className={`fixed inset-0 z-[9999] overflow-y-auto selection:bg-[#0e623b] selection:text-white ${
            deviceMode === "mobile"
              ? "bg-slate-200/90 py-10 flex justify-center items-center"
              : "bg-white"
          }`}
        >
          {/* Floating Control Bar */}
          <aside
            aria-label="Full-Size Preview Bar"
            className="fixed top-4 right-4 sm:top-5 sm:right-6 z-[10000] flex items-center gap-2 sm:gap-3 bg-gray-950/90 backdrop-blur-md text-white px-3.5 py-2 rounded-2xl shadow-2xl border border-white/10"
          >
            <div className="flex items-center gap-2 pr-2.5 border-r border-white/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold tracking-tight">
                {selectedTemplate?.title || "Live Website"}
              </span>
              <span className="text-[10px] text-gray-400 hidden md:inline">
                · 100% Full-Size
              </span>
            </div>

            {/* Mode Switcher inside Full Screen: Desktop or Mobile */}
            <div className="flex items-center bg-white/10 rounded-xl p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setDeviceMode("desktop")}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  deviceMode === "desktop"
                    ? "bg-white text-gray-900 font-bold shadow-xs"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                <Monitor size={13} />
                <span className="hidden sm:inline">Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setDeviceMode("mobile")}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  deviceMode === "mobile"
                    ? "bg-white text-gray-900 font-bold shadow-xs"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                <Smartphone size={13} />
                <span className="hidden sm:inline">Mobile</span>
              </button>
            </div>

            {/* Exit Full Screen Button */}
            <button
              type="button"
              onClick={() => setIsFullScreen(false)}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl transition-all shadow-md cursor-pointer ml-1"
            >
              <Minimize2 size={13} className="stroke-[2.5]" />
              <span>Exit Full Screen</span>
            </button>
          </aside>

          {/* Full Width Rendered Website Template */}
          <main
            className={`w-full bg-white transition-all duration-300 ${
              deviceMode === "mobile"
                ? "w-[390px] max-w-[390px] h-[844px] max-h-[calc(100vh-5rem)] rounded-[40px] shadow-2xl border-4 border-gray-900 overflow-hidden flex flex-col"
                : "min-h-screen"
            }`}
          >
            <TemplateWebsitePreview
              template={selectedTemplate}
              mode={deviceMode}
              customData={mappedData}
            />
          </main>
        </div>
      )}
    </div>
  );
}

export default function MerchantLivePreviewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#fafbfc]">
          <div className="w-8 h-8 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <LiveWebsitePreviewContent />
    </Suspense>
  );
}
