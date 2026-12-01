"use client";

import React from "react";
import { AlertCircle, RefreshCw, X } from "lucide-react";

/**
 * PaymentFailureAlert Component
 * Displays an intuitive error alert when a payment attempt fails or is declined by the gateway,
 * allowing the merchant to retry immediately while keeping all inputs intact.
 */
export default function PaymentFailureAlert({
  errorMessage = "Payment could not be completed. Your bank declined the transaction or the UPI request timed out.",
  onRetry,
  onDismiss,
  className = "",
}) {
  return (
    <div
      className={`rounded-2xl border border-red-200 bg-red-50/90 p-4 sm:p-5 shadow-2xs text-red-900 transition-all duration-200 ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5 text-red-600">
          <AlertCircle size={20} className="stroke-[2.5]" />
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-sm sm:text-base text-red-900">
            Payment Transaction Failed
          </h4>
          <p className="text-xs sm:text-sm text-red-700 mt-1 leading-relaxed">
            {errorMessage}
          </p>
          <p className="text-xs text-red-600/90 mt-1">
            No money was deducted. Your business website draft and subdomain reservation remain completely safe.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-4">
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs font-bold transition-colors shadow-2xs cursor-pointer"
              >
                <RefreshCw size={13} />
                <span>Retry Payment</span>
              </button>
            )}
            <span className="text-xs text-red-700">
              You can also choose another payment mode above.
            </span>
          </div>
        </div>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="text-red-400 hover:text-red-600 p-1 rounded-md transition-colors"
            title="Dismiss error"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
