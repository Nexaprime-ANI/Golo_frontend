"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ShieldCheck,
  FileText,
  Download,
  ArrowRight,
  Rocket,
  Lock,
  Headphones,
  Clock,
  Sparkles,
} from "lucide-react";

/**
 * Stage1SuccessView Component
 * Wireframe exact fidelity for media_1795334829723_5afdcf28.jpg
 * Screen shown upon successful processing fee payment (Queue position #04).
 */
export default function Stage1SuccessView({
  requestId = "REQ-GOLO-84920",
  transactionId = "TXN_884920194820",
  dateFormatted = "14 May 2026, 03:45 PM",
  invoiceNumber = "INV-2026-9021",
  queuePosition = "#04",
  onDownloadReceipt,
  onTrackProgress,
}) {
  const router = useRouter();

  const handleTrack = () => {
    if (onTrackProgress) {
      onTrackProgress();
    } else {
      router.push("/merchant/mini-website/status");
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Top Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium">
        <Link href="/merchant" className="hover:text-gray-900 transition-colors">
          Overview
        </Link>
        <span>&gt;</span>
        <span className="hover:text-gray-900 transition-colors">Upgrade</span>
        <span>&gt;</span>
        <span className="text-gray-900 font-bold">Mini Website Request</span>
      </nav>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Application Status (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 space-y-5">
            <div className="flex items-center justify-between pb-1 border-b border-gray-100">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                APPLICATION STATUS
              </span>
              <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 size={13} className="stroke-[3]" />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-900">
                Step 6 of 6 · Completed
              </h3>
            </div>

            {/* Steps list */}
            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 size={13} className="stroke-[3]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Store Details</p>
                  <p className="text-gray-400 text-[11px]">Verified &amp; Submitted</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 size={13} className="stroke-[3]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Catalog Configuration</p>
                  <p className="text-gray-400 text-[11px]">Ready for Ingestion</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 size={13} className="stroke-[3]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Domain &amp; Branding</p>
                  <p className="text-gray-400 text-[11px]">Subdomain Reserved</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 size={13} className="stroke-[3]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Contact &amp; Social Links</p>
                  <p className="text-gray-400 text-[11px]">Configured</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 size={13} className="stroke-[3]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Review &amp; Acceptance</p>
                  <p className="text-gray-400 text-[11px]">Terms Agreed</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CheckCircle2 size={13} className="stroke-[3]" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Payment &amp; Submission</p>
                  <p className="text-gray-400 text-[11px]">Successfully Settled</p>
                </div>
              </div>
            </div>
          </div>

          {/* Official Tax Invoice Box */}
          <div className="bg-[#f0f5ff] rounded-2xl border border-blue-100 p-4 flex items-start gap-3 text-xs text-blue-900">
            <ShieldCheck size={18} className="text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-blue-950">Official Tax Invoice Issued</p>
              <p className="text-blue-700/90 text-[11px] mt-0.5">
                Invoice #{invoiceNumber} emailed
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Hero & Queue Confirmation (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Hero Section */}
          <div className="text-center space-y-3 py-2">
            <div className="relative inline-block mx-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg">
                <CheckCircle2 size={36} className="stroke-[2.5]" />
              </div>
              <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs shadow-xs">
                ⚡
              </span>
            </div>

            <div>
              <span className="inline-block bg-emerald-50 text-emerald-800 text-[11px] font-bold px-3 py-0.5 rounded-full border border-emerald-200">
                ● MERCHANT WORKSPACE · REQUEST CONFIRMED
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight mt-2">
                Processing Payment Successful! Website Request Submitted
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto mt-1">
                Your website request has been successfully queued for creation by our engineering team.
              </p>
            </div>
          </div>

          {/* 2-Column Details Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Left Card: Payment Summary */}
            <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-gray-500" />
                  <h4 className="text-sm font-bold text-gray-900">Payment Summary</h4>
                </div>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-extrabold rounded uppercase tracking-wider">
                  SETTLED
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Request ID</span>
                  <span className="font-mono font-bold text-gray-900">{requestId}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Transaction ID</span>
                  <span className="font-mono text-gray-700">{transactionId}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Date &amp; Time</span>
                  <span className="text-gray-700">{dateFormatted}</span>
                </div>
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <span>Processing Fee Paid</span>
                    <span className="bg-red-50 text-red-700 text-[9px] font-extrabold px-1.5 py-0.2 rounded uppercase">
                      NON-REFUNDABLE
                    </span>
                  </div>
                  <span className="font-semibold text-gray-900">₹499.00</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GOLO Subdomain Charge Paid</span>
                  <span className="font-semibold text-gray-900">₹199.00</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST (18%)</span>
                  <span className="font-semibold text-gray-900">₹126.00</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs font-bold text-gray-900">Total Settled</span>
                    <p className="text-[10px] text-gray-400">Paid via Net Banking · Auto-reconciled</p>
                  </div>
                  <span className="text-2xl font-extrabold text-[#0e623b]">₹824.00</span>
                </div>
              </div>
            </div>

            {/* Right Card: What happens next? */}
            <div className="bg-[#f0f5ff]/70 rounded-2xl border border-blue-100 p-5 shadow-2xs space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 pb-2">
                  <div className="w-6 h-6 rounded-lg bg-orange-500 text-white flex items-center justify-center">
                    <Rocket size={13} />
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">What happens next?</h4>
                </div>

                <p className="text-[11px] text-gray-600 leading-relaxed mb-3">
                  Our design &amp; catalog team is configuring your Mini Website. Once built, verify the live preview and pay the Template Fee (₹1,999) to activate your domain.
                </p>

                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Store Setup &amp; Ingestion</p>
                      <p className="text-[11px] text-gray-500">Underway (Est. 4-6 hrs)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">Interactive Live Preview</p>
                      <p className="text-[11px] text-gray-500">Verify brand &amp; checkout</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">Template Fee &amp; Go-Live</p>
                      <p className="text-[11px] text-gray-500">₹1,999 one-time activation</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Queue Position Box */}
              <div className="relative rounded-xl overflow-hidden bg-gray-900 text-white p-3.5 shadow-sm mt-3">
                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      QUEUE POSITION
                    </span>
                    <p className="text-sm font-extrabold text-white">
                      {queuePosition} · High Priority Build
                    </p>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-600/90 text-white text-[10px] font-bold rounded">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                if (onDownloadReceipt) onDownloadReceipt();
                else alert("Downloading official payment receipt...");
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-2xs"
            >
              <Download size={14} />
              <span>Download Processing Receipt (PDF)</span>
            </button>

            <button
              type="button"
              onClick={handleTrack}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#0e623b] hover:bg-[#0a482b] text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
            >
              <span>Track Creation Progress</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="border-t border-gray-100 pt-4 flex flex-wrap items-center justify-center gap-6 text-[11px] text-gray-400 font-medium">
            <span className="flex items-center gap-1.5">
              <Lock size={12} />
              256-Bit Encrypted Settlement
            </span>
            <span className="flex items-center gap-1.5">
              <Headphones size={13} />
              24/7 Merchant Helpdesk
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} />
              Standard SLA: 24 Hours Max
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
