"use client";

import React from "react";
import { Lock, ShieldCheck, CheckCircle2, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

/**
 * PaymentActionFooter Component
 * Renders the Back to Preview and Pay Securely buttons along with regulatory trust badges.
 */
export default function PaymentActionFooter({
  amountFormatted = "₹589.00",
  onBack,
  onPay,
  isProcessing = false,
  isDisabled = false,
  className = "",
}) {
  return (
    <div className={`space-y-6 pt-2 ${className}`}>
      {/* Action Buttons Row */}
      <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          disabled={isProcessing}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-300/90 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-700 text-sm font-semibold transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed shadow-2xs"
        >
          <ArrowLeft size={16} />
          <span>Back to Website Preview</span>
        </button>

        {/* Pay Button */}
        <button
          type="button"
          onClick={onPay}
          disabled={isProcessing || isDisabled}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#0e623b] hover:bg-[#09472a] active:bg-[#073620] text-white text-sm sm:text-base font-bold shadow-md hover:shadow-lg transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <>
              <Loader2 size={18} className="animate-spin text-white" />
              <span>Processing Payment...</span>
            </>
          ) : (
            <>
              <span>Pay {amountFormatted} Securely</span>
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-1 text-[11px] sm:text-xs text-gray-500 font-medium">
        <div className="inline-flex items-center gap-1.5">
          <Lock size={13} className="text-gray-400" />
          <span>256-bit SSL Encrypted</span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <ShieldCheck size={14} className="text-gray-400" />
          <span>PCI-DSS Level 1 &amp; RBI Compliant</span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <CheckCircle2 size={13} className="text-emerald-600" />
          <span>Instant Activation Guarantee</span>
        </div>
      </div>
    </div>
  );
}
