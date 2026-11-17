"use client";

import React from "react";
import { Star, Clock } from "lucide-react";

/**
 * MerchantStoreHeader Component
 * Renders the top merchant store profile summary strip shown in the reference screenshot:
 * - Initials avatar (MC)
 * - Store name ("Mahalakshmi Chembers")
 * - Status badge ("Open") & "Last updated 1 min ago"
 * - Star rating ("4.8 (128 reviews)")
 */
export default function MerchantStoreHeader({
  storeName = "Mahalakshmi Chembers",
  status = "Open",
  lastUpdated = "1 min ago",
  rating = 4.8,
  reviewsCount = 128,
  className = "",
}) {
  // Derive 2-letter initials
  const initials = storeName
    ? storeName
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "MC";

  return (
    <div className={`w-full bg-white border-b border-gray-100 ${className}`}>
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Avatar with Initials */}
          <div className="w-14 h-14 rounded-full border-2 border-[#ea580c] bg-white flex items-center justify-center shrink-0 shadow-xs">
            <span className="text-xl font-bold text-[#ea580c] tracking-tight">
              {initials}
            </span>
          </div>

          {/* Details */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-[21px] sm:text-[23px] font-bold text-gray-900 leading-tight">
                {storeName}
              </h2>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="inline-flex items-center bg-[#dcfce7] text-[#16a34a] font-semibold px-2 py-0.5 rounded-full text-[11px]">
                {status}
              </span>
              <div className="flex items-center gap-1 text-gray-500 font-normal">
                <Clock size={12} className="text-gray-400 mt-0.5" />
                <span>Last updated {lastUpdated}</span>
              </div>
            </div>

            {/* Ratings */}
            <div className="flex items-center gap-1.5 pt-0.5">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-[#f59e0b] text-[#f59e0b]"
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-gray-900">
                {rating}
              </span>
              <span className="text-xs text-gray-500 font-normal">
                ({reviewsCount} reviews)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

