"use client";

import React, { useState, useEffect } from "react";
import {
  Clock,
  Copy,
  Check,
  Shield,
  ShieldCheck,
  RefreshCw,
  Bell,
  CheckCircle2,
  Lock,
} from "lucide-react";

/**
 * Stage1AuthorizingView Component
 * Wireframe exact fidelity for media_1795334808554_b5afaadb.jpg
 * In-flight UPI/Bank authorization verification screen for ₹824 processing fee.
 */
export default function Stage1AuthorizingView({
  merchantName = "Mahalakshmi Chambers",
  category = "Retail",
  subdomain = "mahalakshmi.golo.store",
  vpa = "mahalakshmi@okaxis",
  orderRef = "ORD-2026-98142",
  amountFormatted = "₹824",
  onRefresh,
  onSimulateSuccess,
  onSimulateFail,
}) {
  const [copied, setCopied] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(36);
  const [syncPercent, setSyncPercent] = useState(69);

  // Live seconds ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `00:${s < 10 ? "0" : ""}${s}s`;
  };

  const handleCopy = () => {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(orderRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Top Header */}
      <div className="space-y-1">
        <p className="text-xs text-gray-500 font-medium">
          Merchant Onboarding / Fee Verification / Gateway Settlement
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          Processing Fee Payment
        </h1>
        <p className="text-xs sm:text-sm text-gray-500">
          Live authorization verification for merchant store activation and dedicated subdomain setup.
        </p>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Onboarding Progress (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 space-y-5">
            <div className="flex items-center justify-between pb-1 border-b border-gray-100">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                ONBOARDING PROGRESS
              </span>
              <span className="text-xs font-bold text-orange-600">
                Final Step
              </span>
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-900">Step 6 of 6</h3>
            </div>

            {/* Stepper list */}
            <div className="space-y-4 text-xs">
              {/* Step 1 */}
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 size={13} className="stroke-[3]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">1. Business &amp; Store Profile</p>
                  <p className="text-gray-400 text-[11px]">Basic store information and GST details</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 size={13} className="stroke-[3]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">2. Catalog &amp; Products Setup</p>
                  <p className="text-gray-400 text-[11px]">Initial category mapping and inventory</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 size={13} className="stroke-[3]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">3. Banking &amp; Settlement VPA</p>
                  <p className="text-gray-400 text-[11px]">{vpa} verified</p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 size={13} className="stroke-[3]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">4. QR Terminal Setup</p>
                  <p className="text-gray-400 text-[11px]">Static desk standee code generated</p>
                </div>
              </div>

              {/* Step 5 */}
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 size={13} className="stroke-[3]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">5. Subdomain Selection</p>
                  <p className="text-gray-400 text-[11px]">{subdomain} reserved</p>
                </div>
              </div>

              {/* Step 6: Active In-Flight Authorization */}
              <div className="flex items-start gap-3 bg-orange-50/70 p-2.5 rounded-xl border border-orange-200/80 -mx-1">
                <div className="w-5 h-5 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs animate-spin">
                  <RefreshCw size={12} className="stroke-[2.5]" />
                </div>
                <div>
                  <p className="font-bold text-orange-900">6. Processing Fee Payment</p>
                  <p className="text-orange-700 text-[11px]">Settlement authorization pending</p>
                </div>
              </div>
            </div>
          </div>

          {/* Instant Merchant Protection Box */}
          <div className="bg-[#f0f5ff] rounded-2xl border border-blue-100 p-4 flex items-start gap-3 text-xs text-blue-900">
            <ShieldCheck size={18} className="text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-blue-950">Instant Merchant Protection</p>
              <p className="text-blue-700/90 text-[11px] mt-0.5 leading-relaxed">
                If your UPI debit occurred but verification fails, refunds are auto-reversed within 2 hours.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Orange Banner & Verification Ledger (8 Cols) */}
        <div className="lg:col-span-8 space-y-5">
          {/* Top Orange Header Banner */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-6 sm:p-7 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center shrink-0 text-white font-bold text-sm">
                <RefreshCw size={22} className="animate-spin" />
              </div>
              <div>
                <span className="inline-block bg-white/20 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full backdrop-blur-xs mb-1">
                  ● Processing Fee Payment Pending
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  Verifying Bank Authorization
                </h2>
              </div>
            </div>

            <div className="text-left sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 border-white/20">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-white/80">
                ELAPSED TIME
              </p>
              <p className="text-xl sm:text-2xl font-mono font-bold">
                ⏱ {formatTimer(secondsElapsed)}
              </p>
            </div>
          </div>

          {/* 2-Card Summary Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Merchant Ref Card */}
            <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs space-y-3">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                MERCHANT TRANSACTION REF
              </p>
              <div className="flex items-center justify-between">
                <span className="text-lg sm:text-xl font-bold font-mono text-gray-900">
                  {orderRef}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                  title="Copy Reference"
                >
                  {copied ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                </button>
              </div>
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>Channel / VPA</span>
                <span className="font-semibold text-gray-900 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  UPI: {vpa}
                </span>
              </div>
            </div>

            {/* Payable Balance Card */}
            <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs space-y-3">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                PAYABLE BALANCE
              </p>
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-extrabold text-gray-950">
                  {amountFormatted}
                </span>
              </div>
              <div className="pt-2 border-t border-gray-100 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-emerald-800 font-semibold">
                  <span>⏳ NPCI Webhook Sync: {syncPercent}%</span>
                </div>
                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${syncPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Itemized Fee Breakdown Card */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                ITEMIZED FEE BREAKDOWN
              </h4>
              <span className="text-[11px] text-gray-400 font-semibold">
                CURRENCY IN INR (₹)
              </span>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between text-gray-600">
                <span>Merchant Setup &amp; Processing Fee</span>
                <span className="font-semibold text-gray-900">₹499.00</span>
              </div>
              <div className="flex items-center justify-between text-gray-600">
                <span>GOLO Dedicated Subdomain (Annual)</span>
                <span className="font-semibold text-gray-900">₹199.00</span>
              </div>
              <div className="flex items-center justify-between text-gray-600">
                <span>Applicable GST (18%)</span>
                <span className="font-semibold text-gray-900">₹126.00</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-3 flex items-center justify-between">
              <span className="font-bold text-gray-900 text-sm">Total Amount (incl. 18% GST)</span>
              <span className="font-extrabold text-gray-950 text-xl">₹824.00</span>
            </div>
          </div>

          {/* Awaiting Webhook Notification Box */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5 flex items-start gap-3.5 text-xs text-amber-900">
            <Bell size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-amber-950 text-sm">
                Awaiting Bank &amp; NPCI Settlement webhook
              </p>
              <p className="text-amber-800 leading-relaxed">
                Please do not close, navigate away, or refresh this page. UPI mandates usually confirm within 45 to 60 seconds. You will be redirected immediately upon settlement acknowledgement.
              </p>
            </div>
          </div>

          {/* Commercial license fee note */}
          <p className="text-xs text-gray-500 italic">
            ⓘ Note: Template Fee will be billed separately after website creation and merchant domain publishing.
          </p>

          {/* Bottom Action & Trust Row */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
              <span className="flex items-center gap-1">
                <Lock size={13} className="text-gray-400" />
                256-bit SSL Encrypted
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck size={14} className="text-gray-400" />
                PCI-DSS Level 1 &amp; RBI Compliant
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onRefresh}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0e623b] hover:bg-[#0a482b] text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
              >
                <RefreshCw size={14} />
                <span>Refresh Status</span>
              </button>
            </div>
          </div>

          {/* Test / Simulation Controls Bar (for evaluation and demo) */}
          <div className="bg-gray-100/70 rounded-xl p-3 border border-gray-200 text-xs text-gray-600 flex flex-wrap items-center justify-between gap-2">
            <span>Dev / Demo Simulator:</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onSimulateSuccess}
                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-[11px]"
              >
                Simulate Webhook Success (Paid)
              </button>
              <button
                type="button"
                onClick={onSimulateFail}
                className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold text-[11px]"
              >
                Simulate Timeout / Failure (504)
              </button>
            </div>
          </div>

          {/* Footer Bar */}
          <div className="border-t border-gray-200 pt-3 flex items-center justify-between text-[10px] text-gray-400 font-mono">
            <span>Acquiring Bank: Axis Bank UPI Gateway</span>
            <span>NODE_IN_BLR_04</span>
          </div>
        </div>
      </div>
    </div>
  );
}
