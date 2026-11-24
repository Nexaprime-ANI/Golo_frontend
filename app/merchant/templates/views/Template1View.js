"use client";

import React, { useState, useEffect } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  Clock,
  ShoppingBag,
  Menu as MenuIcon,
  X as CloseIcon,
} from "lucide-react";
import { useTemplateBusinessData } from "../hooks/useTemplateBusinessData";
import {
  StationeryHandGraphic,
  PencilCupProductGraphic,
  NotebookProductGraphic,
  PaletteProductGraphic,
} from "../components/PreviewGraphics";

const TEMPLATE1_DEFAULTS = {
  storeName: "Mahalakshmi Chambers",
  tagline: "Stationery & Gifts",
  description:
    "Stationery, art supplies and gifts for students, offices and artists. Trusted in Kolhapur since 2012.",
  location: "Laxmipuri, Kolhapur",
  address: "124 Market Road, Near Bus Stand, Kolhapur",
  phone: "+91 98765 43210",
  whatsappNumber: "+91 98765 43210",
  email: "hello@mahalakshmichembers.in",
  workingHours: "Mon - Sat: 10:00 AM - 8:00 PM",
  bannerUrl: null,
  subdomain: "mahalakshmi",
  social: {
    instagram: "instagram.com/mahalakshmichembers",
    facebook: "facebook.com/mahalakshmichembers",
    twitter: "twitter.com/mahalakshmichembers",
  },
  products: [
    {
      id: "p1",
      name: "Pencil Cup Set",
      price: "₹149",
      desc: "Desk pencil cup with 6 colour pencils.",
      iconType: "cup",
      cardBg: "bg-[#f0f9ff]",
    },
    {
      id: "p2",
      name: "Premium Notebook",
      price: "₹120",
      desc: "A5 hardbound, 200 ruled pages.",
      iconType: "notebook",
      cardBg: "bg-[#fffbeb]",
    },
    {
      id: "p3",
      name: "Watercolour Palette",
      price: "₹399",
      desc: "24-colour artist palette with mixing well.",
      iconType: "palette",
      cardBg: "bg-[#f0f9ff]",
    },
    {
      id: "p4",
      name: "Book Stack Set",
      price: "₹499",
      desc: "Set of 3 creative journals with bookmark ribbons.",
      iconType: "notebook",
      cardBg: "bg-[#fefce8]",
    },
    {
      id: "p5",
      name: "Colour Pencil Pack",
      price: "₹180",
      desc: "24 pre-sharpened soft-core art pencils.",
      iconType: "cup",
      cardBg: "bg-[#fdf2f8]",
    },
    {
      id: "p6",
      name: "Sketch Pad A4",
      price: "₹220",
      desc: "120 GSM heavyweight textured cartridge paper.",
      iconType: "notebook",
      cardBg: "bg-[#f0fdf4]",
    },
  ],
};

const PASTEL_BG_COLORS = [
  "bg-[#f0f9ff]",
  "bg-[#fffbeb]",
  "bg-[#f0f9ff]",
  "bg-[#fefce8]",
  "bg-[#fdf2f8]",
  "bg-[#f0fdf4]",
];

/**
 * Template 1 View: Stationery & Gifts (Single Page Website)
 * Reuses the exact original UI, colors, layout, styling, and graphics matching the reference design.
 */
