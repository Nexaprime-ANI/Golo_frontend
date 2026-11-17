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

/**
 * MiniWebsiteLanding Component
 * Recreates the complete Merchant Mini Website landing page UI.
 * Integrates reusable components: MerchantNavbar, MerchantStoreHeader, PageHeader, TemplateGrid, TemplateCard, WebsitePreview, CategoryTags, PriceDisplay, ActionButton, MerchantFooter.
 */
export default function MiniWebsiteLanding() {
  const router = useRouter();
  const { user } = useAuth();
  const [merchantProfile, setMerchantProfile] = useState(null);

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

