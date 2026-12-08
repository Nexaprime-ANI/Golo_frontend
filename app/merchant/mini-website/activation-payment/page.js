"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  RefreshCw,
  Copy,
  Check,
  ShieldCheck,
  Lock,
  Headphones,
  MessageCircle,
  Clock,
  QrCode,
  CreditCard,
  Building2,
  XCircle,
  Hourglass,
  ArrowRight,
} from "lucide-react";

import MerchantNavbar from "../../MerchantNavbar";
import MerchantFooter from "../../MerchantFooter";
import {
  getTemplateFormDefaults,
  loadTemplateDraft,
} from "../../templates/utils/templateBrandingDefaults";

function ActivationPaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateIdParam = searchParams.get("template") || "template1";
  const initialStatus = searchParams.get("status"); // optional direct test param ('failed' or 'authorizing')

  const [formData, setFormData] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [copied, setCopied] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(35);
  const [selectedRail, setSelectedRail] = useState("upi");

  // State: 'AUTHORIZING' | 'FAILED'
  const [viewState, setViewState] = useState(
    initialStatus === "failed" ? "FAILED" : "AUTHORIZING"
  );

  // Countdown timer for domain lock
  const [countdown, setCountdown] = useState({ hours: 47, mins: 52, secs: 36 });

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

  useEffect(() => {
    const ticker = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
      setCountdown((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        return { hours: Math.max(0, prev.hours - 1), mins: 59, secs: 59 };
      });
    }, 1000);
    return () => clearInterval(ticker);
  }, []);

  const merchantName = formData?.businessName || "Mahalakshmi Chambers";
  const category = formData?.businessCategory || "Stationery & Gifts";
  const subdomain =
    formData?.domainType === "custom" && formData?.customDomain
      ? formData.customDomain
      : `ajubaju.co.in/${formData?.subdomain || "mahalakshmi"}`;
  const vpa = formData?.whatsappNumber
    ? `${formData.whatsappNumber.replace(/[^0-9]/g, "")}@okaxis`
    : "mahalakshmi@okaxis";

  const orderRef = "ORD-2026-98142-FIN";

  const handleCopy = () => {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(orderRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSimulateLive = () => {
    router.push(
      `/merchant/mini-website/live?template=${selectedTemplate?.id || templateIdParam}`
    );
  };

  const format2 = (n) => (n < 10 ? `0${n}` : `${n}`);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-900 font-sans flex flex-col justify-between selection:bg-[#0e623b] selection:text-white">
      {/* 1. Global Navigation */}
      <MerchantNavbar isLayoutNavbar={false} />

      {/* 2. Top Header Bar */}
      <div className="w-full bg-white border-b border-gray-200/90 shadow-2xs">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium">
            <Link href="/merchant" className="hover:text-gray-900 transition-colors">
              Overview
            </Link>
            <span>/</span>
            <Link href="/merchant/mini-website/status" className="hover:text-gray-900 transition-colors">
              Mini Website Setup
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">Final Deployment Settlement</span>
          </nav>

          <div className="flex items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-semibold shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              Gateway Live Session: #GW-4902A
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-gray-400 font-medium">
              <ShieldCheck size={14} />
              RBI Licensed Gateway
            </span>
          </div>
        </div>
      </div>

      {/* 3. Main Workspace */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {viewState === "AUTHORIZING" ? (
          // ================= SCREEN 5: VERIFYING BANK AUTHORIZATION (₹2,594) =================
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Deployment Stepper & Support (4 Cols) */}
            <div className="lg:col-span-4 space-y-5">
              <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 space-y-4">
                <div className="flex items-center justify-between pb-1 border-b border-gray-100">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    ONBOARDING FLOW
                  </span>
                  <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Step 6 of 6 · Final
                  </span>
                </div>

                <h3 className="text-sm font-bold text-gray-900">Deployment Stepper</h3>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      <CheckCircle2 size={13} className="stroke-[3]" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Business Profile</p>
                      <p className="text-gray-400 text-[11px]">{merchantName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      <CheckCircle2 size={13} className="stroke-[3]" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Catalog &amp; Products</p>
                      <p className="text-gray-400 text-[11px]">42 Active SKUs Published</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      <CheckCircle2 size={13} className="stroke-[3]" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Domain Provisioning</p>
                      <p className="text-gray-400 text-[11px]">{subdomain}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      <CheckCircle2 size={13} className="stroke-[3]" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Processing Fee</p>
                      <p className="text-gray-400 text-[11px]">₹589 Paid · TXN_884920</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      <CheckCircle2 size={13} className="stroke-[3]" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Website Preview</p>
                      <p className="text-gray-400 text-[11px]">Approved &amp; Asset Staged</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-orange-50/70 p-2 rounded-xl border border-orange-200 -mx-1">
                    <div className="w-5 h-5 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs animate-spin">
                      <RefreshCw size={12} className="stroke-[2.5]" />
                    </div>
                    <div>
                      <p className="font-bold text-orange-950">Activation Settlement</p>
                      <p className="text-orange-700 text-[11px]">Verification Pending</p>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="pt-2 space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold text-gray-600">
                    <span>Overall Progress</span>
                    <span className="text-emerald-700 font-bold">94%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full w-[94%]" />
                  </div>
                </div>
              </div>

              {/* Instant Protection */}
              <div className="bg-[#f0f5ff] rounded-2xl border border-blue-100 p-4 flex items-start gap-3 text-xs text-blue-900">
                <ShieldCheck size={18} className="text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-blue-950">Instant Protection</p>
                  <p className="text-blue-700/90 text-[11px] mt-0.5 leading-relaxed">
                    Protected by 256-bit Bank Grade SSL Encryption. If your bank debit already took place but synchronization takes longer, your transaction reference is safely logged and automatically reconciled.
                  </p>
                </div>
              </div>

              {/* Assistance & Support */}
              <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-4 space-y-2 text-xs">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider pb-1">
                  ASSISTANCE &amp; SUPPORT
                </p>
                <a
                  href="tel:18004194656"
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 text-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Headphones size={15} className="text-emerald-700" />
                    <div>
                      <p className="font-bold text-gray-900">Merchant Help Desk</p>
                      <p className="text-[10px] text-gray-400">Toll-free 24×7 merchant line</p>
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-gray-400" />
                </a>

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 text-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <MessageCircle size={15} className="text-emerald-700" />
                    <div>
                      <p className="font-bold text-gray-900">WhatsApp Concierge</p>
                      <p className="text-[10px] text-gray-400">Immediate executive escalation</p>
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-gray-400" />
                </a>
              </div>
            </div>

            {/* Right Column: In-Flight Authorization (8 Cols) */}
            <div className="lg:col-span-8 space-y-5">
              {/* Orange Banner */}
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-6 sm:p-7 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center shrink-0">
                    <Hourglass size={24} className="animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-white/90 block">
                      AWAITING SETTLEMENT ●
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                      Verifying Bank Authorization
                    </h2>
                    <p className="text-xs text-white/90 mt-0.5">
                      Listening for incoming NPCI UPI fast-settlement webhooks...
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 border-white/20">
                  <p className="text-[11px] font-semibold tracking-wider uppercase text-white/80">
                    ELAPSED
                  </p>
                  <p className="text-xl sm:text-2xl font-mono font-bold">
                    ⏱ 00:{format2(secondsElapsed % 60)}s
                  </p>
                </div>
              </div>

              {/* Active Transaction Record */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                      ACTIVE TRANSACTION RECORD
                    </span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="font-mono font-bold text-base text-gray-900">{orderRef}</span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="text-gray-400 hover:text-gray-700 p-1"
                      >
                        {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-800 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                    In-Flight UPI Request
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-gray-50/70 p-3 rounded-xl border border-gray-100">
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Payable Balance</span>
                    <span className="text-lg font-extrabold text-gray-950 mt-0.5 block">₹2,594 <span className="text-xs font-normal text-gray-500">INR</span></span>
                    <span className="text-[10px] text-gray-400">Inclusive of GST</span>
                  </div>

                  <div className="bg-gray-50/70 p-3 rounded-xl border border-gray-100">
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Channel / VPA Target</span>
                    <span className="font-semibold text-gray-900 mt-0.5 block truncate">{vpa}</span>
                    <span className="text-[10px] text-emerald-700">Direct Intent Handshake</span>
                  </div>

                  <div className="bg-gray-50/70 p-3 rounded-xl border border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase block">Webhook Sync</span>
                      <span className="font-bold text-gray-900 mt-0.5 block">69% Verifying</span>
                      <span className="text-[10px] text-gray-400">Checking NPCI</span>
                    </div>
                    <div className="w-9 h-9 rounded-full border-2 border-orange-500 border-t-transparent animate-spin flex items-center justify-center text-[10px] font-bold text-orange-600">
                      69
                    </div>
                  </div>
                </div>
              </div>

              {/* Itemized Settlement Breakdown */}
              <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100 text-xs">
                  <h4 className="font-bold text-gray-900 uppercase tracking-wider text-[11px]">
                    Itemized Settlement Breakdown
                  </h4>
                  <span className="text-gray-400 font-mono text-[10px]">HSN/SAC: 998314</span>
                </div>

                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>
                      Template Commercial License
                      <span className="block text-[11px] text-gray-400">
                        {category} Single Page Production Theme (Perpetual)
                      </span>
                    </span>
                    <span className="font-semibold text-gray-900">₹1,999.00</span>
                  </div>

                  <div className="flex justify-between pt-1">
                    <span className="flex items-center gap-1.5">
                      Integrated GST (18%)
                      <span className="bg-gray-100 text-gray-600 text-[9px] font-bold px-1.5 py-0.2 rounded uppercase">
                        IGST
                      </span>
                    </span>
                    <span className="font-semibold text-gray-900">₹395.64</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-3 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs font-bold text-gray-900">Total Final Payable</span>
                    <p className="text-[10px] text-gray-400">Rounded off to nearest rupee</p>
                  </div>
                  <span className="text-2xl font-extrabold text-[#0e623b]">₹2,394.00</span>
                </div>
              </div>

              {/* Previous Phase Settled Card */}
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 flex items-start justify-between gap-3 text-xs text-emerald-950">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-emerald-900">Previous Phase Settled &amp; Verified</p>
                    <p className="text-[11px] text-emerald-800 leading-relaxed mt-0.5">
                      Initial Processing Fee of ₹589 previously credited and settled on 14 May (Reference: TXN_884920194820). This balance is separate and is not billed again.
                    </p>
                  </div>
                </div>
                <span className="shrink-0 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  Already Paid
                </span>
              </div>

              {/* Awaiting Webhook notice */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3 text-xs text-amber-900">
                <Clock size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-amber-950">Awaiting Bank &amp; NPCI Settlement Webhook</p>
                  <p className="text-amber-800 text-[11px] mt-0.5 leading-relaxed">
                    Please do not close, navigate away, or refresh this window manually. Verification usually confirms automatically within 45 to 60 seconds once your UPI app authorizes the transaction.
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleSimulateLive}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0e623b] hover:bg-[#0a482b] text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
                  >
                    <RefreshCw size={14} />
                    <span>Refresh Status</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setViewState("FAILED")}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Select Alternate Gateway</span>
                  </button>
                </div>

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-gray-500 hover:text-gray-800 underline"
                >
                  Priority Support
                </a>
              </div>

              {/* Regulatory Trust Badges */}
              <div className="border-t border-gray-100 pt-4 flex flex-wrap items-center justify-center gap-6 text-[11px] text-gray-400 font-medium">
                <span>PCI-DSS Level 1 Compliant</span>
                <span>•</span>
                <span>RBI Regulated PA-PG Ecosystem</span>
                <span>•</span>
                <span>256-bit TLS Multi-Hop SSL</span>
              </div>
            </div>
          </div>
        ) : (
          // ================= SCREEN 7: ACTIVATION PAYMENT TIMEOUT & FAILED (₹2,594) =================
          <div className="space-y-6">
            {/* Top Red Alert */}
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-red-900 text-xs">
              <div className="flex items-center gap-2.5">
                <XCircle size={18} className="text-red-600 shrink-0" />
                <span className="font-bold text-red-950">
                  Transaction Status: Failed
                </span>
                <span>•</span>
                <span className="bg-red-200 text-red-900 font-mono font-bold px-2 py-0.5 rounded text-[10px]">
                  PG_AUTH_TIMEOUT
                </span>
              </div>
              <span className="font-extrabold text-red-700 uppercase tracking-wider text-[10px]">
                NO FUNDS DEBITED
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column (4 Cols) */}
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 space-y-4">
                  <div className="flex items-center justify-between pb-1 border-b border-gray-100">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      PIPELINE STATUS
                    </span>
                    <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                      ● Activation Halted
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-gray-900">Setup Progress</h3>

                  <div className="space-y-3.5 text-xs">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={13} className="stroke-[3]" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">Business &amp; Store Profile</p>
                        <p className="text-gray-400 text-[11px]">Verified &amp; Indexed</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={13} className="stroke-[3]" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">Catalog &amp; Media Ingestion</p>
                        <p className="text-gray-400 text-[11px]">142 SKUs Synced</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={13} className="stroke-[3]" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">Domain Allocation &amp; SSL</p>
                        <p className="text-gray-400 text-[11px]">{subdomain}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={13} className="stroke-[3]" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">Processing Fee Settlement</p>
                        <p className="text-gray-400 text-[11px]">₹589 Settled (Txn #8841)</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={13} className="stroke-[3]" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">Staging Build Ready</p>
                        <p className="text-gray-400 text-[11px]">100% Staged on Edge Server</p>
                      </div>
                    </div>

                    {/* Step 6 Failed */}
                    <div className="flex items-start gap-3 bg-red-50 p-2 rounded-xl border border-red-200 -mx-1">
                      <div className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                        ✕
                      </div>
                      <div>
                        <p className="font-bold text-red-950">Final Activation Payment</p>
                        <p className="text-red-700 text-[11px]">Payment Timeout · Action Required</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Allocation Guarantee Card */}
                <div className="bg-[#f0f5ff] rounded-2xl border border-blue-100 p-4 space-y-3 text-xs text-blue-900">
                  <div className="flex items-center gap-2">
                    <Lock size={15} className="text-blue-600" />
                    <span className="font-bold text-blue-950 uppercase text-[10px] tracking-wider">
                      ALLOCATION GUARANTEE
                    </span>
                  </div>
                  <p className="font-mono font-bold text-emerald-800">{subdomain}</p>
                  <p className="text-[11px] text-blue-800 leading-relaxed">
                    Staging Domain Held Safely. Your store reservation and edge node allocations remain locked under your account.
                  </p>

                  <div className="bg-white p-3 rounded-xl border border-blue-200 space-y-1">
                    <div className="flex justify-between items-baseline">
                      <span className="text-[10px] text-gray-500 font-bold uppercase">Domain Lock Window:</span>
                      <span className="font-mono font-extrabold text-sm text-orange-600">
                        {format2(countdown.hours)}:{format2(countdown.mins)}:{format2(countdown.secs)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-orange-500 h-full w-[70%]" />
                    </div>
                  </div>

                  <p className="text-[11px] text-blue-700 flex items-center gap-1.5 pt-1">
                    <ShieldCheck size={14} className="text-emerald-700 shrink-0" />
                    <span>Zero Data Loss Guarantee: All uploaded items and metadata are safely persisted.</span>
                  </p>
                </div>

                {/* Merchant Priority Desk */}
                <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-4 space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <Headphones size={15} className="text-emerald-700" />
                    <span className="font-bold text-gray-900 uppercase text-[10px] tracking-wider">
                      Merchant Priority Desk
                    </span>
                  </div>
                  <p className="text-gray-500 text-[11px]">
                    Experiencing payment debit discrepancies? Connect directly with your assigned activation engineer.
                  </p>
                  <a
                    href="tel:18004194656"
                    className="w-full inline-flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 text-gray-900 font-bold text-xs transition-colors"
                  >
                    <span>1800-419-AJUBAJU</span>
                    <span className="text-[10px] text-emerald-700 uppercase font-semibold">TOLL FREE 📞</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Failure Resolution & Channels (8 Cols) */}
              <div className="lg:col-span-8 space-y-5">
                <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 font-bold text-lg">
                      ✕
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        Payment Unsuccessful for Website Activation
                      </h3>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        The final settlement of ₹2,594.00 could not be completed. Your Mini Website remains staged and will activate immediately upon verification.
                      </p>
                    </div>
                  </div>

                  {/* Failure reason box */}
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 text-xs text-gray-700 space-y-1">
                    <p className="font-bold text-gray-900 flex items-center gap-1.5">
                      <RefreshCw size={13} className="text-red-500" />
                      Bank Server Unresponsive (PG_AUTH_TIMEOUT)
                    </p>
                    <p className="text-[11px] text-gray-600 leading-relaxed">
                      The banking authorization session timed out prior to handshake confirmation. No funds were captured from your bank or card account. If an intermittent debit appears via SMS, your issuing bank typically reverses the temporary hold within 2–4 operational hours.
                    </p>
                  </div>

                  {/* Settlement Itemization */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between text-xs pb-1 border-b border-gray-100">
                      <span className="font-bold text-gray-900 uppercase text-[10px]">
                        Settlement Itemization
                      </span>
                      <span className="font-mono text-gray-400 text-[10px]">INVOICE #DRAFT-992</span>
                    </div>

                    <div className="space-y-2 text-xs text-gray-600">
                      <div className="flex justify-between">
                        <span>Production Mini Website Production Template</span>
                        <span className="font-semibold text-gray-900">₹1,999.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Integrated Statutory GST (18%)</span>
                        <span className="font-semibold text-gray-900">₹395.64</span>
                      </div>
                    </div>

                    <div className="border-t border-dashed border-gray-300 pt-3 flex items-baseline justify-between">
                      <div>
                        <span className="text-xs font-bold text-gray-900">Net Total Payable</span>
                        <p className="text-[10px] text-gray-400">Inclusive of all applicable infrastructure taxes</p>
                      </div>
                      <span className="text-2xl font-extrabold text-gray-950">₹2,594.00</span>
                    </div>
                  </div>

                  {/* Previously credited note */}
                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 flex items-center gap-2 text-xs text-emerald-900">
                    <CheckCircle2 size={14} className="text-emerald-700 shrink-0" />
                    <span>
                      <strong>Previously Credited:</strong> Processing Fee of ₹589 (Settled &amp; Non-Refundable). Not charged again in this invoice.
                    </span>
                  </div>

                  {/* Channel selector */}
                  <div className="space-y-3 pt-2">
                    <p className="text-xs font-bold text-gray-900">Choose Instant Payment Channel</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div
                        onClick={() => setSelectedRail("upi")}
                        className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer space-y-1.5 ${
                          selectedRail === "upi"
                            ? "border-[#0e623b] bg-emerald-50/30 shadow-2xs"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <QrCode size={18} className="text-gray-700" />
                          <div className={`w-3.5 h-3.5 rounded-full border-2 ${selectedRail === "upi" ? "border-[#0e623b] bg-[#0e623b]" : "border-gray-300"}`} />
                        </div>
                        <p className="font-bold text-xs text-gray-900">UPI Instant</p>
                        <span className="bg-emerald-100 text-[#0e623b] text-[9px] font-extrabold px-1.5 py-0.2 rounded uppercase">
                          FASTEST
                        </span>
                        <p className="text-[10px] text-gray-400">GPay, PhonePe, Paytm, BHIM</p>
                      </div>

                      <div
                        onClick={() => setSelectedRail("card")}
                        className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer space-y-1.5 ${
                          selectedRail === "card"
                            ? "border-[#0e623b] bg-emerald-50/30 shadow-2xs"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <CreditCard size={18} className="text-gray-700" />
                          <div className={`w-3.5 h-3.5 rounded-full border-2 ${selectedRail === "card" ? "border-[#0e623b] bg-[#0e623b]" : "border-gray-300"}`} />
                        </div>
                        <p className="font-bold text-xs text-gray-900">Credit / Debit</p>
                        <p className="text-[10px] text-gray-400">Visa, Mastercard, RuPay</p>
                      </div>

                      <div
                        onClick={() => setSelectedRail("netbanking")}
                        className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer space-y-1.5 ${
                          selectedRail === "netbanking"
                            ? "border-[#0e623b] bg-emerald-50/30 shadow-2xs"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <Building2 size={18} className="text-gray-700" />
                          <div className={`w-3.5 h-3.5 rounded-full border-2 ${selectedRail === "netbanking" ? "border-[#0e623b] bg-[#0e623b]" : "border-gray-300"}`} />
                        </div>
                        <p className="font-bold text-xs text-gray-900">Net Banking</p>
                        <p className="text-[10px] text-gray-400">50+ Major Indian Banks</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3 pt-2">
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setViewState("AUTHORIZING")}
                        className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0e623b] hover:bg-[#0a482b] text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
                      >
                        <RefreshCw size={15} />
                        <span>Retry Final Payment (₹2,594.00)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setViewState("AUTHORIZING")}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <span>Select Another Payment Mode</span>
                      </button>
                    </div>

                    <p className="text-center text-xs text-gray-500">
                      <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-700 font-semibold hover:underline inline-flex items-center gap-1"
                      >
                        <MessageCircle size={13} />
                        <span>Need help completing settlement? Contact Merchant Support via WhatsApp</span>
                      </a>
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3 flex items-center justify-between text-[11px] text-gray-400 font-medium">
                  <span>PCI-DSS Level 1 Compliant</span>
                  <span>256-Bit AES Bank Grade Encryption</span>
                  <span className="font-mono">AJUBAJU GATEWAY ENGINE v4.2</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 4. Global Footer */}
      <MerchantFooter />
    </div>
  );
}

export default function MerchantActivationPaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
          <div className="w-8 h-8 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ActivationPaymentContent />
    </Suspense>
  );
}
