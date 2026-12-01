"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * ActionButton Component
 * Renders consistent interactive actions (links, triggers, buttons) for template cards and selection.
 */
export default function ActionButton({
  label = "Preview Template",
  href,
  onClick,
  variant = "link",
  icon = true,
  className = "",
  disabled = false,
}) {
  const content = (
    <>
      <span>{label}</span>
      {icon && <ChevronRight size={14} className="stroke-[2.5] transition-transform group-hover:translate-x-0.5" />}
    </>
  );

  if (variant === "button") {
    const baseBtnClasses =
      "inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-semibold text-xs transition-all duration-200 cursor-pointer";
    if (href && !disabled) {
      return (
        <Link href={href} className={`${baseBtnClasses} bg-[#15803d] text-white hover:bg-[#166534] shadow-sm ${className}`}>
          {content}
        </Link>
      );
    }
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${baseBtnClasses} bg-[#15803d] text-white hover:bg-[#166534] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      >
        {content}
      </button>
    );
  }

  // Default "link" variant matching reference screenshot ("Preview Template ›")
  const linkClasses = `group inline-flex items-center gap-0.5 text-[13px] font-semibold text-[#0f766e] hover:text-[#0d9488] transition-colors cursor-pointer ${className}`;

  if (href && !disabled) {
    return (
      <Link href={href} onClick={onClick} className={linkClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} disabled={disabled} className={linkClasses}>
      {content}
    </button>
  );
}

