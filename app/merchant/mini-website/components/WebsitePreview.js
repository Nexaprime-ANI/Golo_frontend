"use client";

import React from "react";

/**
 * Clean SVG Graphic Components for Browser Previews
 */
function StationeryGraphic({ className = "w-14 h-14" }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Background soft circle */}
      <circle cx="40" cy="40" r="36" fill="#ecfeff" />
      {/* Pencils sticking out */}
      <rect x="25" y="14" width="6" height="30" rx="2" fill="#06b6d4" transform="rotate(-15 25 14)" />
      <polygon points="25,12 28,6 31,12" fill="#0891b2" transform="rotate(-15 25 14)" />
      <rect x="36" y="10" width="6" height="32" rx="2" fill="#ec4899" />
      <polygon points="36,10 39,4 42,10" fill="#db2777" />
      <rect x="47" y="12" width="6" height="30" rx="2" fill="#22c55e" transform="rotate(15 47 12)" />
      <polygon points="47,12 50,6 53,12" fill="#16a34a" transform="rotate(15 47 12)" />
      <rect x="53" y="16" width="5" height="26" rx="2" fill="#f97316" transform="rotate(25 53 16)" />
      {/* Cup / Pen Stand */}
      <path d="M22 34 H58 L54 66 H26 Z" fill="#0284c7" />
      <path d="M24 38 H56 L53 64 H27 Z" fill="#0ea5e9" />
      <line x1="28" y1="44" x2="52" y2="44" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
      <line x1="29" y1="52" x2="51" y2="52" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CameraGraphic({ className = "w-14 h-14" }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Camera Body */}
      <rect x="14" y="24" width="52" height="36" rx="8" fill="#1e293b" />
      {/* Flash / Top Bump */}
      <path d="M26 24 L30 18 H50 L54 24 Z" fill="#334155" />
      <circle cx="34" cy="21" r="2" fill="#ef4444" />
      {/* Lens Rings */}
      <circle cx="40" cy="42" r="16" fill="#0f172a" />
      <circle cx="40" cy="42" r="12" fill="#1e293b" />
      <circle cx="40" cy="42" r="8" fill="#0ea5e9" />
      <circle cx="42" cy="40" r="3" fill="#38bdf8" />
      {/* Sensor Dot */}
      <circle cx="58" cy="30" r="2.5" fill="#22c55e" />
    </svg>
  );
}

function HouseGraphic({ className = "w-14 h-14" }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Soft background circle */}
      <circle cx="40" cy="40" r="36" fill="#ffedd5" />
      {/* Roof */}
      <polygon points="40,16 64,36 16,36" fill="#9a3412" />
      {/* Chimney */}
      <rect x="50" y="20" width="5" height="12" fill="#7c2d12" />
      {/* Body */}
      <rect x="22" y="36" width="36" height="26" fill="#c2410c" />
      {/* Door */}
      <rect x="35" y="46" width="10" height="16" rx="2" fill="#431407" />
      {/* Windows */}
      <rect x="26" y="40" width="6" height="6" rx="1" fill="#fed7aa" />
      <rect x="48" y="40" width="6" height="6" rx="1" fill="#fed7aa" />
    </svg>
  );
}

function CleaningGraphic({ className = "w-14 h-14" }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="40" cy="40" r="36" fill="#e0e7ff" />
      {/* Squeegee / Cleaning Blade */}
      <rect x="22" y="22" width="36" height="7" rx="3.5" fill="#4338ca" transform="rotate(-25 40 40)" />
      <rect x="24" y="29" width="32" height="4" rx="2" fill="#6366f1" transform="rotate(-25 40 40)" />
      {/* Handle */}
      <path d="M40 32 L40 58" stroke="#312e81" strokeWidth="6" strokeLinecap="round" transform="rotate(-25 40 40)" />
      {/* Sparkles */}
      <path d="M22 18 L24 22 L28 24 L24 26 L22 30 L20 26 L16 24 L20 22 Z" fill="#818cf8" />
      <path d="M60 48 L61 51 L64 52 L61 53 L60 56 L59 53 L56 52 L59 51 Z" fill="#a5b4fc" />
    </svg>
  );
}

function CoffeeGraphic({ className = "w-14 h-14" }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="40" cy="40" r="36" fill="#fef3c7" />
      {/* Steam curls */}
      <path d="M33 22 Q31 16 34 12" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M40 20 Q38 14 41 10" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M47 22 Q45 16 48 12" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Mug Body */}
      <path d="M24 28 H54 V46 C54 54 48 58 40 58 C32 58 26 54 26 46 Z" fill="#78350f" />
      {/* Mug Rim highlight */}
      <ellipse cx="39" cy="28" rx="15" ry="3.5" fill="#92400e" />
      {/* Mug Handle */}
      <path d="M52 32 C60 32 62 46 52 48" stroke="#78350f" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Saucer */}
      <ellipse cx="39" cy="62" rx="22" ry="3.5" fill="#d97706" />
    </svg>
  );
}

