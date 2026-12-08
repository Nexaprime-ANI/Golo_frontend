"use client";

import React from "react";

/**
 * High-fidelity vector illustrations matching the reference template previews.
 */

export function StationeryHandGraphic({ className = "w-28 h-28" }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Pencils rising up */}
      <rect x="52" y="22" width="10" height="55" rx="3" fill="#ef4444" />
      <polygon points="52,22 57,12 62,22" fill="#dc2626" />
      <rect x="68" y="14" width="10" height="63" rx="3" fill="#eab308" />
      <polygon points="68,14 73,4 78,14" fill="#ca8a04" />
      <rect x="84" y="26" width="10" height="51" rx="3" fill="#22c55e" />
      <polygon points="84,26 89,16 94,26" fill="#16a34a" />
      <rect x="100" y="34" width="10" height="43" rx="3" fill="#3b82f6" />
      <polygon points="100,34 105,24 110,34" fill="#2563eb" />
      {/* Hand / Pen Cup Body */}
      <path
        d="M44 56 C44 50 49 46 55 46 C61 46 66 50 66 56 V68 H74 V52 C74 46 79 42 85 42 C91 42 96 46 96 52 V68 H102 V60 C102 54 107 50 113 50 C119 50 124 54 124 60 V92 C124 116 104 136 80 136 C56 136 44 116 44 92 Z"
        fill="#0e7490"
      />
      {/* Inner palm accent */}
      <path d="M54 74 H114 V92 C114 110 99 126 84 126 C69 126 54 110 54 92 Z" fill="#0891b2" />
    </svg>
  );
}

export function PencilCupProductGraphic({ className = "w-10 h-10" }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="26" y="14" width="5" height="30" rx="1.5" fill="#ef4444" />
      <rect x="35" y="10" width="5" height="34" rx="1.5" fill="#eab308" />
      <rect x="44" y="16" width="5" height="28" rx="1.5" fill="#22c55e" />
      <rect x="52" y="20" width="5" height="24" rx="1.5" fill="#3b82f6" />
      <path d="M22 36 H58 L54 66 H26 Z" fill="#0891b2" />
      <path d="M25 40 H55 L52 64 H28 Z" fill="#0e7490" />
    </svg>
  );
}

export function NotebookProductGraphic({ className = "w-10 h-10" }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="22" y="12" width="36" height="52" rx="4" fill="#ffffff" stroke="#f59e0b" strokeWidth="3" />
      <line x1="30" y1="26" x2="50" y2="26" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="30" y1="36" x2="50" y2="36" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="30" y1="46" x2="44" y2="46" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="32" y="8" width="16" height="6" rx="2" fill="#d97706" />
    </svg>
  );
}

export function PaletteProductGraphic({ className = "w-10 h-10" }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Palette base */}
      <ellipse cx="40" cy="42" rx="24" ry="20" fill="#e2d2b8" />
      {/* Thumb hole */}
      <ellipse cx="52" cy="46" rx="4" ry="5" fill="#ffffff" />
      {/* Paint dots */}
      <circle cx="28" cy="34" r="3.5" fill="#ef4444" />
      <circle cx="38" cy="28" r="3.5" fill="#3b82f6" />
      <circle cx="48" cy="32" r="3.5" fill="#22c55e" />
      <circle cx="32" cy="48" r="3.5" fill="#eab308" />
    </svg>
  );
}

export function CameraHeroGraphic({ className = "w-24 h-24" }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="20" y="35" width="80" height="55" rx="12" fill="#1c2d27" />
      <path d="M40 35 L46 25 H74 L80 35 Z" fill="#2b443b" />
      <circle cx="50" cy="30" r="3" fill="#ef4444" />
      <circle cx="60" cy="62" r="22" fill="#0f172a" />
      <circle cx="60" cy="62" r="16" fill="#1c2d27" />
      <circle cx="60" cy="62" r="10" fill="#38bdf8" />
      <circle cx="86" cy="45" r="4" fill="#22c55e" />
    </svg>
  );
}

