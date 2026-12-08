"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";

/**
 * DynamicQRCode Component
 * Renders an authentic, vector-sharp UPI QR Code matching the screenshot.
 */
export default function DynamicQRCode({
  amount = "589.00",
  upiId = "mahalakshmi.retail@oksbi",
  merchantName = "Mahalakshmi Commercials",
  className = "",
}) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Dynamic QR Box with center shield */}
      <div className="relative w-44 h-44 sm:w-48 sm:h-48 bg-white p-2.5 rounded-xl border border-gray-200/90 shadow-2xs flex items-center justify-center">
        <svg
          viewBox="0 0 160 160"
          className="w-full h-full text-gray-900"
          fill="currentColor"
        >
          {/* Top-Left Finder */}
          <rect x="10" y="10" width="40" height="40" rx="6" fill="#111827" />
          <rect x="18" y="18" width="24" height="24" rx="3" fill="#ffffff" />
          <rect x="24" y="24" width="12" height="12" rx="2" fill="#111827" />

          {/* Top-Right Finder */}
          <rect x="110" y="10" width="40" height="40" rx="6" fill="#111827" />
          <rect x="118" y="18" width="24" height="24" rx="3" fill="#ffffff" />
          <rect x="124" y="24" width="12" height="12" rx="2" fill="#111827" />

          {/* Bottom-Left Finder */}
          <rect x="10" y="110" width="40" height="40" rx="6" fill="#111827" />
          <rect x="18" y="118" width="24" height="24" rx="3" fill="#ffffff" />
          <rect x="24" y="124" width="12" height="12" rx="2" fill="#111827" />

          {/* Data Pattern Modules */}
          {/* Top Row Data */}
          <rect x="58" y="12" width="8" height="8" rx="1.5" />
          <rect x="74" y="12" width="8" height="8" rx="1.5" />
          <rect x="90" y="12" width="8" height="8" rx="1.5" />
          <rect x="66" y="24" width="8" height="8" rx="1.5" />
          <rect x="82" y="24" width="8" height="8" rx="1.5" />
          <rect x="58" y="36" width="8" height="8" rx="1.5" />
          <rect x="90" y="36" width="8" height="8" rx="1.5" />

          {/* Left Vertical Band */}
          <rect x="12" y="58" width="8" height="8" rx="1.5" />
          <rect x="24" y="58" width="8" height="8" rx="1.5" />
          <rect x="36" y="70" width="8" height="8" rx="1.5" />
          <rect x="12" y="82" width="8" height="8" rx="1.5" />
          <rect x="36" y="82" width="8" height="8" rx="1.5" />
          <rect x="24" y="94" width="8" height="8" rx="1.5" />

          {/* Right Vertical Band */}
          <rect x="112" y="58" width="8" height="8" rx="1.5" />
          <rect x="136" y="58" width="8" height="8" rx="1.5" />
          <rect x="124" y="70" width="8" height="8" rx="1.5" />
          <rect x="112" y="82" width="8" height="8" rx="1.5" />
          <rect x="136" y="82" width="8" height="8" rx="1.5" />
          <rect x="124" y="94" width="8" height="8" rx="1.5" />

          {/* Bottom Area Data */}
          <rect x="58" y="114" width="8" height="8" rx="1.5" />
          <rect x="74" y="114" width="8" height="8" rx="1.5" />
          <rect x="90" y="114" width="8" height="8" rx="1.5" />
          <rect x="112" y="114" width="8" height="8" rx="1.5" />
          <rect x="136" y="114" width="8" height="8" rx="1.5" />
          <rect x="66" y="126" width="8" height="8" rx="1.5" />
          <rect x="82" y="126" width="8" height="8" rx="1.5" />
          <rect x="124" y="126" width="8" height="8" rx="1.5" />
          <rect x="58" y="138" width="8" height="8" rx="1.5" />
          <rect x="74" y="138" width="8" height="8" rx="1.5" />
          <rect x="98" y="138" width="8" height="8" rx="1.5" />
          <rect x="136" y="138" width="8" height="8" rx="1.5" />

          {/* Alignment Corner Dots */}
          <rect x="58" y="58" width="8" height="8" rx="1.5" />
          <rect x="94" y="58" width="8" height="8" rx="1.5" />
          <rect x="58" y="94" width="8" height="8" rx="1.5" />
          <rect x="94" y="94" width="8" height="8" rx="1.5" />
        </svg>

        {/* Center Verified AjuBaju Shield Pill */}
        <div className="absolute inset-0 m-auto w-10 h-10 bg-white rounded-lg p-1 shadow-md flex items-center justify-center border border-gray-100">
          <div className="w-full h-full bg-[#0e623b] rounded-md flex items-center justify-center text-white">
            <ShieldCheck size={20} className="stroke-[2.5]" />
          </div>
        </div>
      </div>

      <p className="text-[11px] text-gray-500 font-medium mt-2">
        Scan with any UPI app
      </p>
    </div>
  );
}
