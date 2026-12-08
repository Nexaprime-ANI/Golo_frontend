"use client";

import React from "react";

/**
 * PageHeader Component
 * Renders the prominent centered heading and subtitle section for the Mini Website showcase.
 * Reusable across landing, template showcase, and onboarding flows.
 */
export default function PageHeader({
  titleLine1 = "Your Business ,",
  titleLine2 = "Its Own Website .",
  subtitle = "Choose a template, customize it, and get a professional website for your store.",
  className = "",
}) {
  return (
    <div className={`text-center pt-8 pb-10 px-4 ${className}`}>
      <h1 className="text-4xl sm:text-5xl md:text-[54px] font-extrabold tracking-tight leading-[1.15] text-[#111827]">
        {titleLine1} <br className="hidden sm:inline" />
        <span className="text-[#f95700]">{titleLine2}</span>
      </h1>
      {subtitle && (
        <p className="mt-4 text-[15px] sm:text-[16px] text-gray-500 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