export function HouseHeroGraphic({ className = "w-24 h-24" }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <polygon points="60,20 100,55 20,55" fill="#832729" />
      <rect x="76" y="26" width="8" height="20" fill="#661c1d" />
      <rect x="30" y="55" width="60" height="45" fill="#a33b24" />
      <rect x="52" y="70" width="16" height="30" rx="3" fill="#ffffff" />
      <rect x="36" y="64" width="10" height="10" rx="2" fill="#fed7aa" />
      <rect x="74" y="64" width="10" height="10" rx="2" fill="#fed7aa" />
    </svg>
  );
}

export function CleaningHeroGraphic({ className = "w-24 h-24" }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="45" fill="#e0e7ff" />
      <rect x="36" y="36" width="48" height="10" rx="5" fill="#4338ca" transform="rotate(-20 60 60)" />
      <path d="M60 48 L60 84" stroke="#312e81" strokeWidth="8" strokeLinecap="round" transform="rotate(-20 60 60)" />
      <path d="M30 28 L33 34 L39 37 L33 40 L30 46 L27 40 L21 37 L27 34 Z" fill="#818cf8" />
      <path d="M88 72 L90 76 L94 78 L90 80 L88 84 L86 80 L82 78 L86 76 Z" fill="#6366f1" />
    </svg>
  );
}

export function CoffeeHeroGraphic({ className = "w-24 h-24" }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="45" fill="#fef3c7" />
      <path d="M48 28 Q44 20 48 14" stroke="#b45309" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M60 26 Q56 18 60 12" stroke="#b45309" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M72 28 Q68 20 72 14" stroke="#b45309" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M38 38 H82 V66 C82 78 72 84 60 84 C48 84 38 78 38 66 Z" fill="#78350f" />
      <path d="M78 44 C90 44 94 62 80 66" stroke="#78350f" strokeWidth="6" strokeLinecap="round" fill="none" />
      <ellipse cx="60" cy="90" rx="30" ry="5" fill="#d97706" />
    </svg>
  );
}

export function BakeryHeroGraphic({ className = "w-24 h-24" }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="45" fill="#fef3c7" />
      <ellipse cx="60" cy="65" rx="36" ry="20" fill="#d97706" transform="rotate(-10 60 65)" />
      <ellipse cx="60" cy="62" rx="33" ry="17" fill="#f59e0b" transform="rotate(-10 60 62)" />
      <path d="M44 54 Q48 64 51 68" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M58 51 Q62 61 65 65" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M72 48 Q76 58 79 62" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Resolver for template preview graphics.
 */
export function renderTemplateGraphic(graphicType, className) {
  switch (graphicType) {
    case "stationery-main":
      return <StationeryHandGraphic className={className || "w-28 h-28 sm:w-36 sm:h-36"} />;
    case "pencil-cup":
      return <PencilCupProductGraphic className={className || "w-10 h-10"} />;
    case "notebook":
      return <NotebookProductGraphic className={className || "w-10 h-10"} />;
    case "palette":
      return <PaletteProductGraphic className={className || "w-10 h-10"} />;
    case "camera-main":
    case "camera-lens":
    case "wedding-ring":
    case "studio-light":
      return <CameraHeroGraphic className={className || "w-20 h-20 sm:w-28 sm:h-28"} />;
    case "house-main":
    case "apartment":
    case "building":
    case "plot":
      return <HouseHeroGraphic className={className || "w-20 h-20 sm:w-28 sm:h-28"} />;
    case "cleaning-main":
    case "cleaning-spray":
    case "ac-repair":
    case "tools":
      return <CleaningHeroGraphic className={className || "w-20 h-20 sm:w-28 sm:h-28"} />;
    case "coffee-main":
    case "coffee-cup":
    case "toast":
    case "shake":
      return <CoffeeHeroGraphic className={className || "w-20 h-20 sm:w-28 sm:h-28"} />;
    case "bakery-main":
    case "bread":
    case "cake":
    case "croissant":
      return <BakeryHeroGraphic className={className || "w-20 h-20 sm:w-28 sm:h-28"} />;
    default:
      return <StationeryHandGraphic className={className || "w-24 h-24"} />;
  }
}

