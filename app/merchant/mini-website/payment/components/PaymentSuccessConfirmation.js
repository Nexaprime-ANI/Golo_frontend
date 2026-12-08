"use client";

import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  FileText,
  ArrowRight,
  ShieldCheck,
  ExternalLink,
  Store,
  Clock,
  Printer,
  Download,
} from "lucide-react";

/**
 * PaymentSuccessConfirmation Component
 * Renders the formal confirmation receipt and onboarding tracker transition view
 * when payment succeeds, indicating the request is locked and handed over to CUSTOMER_SUPPORT_REVIEW.
 */
export default function PaymentSuccessConfirmation({
  transactionId = "AJU-TXN-84920",
  utrNumber = "UTR-928103847291",
  amountFormatted = "₹589.00",
  storeName = "Mahalakshmi Chambers",
  subdomain = "ajubaju.co.in/mahalakshmi",
  templateName = "Stationery & Gifts",
  paymentMode = "UPI Instant",
  onDownloadInvoice,
  onViewTracker,
  className = "",
}) {
  const currentDate = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Success Hero Header */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 sm:p-8 text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 size={36} className="stroke-[2.5]" />
        </div>
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100/80 px-3 py-1 rounded-full">
            TRANSACTION CONFIRMED
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 mt-2">
            Payment of {amountFormatted} Successful!
          </h2>
          <p className="text-sm text-gray-600 max-w-lg mx-auto mt-1">
            Your mini website creation request has been registered and is now under{" "}
            <span className="font-semibold text-gray-900">
              Customer Support Review
            </span>
            .
          </p>
        </div>
      </div>

      {/* Invoice & Order Details Receipt Card */}
      <div className="bg-white rounded-3xl border border-gray-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
          <div>
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
              RECEIPT / TAX INVOICE DRAFT
            </span>
            <h3 className="text-lg font-bold text-gray-900 mt-0.5">
              Transaction #{transactionId}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") window.print();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 transition-colors cursor-pointer"
            >
              <Printer size={13} />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (onDownloadInvoice) onDownloadInvoice();
                else alert("Downloading Tax Invoice PDF...");
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-xs font-semibold text-white transition-colors cursor-pointer shadow-2xs"
            >
              <Download size={13} />
              <span>Download Invoice</span>
            </button>
          </div>
        </div>

        {/* 2-Column Summary Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="space-y-2 bg-gray-50/70 p-4 rounded-2xl border border-gray-100">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Store &amp; Setup Details
            </p>
            <div className="flex justify-between text-gray-600">
              <span>Store Name:</span>
              <span className="font-bold text-gray-900">{storeName}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Domain / Address:</span>
              <span className="font-bold text-emerald-800">{subdomain}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Selected Template:</span>
              <span className="font-semibold text-gray-900">{templateName}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Form Edits:</span>
              <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                <span>Locked for Review</span>
              </span>
            </div>
          </div>

          <div className="space-y-2 bg-gray-50/70 p-4 rounded-2xl border border-gray-100">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Payment &amp; Settlement Info
            </p>
            <div className="flex justify-between text-gray-600">
              <span>Payment Mode:</span>
              <span className="font-bold text-gray-900">{paymentMode}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Bank UTR:</span>
              <span className="font-mono text-gray-800">{utrNumber}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Date &amp; Time:</span>
              <span className="text-gray-800">{currentDate}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Total Paid (incl. GST):</span>
              <span className="font-extrabold text-[#0e623b]">
                {amountFormatted}
              </span>
            </div>
          </div>
        </div>

        {/* Request Tracker Progression */}
        <div className="pt-2">
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
            Onboarding &amp; Fulfillment Tracker
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {/* Step 1 */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
              <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-1">
                <CheckCircle2 size={12} />
              </div>
              <p className="text-xs font-bold text-emerald-950">1. Payment Cleared</p>
              <p className="text-[10px] text-emerald-700 mt-0.5">Completed</p>
            </div>

            {/* Step 2 - Active */}
            <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-3 text-center shadow-2xs">
              <div className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center mx-auto mb-1 animate-pulse">
                <Clock size={12} />
              </div>
              <p className="text-xs font-bold text-amber-950">2. Support Review</p>
              <p className="text-[10px] text-amber-700 font-semibold mt-0.5">In Progress (24h)</p>
            </div>

            {/* Step 3 */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-center opacity-70">
              <div className="w-5 h-5 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center mx-auto mb-1">
                <span className="text-[10px] font-bold">3</span>
              </div>
              <p className="text-xs font-semibold text-gray-700">3. DNS &amp; SSL</p>
              <p className="text-[10px] text-gray-400 mt-0.5">Pending</p>
            </div>

            {/* Step 4 */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-center opacity-70">
              <div className="w-5 h-5 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center mx-auto mb-1">
                <span className="text-[10px] font-bold">4</span>
              </div>
              <p className="text-xs font-semibold text-gray-700">4. Website Live</p>
              <p className="text-[10px] text-gray-400 mt-0.5">Pending</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-gray-100">
          <Link
            href="/merchant/mini-website"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs sm:text-sm font-semibold transition-colors"
          >
            <Store size={15} />
            <span>Go to Mini Website Dashboard</span>
          </Link>

          <Link
            href="/merchant/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0e623b] hover:bg-[#09472a] text-white text-xs sm:text-sm font-bold transition-all shadow-sm"
          >
            <span>View Merchant Console</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
