"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import MerchantStoreHeader from "./MerchantStoreHeader.js";
import MerchantNavbar from "../../MerchantNavbar.js";
import MerchantFooter from "../../MerchantFooter.js";
import PageHeader from "./PageHeader.js";
import TemplateGrid from "./TemplateGrid.js";
import { useAuth } from "../../../context/AuthContext";
import { getMerchantProfile } from "../../../lib/api/merchant";
import { TEMPLATES_DATA } from "./templatesData.js";
import Link from "next/link";
import { ArrowRight, Clock, CheckCircle2 } from "lucide-react";

/**
 * MiniWebsiteLanding Component
 * Recreates the complete Merchant Mini Website landing page UI.
 * Integrates reusable components: MerchantNavbar, MerchantStoreHeader, PageHeader, TemplateGrid, TemplateCard, WebsitePreview, CategoryTags, PriceDisplay, ActionButton, MerchantFooter.
 */
export default function MiniWebsiteLanding() {
  const router = useRouter();
  const { user } = useAuth();
  const [merchantProfile, setMerchantProfile] = useState(null);
  const [hasActiveBuild, setHasActiveBuild] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isLocked = localStorage.getItem("mini_website_form_locked");
      if (isLocked === "true") setHasActiveBuild(true);
    }
  }, []);

  useEffect(() => {
    // Optionally load active merchant profile for real store name and stats
    if (user && (user.accountType === "merchant" || user.role === "merchant")) {
      getMerchantProfile()
        .then((res) => {
          if (res?.data) setMerchantProfile(res.data);
        })
        .catch(() => {});
    }
  }, [user]);

  const storeName =
    merchantProfile?.storeName ||
    merchantProfile?.shopName ||
    user?.storeName ||
    user?.shopName ||
    "Mahalakshmi Chembers";

  const rating = merchantProfile?.rating || 4.8;
  const reviewsCount = merchantProfile?.totalReviews || 128;

  const handleSelectTemplate = (template) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("selected_template_id", template.id);
        localStorage.setItem("selected_template", JSON.stringify(template));
      } catch (err) {}
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans flex flex-col justify-between selection:bg-orange-500 selection:text-white">
      {/* 1. Merchant Top Navbar */}
      <MerchantNavbar activeKey="dashboard" />

      {/* 2. Merchant Store Profile Header */}
      <MerchantStoreHeader
        storeName={storeName}
        status="Open"
        lastUpdated="1 min ago"
        rating={rating}
        reviewsCount={reviewsCount}
      />

      {/* 3. Main Showcase Section */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Active Build Status Banner if request is submitted */}
        {hasActiveBuild && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Clock size={18} className="animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                  ACTIVE BUILD IN PROGRESS
                </span>
                <p className="font-bold text-sm text-gray-900">
                  Your website request is being configured by our engineering team!
                </p>
              </div>
            </div>

            <Link
              href="/merchant/mini-website/status"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0e623b] hover:bg-[#0a482b] text-white text-xs font-bold transition-all shadow-sm shrink-0"
            >
              <span>Track Creation Progress</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        )}

        {/* Reusable Heading & Subtitle */}
        <PageHeader
          titleLine1="Your Business ,"
          titleLine2="Its Own Website ."
          subtitle="Choose a template, customize it, and get a professional website for your store."
        />

        {/* Reusable Template Grid with 6 Browser Mockup Cards */}
        <TemplateGrid
          templates={TEMPLATES_DATA}
          onSelectTemplate={handleSelectTemplate}
        />
      </main>

      {/* 4. Merchant Footer */}
      <MerchantFooter />
    </div>
  );
}

