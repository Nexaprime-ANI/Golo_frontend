"use client";

import React from "react";

/**
 * PriceDisplay Component
 * Consistent pricing representation across cards, summaries, and checkout.
 */
export default function PriceDisplay({
  price,
  formattedPrice,
  currency = "₹",
  period = "",
  className = "",
}) {
  const displayValue =
    formattedPrice ||
    (price !== undefined && price !== null
      ? `${currency}${Number(price).toLocaleString("en-IN")}`
      : "₹0");

  return (
    <div className={`text-right shrink-0 ${className}`}>
      <span className="text-[20px] sm:text-[22px] font-bold text-gray-900 tracking-tight">
        {displayValue}
      </span>
      {period && (
        <span className="text-[11px] font-normal text-gray-400 ml-1">
          {period}
        </span>
      )}
    </div>
  );
}

