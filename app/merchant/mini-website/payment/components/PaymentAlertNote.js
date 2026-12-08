"use client";

import React from "react";
import { Info } from "lucide-react";

/**
 * PaymentAlertNote Component
 * Highlights the commercial license note matching the design screenshot:
 * "Note: Template Commercial License fee (₹1,999 + GST = ₹2,594) will be billed separately after website creation and merchant domain publishing."
 */
export default function PaymentAlertNote({
  templateFee = 1999,
  templateGst = 595,
  templateTotal = 2594,
  currencySymbol = "₹",
  customText = null,
  className = "",
}) {
  return (
    <div
      className={`rounded-xl bg-[#f0f4f9] border border-blue-100/80 p-3.5 sm:p-4 text-xs text-gray-700 flex items-start gap-2.5 ${className}`}
    >
      <Info size={16} className="text-gray-500 shrink-0 mt-0.5" />
      <p className="leading-relaxed">
        {customText || (
          <>
            <span className="font-semibold text-gray-900">Note:</span> Template
            Commercial License fee ({currencySymbol}
            {templateFee.toLocaleString("en-IN")} + GST = {currencySymbol}
            {templateTotal.toLocaleString("en-IN")}) will be billed separately
            after website creation and merchant domain publishing.
          </>
        )}
      </p>
    </div>
  );
}
