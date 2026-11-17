"use client";

import React from "react";
import { renderTemplateGraphic } from "./PreviewGraphics";
import { Menu } from "lucide-react";

/**
 * TemplateWebsitePreview Component
 * Renders the accurate template website preview layout (Desktop and Mobile)
 * matching the visual structure in the reference screenshot.
 */
export default function TemplateWebsitePreview({ template, mode = "desktop" }) {
  if (!template) return null;

  const { theme, products = [], placeholders = [] } = template;
  const isMobile = mode === "mobile";

  return (
    <div
      className={`w-full bg-white select-none transition-all duration-300 ${
        isMobile ? "max-w-[340px] sm:max-w-[360px] mx-auto py-1" : ""
      }`}
    >
      {/* 1. WEBSITE HEADER / NAVIGATION BAR */}
      <div
        className={`${theme.navBg} ${theme.navText || "text-white"} ${
          isMobile ? "px-4 py-3" : "px-6 py-3.5"
        } flex items-center justify-between shrink-0 shadow-2xs`}
      >
        <span className="font-bold text-sm tracking-tight truncate max-w-[200px]">
          {theme.navTitle || template.storeName}
        </span>

        {isMobile ? (
          <Menu size={18} className="text-white/90" />
        ) : (
          <div className="flex items-center gap-6 text-xs font-medium text-white/90">
            {(theme.navLinks || ["Home", "Products", "About Us"]).map((link, idx) => (
              <span key={idx} className="hover:text-white transition-colors cursor-pointer">
                {link}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 2. HERO SHOWCASE SECTION */}
      <div className={`bg-white ${isMobile ? "p-4 space-y-4" : "p-6 sm:p-8 flex items-center gap-8"}`}>
        {/* Left Hero Graphic / Illustration Box */}
        <div
          className={`bg-[#eef8fa] rounded-2xl flex items-center justify-center shrink-0 border border-teal-100/50 shadow-2xs ${
            isMobile ? "w-full h-36" : "w-48 sm:w-56 h-36 sm:h-44"
          }`}
        >
          {renderTemplateGraphic(
            theme.heroIllustration || "stationery-main",
            isMobile ? "w-24 h-24" : "w-28 h-28 sm:w-36 sm:h-36"
          )}
        </div>

        {/* Right Hero Text & Action */}
        <div className={`space-y-2 flex-1 ${isMobile ? "text-center" : "text-left"}`}>
          <h1
            className={`font-serif font-bold tracking-tight leading-tight ${
              isMobile ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
            } ${theme.heroHeadlineColor || "text-gray-900"}`}
          >
            {theme.heroHeadline.split(theme.heroHeadlineItalic || "@@@")[0]}
            {theme.heroHeadlineItalic && (
              <span className="italic font-serif">{theme.heroHeadlineItalic}</span>
            )}
          </h1>

          <p
            className={`text-gray-500 leading-relaxed font-normal ${
              isMobile ? "text-[11.5px] max-w-xs mx-auto" : "text-xs sm:text-[13px] max-w-md"
            }`}
          >
            {theme.heroDescription}
          </p>

          <div className={`pt-1 ${isMobile ? "flex justify-center" : ""}`}>
            <button
              type="button"
              className={`${
                theme.heroBtnBg || "bg-[#ea580c]"
              } text-white font-semibold text-xs px-4 py-2 rounded-lg shadow-2xs transition-colors pointer-events-none`}
            >
              {theme.heroBtnText || "Learn About Our Products"}
            </button>
          </div>
        </div>
      </div>

      {/* 3. MIDDLE BANNER STRIP */}
      <div
        className={`${theme.bannerBg || "bg-[#e8f5f7]"} ${
          isMobile ? "px-4 py-3 text-center" : "px-6 sm:px-8 py-4 text-left"
        } border-y border-gray-100/70`}
      >
        <h3
          className={`font-serif font-bold text-sm tracking-tight ${
            theme.bannerTextColor || "text-[#0f766e]"
          }`}
        >
          {theme.bannerTitle || "Where Every Page Tells a Story"}
        </h3>
        <p
          className={`text-[11px] font-normal leading-relaxed mt-0.5 opacity-90 ${
            theme.bannerTextColor || "text-[#0f766e]"
          }`}
        >
          {theme.bannerSubtitle ||
            "Since 2012 we have supplied students, artists and offices with trusted stationery."}
        </p>
      </div>

      {/* 4. PRODUCTS / SHOWCASE GRID */}
      <div className={`p-4 sm:p-5 bg-white space-y-3`}>
        {/* Active Product Cards */}
        <div className={`grid ${isMobile ? "grid-cols-2 gap-2.5" : "grid-cols-3 gap-3.5"}`}>
          {products.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-xl border border-gray-100 shadow-2xs overflow-hidden flex flex-col justify-between hover:shadow-xs transition-shadow"
            >
              {/* Product Visual Box */}
              <div
                className={`${prod.cardBg || "bg-gray-50"} ${
                  isMobile ? "h-20" : "h-28"
                } flex items-center justify-center p-2.5 transition-transform hover:scale-[1.02]`}
              >
                {renderTemplateGraphic(prod.icon, isMobile ? "w-8 h-8" : "w-11 h-11")}
              </div>

              {/* Product Label & Price */}
              <div className="p-2.5 border-t border-gray-50 bg-white">
                <p className="text-xs font-bold text-gray-800 truncate leading-snug">
                  {prod.name}
                </p>
                <p className="text-xs font-extrabold text-gray-900 mt-0.5">
                  {prod.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle Pastel Bottom Placeholder Cards (matching screenshot row) */}
        {!isMobile && placeholders && placeholders.length > 0 && (
          <div className="grid grid-cols-3 gap-3.5 pt-1">
            {placeholders.map((bg, idx) => (
              <div
                key={idx}
                className={`${bg} h-12 rounded-xl border border-gray-100/60 transition-opacity hover:opacity-80`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