function BakeryGraphic({ className = "w-14 h-14" }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="40" cy="40" r="36" fill="#fef3c7" />
      {/* Bread Loaf */}
      <ellipse cx="40" cy="43" rx="25" ry="14" fill="#d97706" transform="rotate(-12 40 43)" />
      <ellipse cx="40" cy="41" rx="23" ry="12" fill="#f59e0b" transform="rotate(-12 40 43)" />
      {/* Score Cuts */}
      <path d="M28 36 Q31 43 33 46" stroke="#92400e" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M38 34 Q41 41 43 44" stroke="#92400e" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M48 32 Q51 39 53 42" stroke="#92400e" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Bottom 3-Card Strip appearing in each template preview
 */
function BottomMockupStrip() {
  return (
    <div className="grid grid-cols-3 gap-2 px-3 pb-3 mt-auto">
      {/* Mini Box 1: Pencils */}
      <div className="bg-[#f0fdfa] rounded-lg p-2 flex items-center justify-center border border-teal-100/60 shadow-xs h-11">
        <StationeryGraphic className="w-6 h-6" />
      </div>
      {/* Mini Box 2: Camera */}
      <div className="bg-[#f8fafc] rounded-lg p-2 flex items-center justify-center border border-slate-200/60 shadow-xs h-11">
        <CameraGraphic className="w-6 h-6" />
      </div>
      {/* Mini Box 3: House */}
      <div className="bg-[#f0fdf4] rounded-lg p-2 flex items-center justify-center border border-green-100/60 shadow-xs h-11">
        <HouseGraphic className="w-6 h-6" />
      </div>
    </div>
  );
}

/**
 * WebsitePreview Component
 * Renders the high-fidelity browser-style website mockup for each template.
 */
export default function WebsitePreview({ template }) {
  const { theme } = template;
  const isIconLeft = theme.iconPosition === "left";

  const renderGraphic = () => {
    switch (theme.iconType) {
      case "stationery":
        return <StationeryGraphic className="w-16 h-16 sm:w-20 sm:h-20" />;
      case "camera":
        return (
          <div className="bg-slate-100/80 p-3 rounded-2xl border border-slate-200/50">
            <CameraGraphic className="w-12 h-12 sm:w-16 sm:h-16" />
          </div>
        );
      case "house":
        return <HouseGraphic className="w-16 h-16 sm:w-20 sm:h-20" />;
      case "cleaning":
        return (
          <div className="bg-indigo-50/80 p-3 rounded-2xl border border-indigo-100">
            <CleaningGraphic className="w-12 h-12 sm:w-16 sm:h-16" />
          </div>
        );
      case "coffee":
        return <CoffeeGraphic className="w-16 h-16 sm:w-20 sm:h-20" />;
      case "bakery":
        return <BakeryGraphic className="w-16 h-16 sm:w-20 sm:h-20" />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-[#f8fafc] rounded-[18px] border border-gray-200/90 overflow-hidden shadow-xs flex flex-col min-h-[260px] sm:min-h-[290px] select-none">
      {/* Browser Top Window Bar */}
      <div className="h-7 bg-white border-b border-gray-200/70 px-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
        </div>
        <div className="flex items-center gap-1">
          <div className="w-7 h-1.5 bg-gray-200 rounded-full" />
          <div className="w-7 h-1.5 bg-gray-200 rounded-full" />
          <div className="w-7 h-1.5 bg-gray-200 rounded-full" />
        </div>
      </div>

      {/* Website Navigation Header */}
      <div className={`h-8 ${theme.navBg} px-3.5 flex items-center justify-between shrink-0`}>
        <span className={`text-[11px] font-bold tracking-tight ${theme.navTitleColor || "text-gray-900"}`}>
          {theme.navTitle}
        </span>
        <div className="flex items-center gap-2">
          {theme.badgeText && (
            <span className={`${theme.badgeBg} text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded tracking-wide`}>
              {theme.badgeText}
            </span>
          )}
          {theme.navLinks && (
            <div className={`hidden sm:flex items-center gap-2 text-[9px] font-medium ${theme.navLinksColor || "text-gray-500"}`}>
              {theme.navLinks.map((link, i) => (
                <span key={i}>{link}</span>
              ))}
            </div>
          )}
          {!theme.navLinks && <span className="text-[9px] text-white/80 font-medium">Us</span>}
        </div>
      </div>

      {/* Website Hero Section */}
      <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
        {/* Left Side (if graphic is on left) */}
        {isIconLeft && (
          <div className="shrink-0 flex items-center justify-center">
            {renderGraphic()}
          </div>
        )}

        {/* Text Content */}
        <div className={`space-y-1.5 flex-1 ${isIconLeft ? "text-left" : "text-left"}`}>
          <h3 className={`text-[15px] sm:text-[17px] font-extrabold leading-snug tracking-tight ${theme.headlineColor}`}>
            {theme.headline.split(theme.headlineItalic || "@@@")[0]}
            {theme.headlineItalic && (
              <span className="italic font-serif font-semibold">{theme.headlineItalic}</span>
            )}
          </h3>

          <div className="text-[8px] font-bold text-gray-400 uppercase tracking-wider">
            {theme.promiseTag}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-0.5 pb-1">
            <div>
              <p className="text-[9px] font-bold text-gray-800 leading-tight">{theme.feature1}</p>
              <p className="text-[7.5px] text-gray-400">{theme.feature1Sub}</p>
            </div>
            <div>
              <p className="text-[9px] font-bold text-gray-800 leading-tight">{theme.feature2}</p>
              <p className="text-[7.5px] text-gray-400">{theme.feature2Sub}</p>
            </div>
          </div>

          <div>
            <button className={`${theme.btnBg} text-white text-[8px] font-bold px-3 py-1 rounded shadow-xs tracking-tight pointer-events-none`}>
              {theme.btnText}
            </button>
          </div>
        </div>

        {/* Right Side (if graphic is on right) */}
        {!isIconLeft && (
          <div className="shrink-0 flex items-center justify-center">
            {renderGraphic()}
          </div>
        )}
      </div>

      {/* Bottom Mockup Mini Strip */}
      <BottomMockupStrip />
    </div>
  );
}

