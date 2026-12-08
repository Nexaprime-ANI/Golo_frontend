"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  Download,
  Phone,
  MessageCircle,
  Share2,
  Printer,
  QrCode,
  Store,
  ArrowRight,
  FileText,
  BadgeCheck,
  SlidersHorizontal,
} from "lucide-react";

import MerchantNavbar from "../../MerchantNavbar";
import MerchantFooter from "../../MerchantFooter";
import {
  getTemplateFormDefaults,
  loadTemplateDraft,
} from "../../templates/utils/templateBrandingDefaults";

function StorefrontLiveContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateIdParam = searchParams.get("template") || "template1";

  const [formData, setFormData] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [copied, setCopied] = useState(false);
  const [sharedToast, setSharedToast] = useState(false);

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

  const merchantName = formData?.businessName || "Mahalakshmi Chambers";
  const category = formData?.businessCategory || "Stationery & Gifts";
  const rawSubdomain = formData?.subdomain || "mahalakshmi";
  const liveUrl =
    formData?.domainType === "custom" && formData?.customDomain
      ? `https://${formData.customDomain}`
      : `https://ajubaju.co.in/${rawSubdomain}`;

  const handleCopyUrl = () => {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(liveUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = () => {
    const text = `Visit our new online store: ${liveUrl}!`;
    if (navigator.share) {
      navigator.share({ title: merchantName, text, url: liveUrl }).catch(() => {});
    } else {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
    }
    setSharedToast(true);
    setTimeout(() => setSharedToast(false), 2500);
  };

  const activeTemplateId = selectedTemplate?.id || templateIdParam;
  const isTemplate6 = activeTemplateId === "template6";

  const handleOpenLivePreview = () => {
    // Navigates to the merchant's live rendered template view
    router.push(
      `/merchant/mini-website/preview?template=${activeTemplateId}&live=true`
    );
  };

  const handleOpenAdminPanel = () => {
    router.push(
      `/merchant/mini-website/preview?template=${activeTemplateId}&view=admin&live=true`
    );
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-900 font-sans flex flex-col justify-between selection:bg-[#0e623b] selection:text-white">
      {/* 1. Global Navigation */}
      <MerchantNavbar isLayoutNavbar={false} />

      {/* 2. Top Header Bar */}
      <div className="w-full bg-white border-b border-gray-200/90 shadow-2xs">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium">
            <Link href="/merchant" className="hover:text-gray-900 transition-colors">
              Overview
            </Link>
            <span>&gt;</span>
            <Link href="/merchant/mini-website/status" className="hover:text-gray-900 transition-colors">
              Mini Website Setup
            </Link>
            <span>&gt;</span>
            <span className="text-gray-900 font-bold">Storefront Live</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Storefront Live</span>
          </span>
        </div>
      </div>

      {/* 3. Main Workspace Grid */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ================= LEFT COLUMN: Deployment Summary, Architect & Invoice (4 Cols) ================= */}
          <div className="lg:col-span-4 space-y-5">
            {/* Deployment Complete Card */}
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 space-y-4">
              <div className="flex items-center justify-between pb-1 border-b border-gray-100">
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  DEPLOYMENT COMPLETE
                </span>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase">
                  Active Node
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-gray-900">
                  Storefront Live 24/7
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {merchantName} · <span className="text-gray-700">{category}</span>
                </p>
              </div>

              {/* URL with Copy */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Production Web URL
                </span>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs">
                  <span className="font-mono font-semibold text-emerald-800 truncate mr-2">
                    {liveUrl}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="p-1 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-200/50 transition-colors shrink-0"
                    title="Copy URL"
                  >
                    {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>

              {isTemplate6 && (
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-[#9a700f] uppercase tracking-wider flex items-center gap-1">
                    <SlidersHorizontal size={11} /> Dedicated Store Admin Panel URL
                  </span>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/90 text-xs">
                    <span className="font-mono font-semibold text-[#1f284c] truncate mr-2">
                      {liveUrl}/admin
                    </span>
                    <button
                      type="button"
                      onClick={handleOpenAdminPanel}
                      className="text-[11px] font-bold text-[#1f284c] hover:underline shrink-0 cursor-pointer"
                    >
                      Launch
                    </button>
                  </div>
                </div>
              )}

              {/* Feature Pills */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                  <span className="font-bold text-gray-900 block">SSL 256-Bit</span>
                  <span className="text-[10px] text-emerald-700">Active &amp; Renewed</span>
                </div>
                <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                  <span className="font-bold text-gray-900 block">34 SKUs</span>
                  <span className="text-[10px] text-gray-500">Published Catalog</span>
                </div>
              </div>

              {/* WhatsApp Checkout Tag */}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
                <div className="flex items-center gap-1.5">
                  <MessageCircle size={15} className="text-emerald-600" />
                  <span>WhatsApp Checkout</span>
                </div>
                <span className="text-[10px] font-semibold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 size={12} />
                  Instant customer cart relay
                </span>
              </div>
            </div>

            {/* Dedicated Architecture Lead Card */}
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 space-y-3 text-xs">
              <div className="flex items-center justify-between pb-1 border-b border-gray-100">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  DEDICATED ARCHITECTURE LEAD
                </span>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                  Concierge
                </span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="Rohit Mehta"
                  className="w-11 h-11 rounded-full object-cover border border-gray-200 shrink-0"
                />
                <div>
                  <p className="font-bold text-sm text-gray-900">Rohit Mehta</p>
                  <p className="text-[11px] text-gray-500">Senior Web Architect &amp; Onboarding Lead</p>
                  <span className="text-[10px] text-emerald-700 font-semibold block mt-0.5">
                    ● Assigned to your account
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold transition-colors border border-emerald-200 text-xs"
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="tel:18004194656"
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-semibold transition-colors text-xs"
                >
                  <Phone size={13} />
                  <span>Direct Call</span>
                </a>
              </div>
            </div>

            {/* Tax Invoice Box */}
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-4 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600">
                  <FileText size={16} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-[11px]">
                    TAX INVOICE #INV-84920-MMW
                  </p>
                  <p className="text-[10px] text-emerald-700 font-semibold">
                    Paid in Full ₹2,593.64
                  </p>
                  <span className="text-[9px] text-gray-400">Includes 18% GST settlement</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => alert("Downloading Official GST Tax Invoice...")}
                className="p-2 rounded-lg text-gray-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                title="Download Invoice"
              >
                <Download size={16} />
              </button>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: Hero, Playbook & Settled Audit (8 Cols) ================= */}
          <div className="lg:col-span-8 space-y-6">
            {/* Hero Card */}
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-6 sm:p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 size={36} className="stroke-[2.5]" />
              </div>

              <div>
                <span className="inline-block bg-emerald-50 text-emerald-800 text-[11px] font-bold px-3 py-0.5 rounded-full border border-emerald-200">
                  🎉 Settlement Confirmed &amp; Propagated
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight mt-2">
                  Payment Successful! Your Mini Website is Now Live!
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto mt-1 leading-relaxed">
                  Template fee of ₹2,594 received. DNS records have propagated and your store is now accessible worldwide.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleOpenLivePreview}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#0e623b] hover:bg-[#0a482b] text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
                >
                  <span>View Live Mini Website</span>
                  <ExternalLink size={15} />
                </button>

                {isTemplate6 && (
                  <button
                    type="button"
                    onClick={handleOpenAdminPanel}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1f284c] hover:bg-[#161e3a] text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
                  >
                    <SlidersHorizontal size={15} className="text-[#d4a329]" />
                    <span>Open Store Admin Panel</span>
                  </button>
                )}

                <Link
                  href="/merchant/dashboard"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Store size={15} />
                  <span>Go to Merchant Dashboard</span>
                </Link>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => alert("Downloading Official GST Tax Invoice...")}
                  className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download size={13} />
                  <span>Download Official GST Tax Invoice (PDF)</span>
                </button>
              </div>
            </div>

            {/* Activation Playbook: Store Launch Checklist */}
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-6 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                    ACTIVATION PLAYBOOK
                  </span>
                  <h3 className="text-base font-bold text-gray-900 mt-0.5">
                    Store Launch Checklist
                  </h3>
                </div>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  3 Steps to Scale
                </span>
              </div>

              <div className="space-y-3">
                {/* Checklist 1 */}
                <div className="p-4 rounded-xl bg-gray-50/70 border border-gray-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-gray-200 text-gray-700 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-gray-900">
                        Share Storefront on WhatsApp
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Notify repeat customers and local contacts with a ready promotional card.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0e623b] hover:bg-[#0a482b] text-white text-xs font-bold transition-colors shrink-0 shadow-2xs cursor-pointer"
                  >
                    <Share2 size={13} />
                    <span>Share Now</span>
                  </button>
                </div>

                {/* Checklist 2 */}
                <div className="p-4 rounded-xl bg-gray-50/70 border border-gray-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-gray-200 text-gray-700 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-gray-900">
                        Store QR Standee for Countertop
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Print ready-to-use branded QR standee optimized for physical walk-ins.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== "undefined") window.print();
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold transition-colors shrink-0 cursor-pointer shadow-2xs"
                  >
                    <Printer size={13} />
                    <span>Print Standee</span>
                  </button>
                </div>

                {/* Checklist 3 */}
                <div className="p-4 rounded-xl bg-gray-50/70 border border-gray-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-gray-200 text-gray-700 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-gray-900">
                        Link Direct UPI QR
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Enable 0% commission direct-to-bank settlements for online orders.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => router.push("/merchant/settings")}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold transition-colors shrink-0 cursor-pointer shadow-2xs"
                  >
                    <QrCode size={13} />
                    <span>Connect UPI</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Settled Payment Audit */}
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-6 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100 text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-700" />
                  <h4 className="font-bold text-gray-900 uppercase tracking-wider text-[11px]">
                    Settled Payment Audit
                  </h4>
                </div>
                <span className="font-mono text-gray-400 text-[10px]">TXN-0982-PROP</span>
              </div>

              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Pro Commerce Mini Website Template (Perpetual License)</span>
                  <span className="font-semibold text-gray-900">₹1,999.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Applicable Goods and Services Tax (GST @ 18%)</span>
                  <span className="font-semibold text-gray-900">₹395.64</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-3 flex items-baseline justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900">Total Settled</span>
                  <p className="text-[10px] text-gray-400">Fully reconciled across Razorpay Gateway</p>
                </div>
                <span className="text-2xl font-extrabold text-[#0e623b]">₹2,394.00</span>
              </div>

              <div className="pt-2 text-[11px] text-gray-400">
                ⓘ Processing Fee ₹589 previously verified (Tax Invoice #INV-84920). All cloud nodes initialized without pending balances.
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 4. Global Footer */}
      <MerchantFooter />

      {/* Toast Notification */}
      {sharedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-xs px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-3">
          <Check size={14} className="text-emerald-400 stroke-[3]" />
          <span>Store link copied to share!</span>
        </div>
      )}
    </div>
  );
}

export default function MerchantStorefrontLivePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
          <div className="w-8 h-8 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <StorefrontLiveContent />
    </Suspense>
  );
}
