"use client";

import React from "react";

/**
 * ItemizedFeeBreakdown Component
 * Displays the transparent fee breakdown matching the design screenshot:
 * - Merchant Setup & Processing Fee: ₹499.00
 * - GOLO Dedicated Subdomain (Annual): ₹199.00
 * - Applicable GST (18% - CGST 9% + SGST 9%): ₹126.00
 * - Total Amount (incl. 18% GST): ₹824.00
 *
 * Configurable via props for dynamic backend / currency support.
 */
export default function ItemizedFeeBreakdown({
  setupFee = 499.0,
  subdomainFee = 199.0,
  gstAmount = 126.0,
  totalAmount = 824.0,
  isOwnDomain = false,
  subdomainLabel = "GOLO Dedicated Subdomain (Annual)",
  currencySymbol = "₹",
  onTaxInvoiceReq,
  className = "",
}) {
  const formatPrice = (num) => {
    return `${currencySymbol}${Number(num).toFixed(2)}`;
  };

  return (
    <div
      className={`bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-4 ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight">
          Itemized Fee Breakdown
        </h3>
        <button
          type="button"
          onClick={() => {
            if (onTaxInvoiceReq) {
              onTaxInvoiceReq();
            } else {
              alert("Tax invoice will be generated and emailed upon successful payment.");
            }
          }}
          className="text-[11px] font-bold text-gray-400 hover:text-emerald-700 uppercase tracking-wider transition-colors cursor-pointer"
        >
          TAX INVOICE REQ
        </button>
      </div>

      {/* Breakdown Rows */}
      <div className="space-y-3 text-xs sm:text-sm">
        <div className="flex items-center justify-between text-gray-600">
          <span>Merchant Setup &amp; Processing Fee</span>
          <span className="font-semibold text-gray-900">
            {formatPrice(setupFee)}
          </span>
        </div>

        <div className="flex items-center justify-between text-gray-600">
          <span>
            {isOwnDomain ? "Custom Domain DNS Verification & Setup" : subdomainLabel}
          </span>
          <span className="font-semibold text-gray-900">
            {formatPrice(subdomainFee)}
          </span>
        </div>

        <div className="flex items-center justify-between text-gray-600">
          <span>Applicable GST (18% - CGST 9% + SGST 9%)</span>
          <span className="font-semibold text-gray-900">
            {formatPrice(gstAmount)}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200/80 pt-4">
        <div className="flex items-baseline justify-between">
          <div>
            <p className="text-sm sm:text-base font-bold text-gray-900">
              Total Amount (incl. 18% GST)
            </p>
            <p className="text-[11px] text-gray-400 mt-0.5">
              One-time verification fee
            </p>
          </div>
          <div className="text-right">
            <span className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
              {formatPrice(totalAmount)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
