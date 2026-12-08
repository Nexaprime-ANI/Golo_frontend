"use client";

import React from "react";
import { CheckCircle2, CreditCard, Shield, HelpCircle } from "lucide-react";
import Link from "next/link";

/**
 * OnboardingProgressSidebar Component
 * Renders the vertical 6-step progress card matching the design screenshot.
 */
export default function OnboardingProgressSidebar({
  merchantName = "Mahalakshmi Chambers",
  category = "Retail",
  productsCount = 6,
  subdomain = "ajubaju.co.in/mahalakshmi",
  vpa = "mahalakshmi.retail@oksbi",
  amountFormatted = "₹589.00",
  className = "",
}) {
  const steps = [
    {
      id: 1,
      title: "Business & Store Profile",
      desc: `${merchantName} (${category})`,
      completed: true,
    },
    {
      id: 2,
      title: "Catalog & Products Setup",
      desc: `${productsCount} Products loaded & mapped`,
      completed: true,
    },
    {
      id: 3,
      title: "Banking & Settlement VPA",
      desc: `SBI · ${vpa}`,
      completed: true,
    },
    {
      id: 4,
      title: "QR Terminal Setup",
      desc: "Desk stand & Soundbox paired",
      completed: true,
    },
    {
      id: 5,
      title: "Subdomain Selection",
      desc: subdomain,
      completed: true,
    },
    {
      id: 6,
      title: "Choose Payment Method",
      desc: `Initial processing fee (${amountFormatted})`,
      completed: false,
      active: true,
    },
  ];

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Onboarding Progress Card */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between pb-1 border-b border-gray-100">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            ONBOARDING PROGRESS
          </span>
          <span className="bg-emerald-50 text-emerald-800 font-semibold px-2 py-0.5 rounded text-[11px]">
            Step 6 of 6
          </span>
        </div>

        {/* Steps List */}
        <div className="space-y-4">
          {steps.map((step) => {
            if (step.completed) {
              return (
                <div key={step.id} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <CheckCircle2 size={13} className="stroke-[3]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-gray-900 leading-tight">
                      {step.title}
                    </p>
                    <p className="text-[11px] text-gray-400 truncate mt-0.5">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            }

            // Active Step (Step 6)
            return (
              <div
                key={step.id}
                className="flex items-start gap-3 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100/80 -mx-1"
              >
                <div className="w-5 h-5 rounded-full bg-[#0e623b] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <CreditCard size={11} className="stroke-[2.5]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-900 leading-tight">
                    {step.title}
                  </p>
                  <p className="text-[11px] text-[#0e623b] font-medium truncate mt-0.5">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Protection Note */}
        <div className="border-t border-gray-100 pt-4 flex items-start gap-2.5 text-[11px] text-gray-500 leading-relaxed">
          <Shield size={14} className="text-[#0e623b] shrink-0 mt-0.5" />
          <span>
            <strong>Instant Merchant Protection:</strong> 100% secure payment gateway with automated verification.
          </span>
        </div>
      </div>

      {/* Support / FAQ Links */}
      <div className="flex items-center justify-center gap-3 text-xs text-gray-400">
        <Link href="/help-center" className="hover:text-gray-600 transition-colors">
          Support
        </Link>
        <span>·</span>
        <Link href="/terms" className="hover:text-gray-600 transition-colors">
          Refund Policy
        </Link>
        <span>·</span>
        <Link href="/faqs" className="hover:text-gray-600 transition-colors">
          Payment FAQs
        </Link>
      </div>
    </div>
  );
}