export default function Template1View({
  previewMode = "desktop",
  customData = null,
  subPage = "home",
  onNavigate,
}) {
  const data = useTemplateBusinessData("template1", TEMPLATE1_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollTo = (id, pageKey) => {
    setIsMobileMenuOpen(false);
    if (onNavigate && pageKey) {
      onNavigate(pageKey);
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (subPage === "products") {
      const el = document.getElementById("t1-products");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (subPage === "about") {
      const el = document.getElementById("t1-about");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (subPage === "contact") {
      const el = document.getElementById("t1-contact");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (subPage === "home") {
      const el = document.getElementById("t1-hero");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [subPage]);

  const renderProductGraphic = (item, idx) => {
    if (item.img && !item.img.includes("unsplash.com/photo-1544816155")) {
      return (
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      );
    }
    const mod = idx % 3;
    if (mod === 0) return <PencilCupProductGraphic className="w-12 h-12" />;
    if (mod === 1) return <NotebookProductGraphic className="w-12 h-12" />;
    return <PaletteProductGraphic className="w-12 h-12" />;
  };

  return (
    <div className="w-full min-h-screen bg-white font-sans text-gray-800 antialiased relative">
      {/* HEADER (Deep Teal) */}
      <header className="bg-[#115e59] text-white py-3.5 px-4 md:px-10 flex items-center justify-between sticky top-0 z-40 shadow-xs">
        <div className="flex items-center gap-2.5">
          {data.logoUrl ? (
            <img
              src={data.logoUrl}
              alt={data.storeName}
              className="w-8 h-8 rounded-lg object-cover border-2 border-white"
            />
          ) : (
            <div className="w-8 h-8 bg-[#ea580c] rounded-lg flex items-center justify-center font-extrabold text-white text-xs shadow-xs">
              {data.logoInitials || data.storeName.slice(0, 1).toUpperCase()}
            </div>
          )}
          <span className="font-bold text-base md:text-lg tracking-tight truncate max-w-[200px] sm:max-w-[320px]">
            {data.storeName}
          </span>
        </div>

        {!isMobile && (
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wide">
            <button
              onClick={() => scrollTo("t1-hero", "home")}
              className={`hover:text-yellow-200 transition-colors cursor-pointer ${
                subPage === "home" ? "text-yellow-200 font-bold" : "text-white/90"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollTo("t1-products", "products")}
              className={`hover:text-yellow-200 transition-colors cursor-pointer ${
                subPage === "products" ? "text-yellow-200 font-bold" : "text-white/90"
              }`}
            >
              Products
            </button>
            <button
              onClick={() => scrollTo("t1-about", "about")}
              className={`hover:text-yellow-200 transition-colors cursor-pointer ${
                subPage === "about" ? "text-yellow-200 font-bold" : "text-white/90"
              }`}
            >
              About Us
            </button>
            <button
              onClick={() => scrollTo("t1-contact", "contact")}
              className={`hover:text-yellow-200 transition-colors cursor-pointer ${
                subPage === "contact" ? "text-yellow-200 font-bold" : "text-white/90"
              }`}
            >
              Contact
            </button>
          </nav>
        )}

        <div className="flex items-center gap-2">
          {isMobile && (
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 text-white hover:bg-white/20 rounded-lg transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          )}
        </div>
      </header>

      {/* MOBILE MENU ACCORDION / DRAWER */}
      {isMobile && isMobileMenuOpen && (
        <div className="bg-[#0f4e4a] text-white px-4 py-3 border-t border-white/10 space-y-2 sticky top-[52px] z-30 shadow-md animate-fadeIn">
          <button
            onClick={() => scrollTo("t1-hero", "home")}
            className="w-full text-left py-1.5 text-xs font-semibold hover:text-yellow-200 border-b border-white/10"
          >
            Home
          </button>
          <button
            onClick={() => scrollTo("t1-products", "products")}
            className="w-full text-left py-1.5 text-xs font-semibold hover:text-yellow-200 border-b border-white/10"
          >
            Products
          </button>
          <button
            onClick={() => scrollTo("t1-about", "about")}
            className="w-full text-left py-1.5 text-xs font-semibold hover:text-yellow-200 border-b border-white/10"
          >
            About Us
          </button>
          <button
            onClick={() => scrollTo("t1-contact", "contact")}
            className="w-full text-left py-1.5 text-xs font-semibold hover:text-yellow-200"
          >
            Contact
          </button>
        </div>
      )}

      {/* HERO SECTION (Matching Attached Reference) */}
      <section
        id="t1-hero"
        className="py-10 md:py-14 px-4 md:px-10 max-w-[1300px] mx-auto overflow-hidden"
      >
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-14">
          {/* Left: Illustration / Banner Box */}
          <div className="w-full md:w-1/2 flex items-center justify-center">
            {data.bannerUrl ? (
              <div className="w-full aspect-[4/3] rounded-[32px] overflow-hidden shadow-sm border border-gray-100">
                <img
                  src={data.bannerUrl}
                  alt={data.storeName}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-full aspect-[4/3] max-w-[420px] bg-[#ecfeff] rounded-[32px] p-6 flex items-center justify-center border border-cyan-100 shadow-2xs">
                <StationeryHandGraphic className="w-40 h-40 sm:w-56 sm:h-56" />
              </div>
            )}
          </div>

          {/* Right: Store Headline & Actions */}
          <div className="w-full md:w-1/2 flex flex-col justify-center space-y-4">
            <div className="inline-block px-3 py-1 bg-amber-100 text-amber-900 text-[10px] font-bold rounded-full uppercase tracking-wider self-start">
              {data.heroBadge || "FEATURED STORE"}
            </div>

            <h1 className="text-3xl md:text-5xl font-serif font-extrabold text-[#c26207] leading-tight tracking-tight">
              {data.heroHeadline || `${data.storeName}${data.category ? ` – ${data.category}` : ""}`}
            </h1>

            <p className="text-xs md:text-sm text-gray-600 leading-relaxed max-w-md">
              {data.heroDescription || data.description}
            </p>

            <div className="pt-2">
              <button
                onClick={() => scrollTo("t1-products", "products")}
                className="bg-[#d95b00] hover:bg-[#b84e00] text-white font-bold text-xs px-6 py-3 rounded-lg transition-all shadow-xs cursor-pointer inline-flex items-center gap-2"
              >
                <span>{data.heroBtnText || "Learn About Our Products"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STORY STRIP (Soft Light Mint/Cyan) */}
      <section
        id="t1-about"
        className="w-full bg-[#e6f4f1] py-5 px-4 md:px-10 border-y border-teal-100"
      >
        <div className="max-w-[1300px] mx-auto flex flex-col sm:flex-row items-baseline gap-2 sm:gap-4">
          <h2 className="font-serif font-bold text-base sm:text-lg text-[#0f766e]">
            {data.storyTitle || "Where Every Page Tells a Story"}
          </h2>
          <p className="text-xs text-teal-900/80">
            {data.storyText || data.description}
          </p>
        </div>
      </section>

      {/* CATALOG / PRODUCTS SECTION */}
      <section
        id="t1-products"
        className="py-10 md:py-14 px-4 md:px-10 max-w-[1300px] mx-auto"
      >
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <h3 className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wider">
              {data.catalogHeading || "FEATURED CATALOG ITEMS"} ({data.products.length})
            </h3>
          </div>
          <span className="text-xs text-gray-400 font-medium hidden sm:inline">
            {data.catalogBadge || "Online ordering enabled"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.products.map((item, idx) => {
            const cardBg = PASTEL_BG_COLORS[idx % PASTEL_BG_COLORS.length];
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-gray-100 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group bg-white"
              >
                <div
                  className={`h-40 ${cardBg} flex items-center justify-center p-4 overflow-hidden relative`}
                >
                  {renderProductGraphic(item, idx)}
                </div>
                <div className="p-4 bg-white flex flex-col justify-between border-t border-gray-50">
                  <h4 className="font-bold text-xs sm:text-sm text-gray-900 line-clamp-1">
                    {item.name}
                  </h4>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-gray-900">
                      {item.price}
                    </span>
                    <span className="text-[11px] font-bold text-[#115e59] group-hover:underline">
                      View
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CONTACT / FOOTER INFO SECTION */}
      <section id="t1-contact" className="bg-[#f8fafc] py-10 px-4 md:px-10 border-t border-gray-100">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center gap-3.5 shadow-2xs">
            <div className="w-10 h-10 rounded-full bg-teal-50 text-[#115e59] flex items-center justify-center shrink-0">
              <Phone size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                CALL US
              </p>
              <p className="text-xs font-semibold text-gray-900 truncate">
                {data.phone || data.whatsappNumber}
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center gap-3.5 shadow-2xs">
            <div className="w-10 h-10 rounded-full bg-teal-50 text-[#115e59] flex items-center justify-center shrink-0">
              <Mail size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                EMAIL US
              </p>
              <p className="text-xs font-semibold text-gray-900 truncate">
                {data.email}
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center gap-3.5 shadow-2xs">
            <div className="w-10 h-10 rounded-full bg-teal-50 text-[#115e59] flex items-center justify-center shrink-0">
              <MapPin size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                LOCATION
              </p>
              <p className="text-xs font-semibold text-gray-900 truncate">
                {data.address || data.location}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0f4e4a] text-white py-8 px-4 md:px-10">
        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-[#ea580c] rounded flex items-center justify-center font-bold text-white text-[10px]">
              {data.logoInitials || data.storeName.slice(0, 1).toUpperCase()}
            </div>
            <span className="font-bold text-sm">{data.storeName}</span>
          </div>

          <p className="text-xs text-white/75 text-center">
            &copy; {new Date().getFullYear()} {data.storeName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-white/80">
            {data.social?.instagram && <Instagram size={16} />}
            {data.social?.facebook && <Facebook size={16} />}
            {data.social?.twitter && <Twitter size={16} />}
          </div>
        </div>
      </footer>
    </div>
  );
}
