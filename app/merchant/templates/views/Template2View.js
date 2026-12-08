"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Globe,
  Camera,
  ArrowRight,
  Search,
  ChevronDown,
  Menu as MenuIcon,
  X as CloseIcon,
  MessageCircle,
} from "lucide-react";
import { useTemplateBusinessData } from "../hooks/useTemplateBusinessData";

function normalizeExternalHref(url) {
  if (!url || typeof url !== "string") return "#";
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function buildWhatsAppHref(number, serviceName, storeName) {
  const digits = String(number || "").replace(/[^0-9]/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(
    `Hi ${storeName || "Studio"}, I would like to enquire about ${serviceName || "your photography services"}.`
  );
  return `https://wa.me/${digits}?text=${text}`;
}

const SORT_OPTIONS = [
  { label: "Price - High to Low", value: "price_desc" },
  { label: "Price - Low to High", value: "price_asc" },
  { label: "Alphabetically: A → Z", value: "alpha_asc" },
  { label: "Alphabetically: Z → A", value: "alpha_desc" },
  { label: "Recently Added", value: "recent" },
];

const DEFAULT_SERVICES = [
  {
    id: "s1",
    name: "Pre - Wedding Shoot",
    price: "₹18,999",
    numPrice: 18999,
    desc1: "Capture your love story before the big day with cinematic outdoor and studio setups.",
    desc2: "Includes a curated gallery of 80+ edited high-resolution images delivered within 7 days.",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "s2",
    name: "Birthday Shoot",
    price: "₹8,500",
    numPrice: 8500,
    desc1: "Celebrate your special milestone with vibrant, fun-filled birthday photography sessions.",
    desc2: "Themed props, balloon setups, and a professional lighting rig included in every package.",
    img: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "s3",
    name: "Casual Photoshoot",
    price: "₹5,999",
    numPrice: 5999,
    desc1: "Laid-back lifestyle photography tailored to showcase your personality in natural settings.",
    desc2: "Perfect for social media content, portfolios, and personal keepsakes.",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "s4",
    name: "Cocktail Party Shoot",
    price: "₹12,499",
    numPrice: 12499,
    desc1: "Elegant cocktail-party photography that captures every glamorous moment with precision.",
    desc2: "Studio and on-location options available with same-week delivery of edited prints.",
    img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "s5",
    name: "Baby Shower Shoot",
    price: "₹9,999",
    numPrice: 9999,
    desc1: "Tender and heartwarming photos that celebrate the joy of expecting a new arrival.",
    desc2: "Soft pastel-themed setups with props, florals, and custom backdrops available on request.",
    img: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "s6",
    name: "Identity / Passport Photo",
    price: "₹499",
    numPrice: 499,
    desc1: "Crisp, government-compliant passport and identity photos taken in minutes at our studio.",
    desc2: "Printed and digital copies provided; meets standards for all major countries and visa types.",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "s7",
    name: "Wedding Reels",
    price: "₹14,999",
    numPrice: 14999,
    desc1: "Short-form cinematic reels that condense your wedding day into shareable, emotional highlights.",
    desc2: "Delivered as vertical and landscape cuts optimised for Instagram, YouTube, and WhatsApp.",
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "s8",
    name: "Maternity Shoot",
    price: "₹11,500",
    numPrice: 11500,
    desc1: "Beautiful maternity portraits that celebrate the glow and grace of motherhood.",
    desc2: "Outdoor garden and indoor studio sessions available with styling and wardrobe guidance.",
    img: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "s9",
    name: "Event Shoot",
    price: "₹15,000",
    numPrice: 15000,
    desc1: "Full-event coverage capturing candid moments, décor details, and group highlights.",
    desc2: "Ideal for corporate events, award nights, and private celebrations of any scale.",
    img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80",
  },
];

const TEMPLATE2_DEFAULTS = {
  storeName: "Aura Studio",
  tagline: "Photography & Studio",
  category: "Photography & Studio",
  description:
    "Experience a hand-picked collection where timeless sophistication meets contemporary comfort. Aura Studio is your sanctuary for premium style and breathtaking photography.",
  location: "Rajarampuri, Kolhapur",
  address: "Studio 402, Rajarampuri Main Road, Kolhapur",
  phone: "+91 98765 43210",
  whatsappNumber: "+91 98765 43210",
  email: "hello@aurastudio.in",
  workingHours: "Mon - Sat: 10:00 AM - 8:00 PM",
  bannerUrl:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
  storyImg:
    "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=900&q=80",
  subdomain: "aurastudio",
  statusBadge: "Studio Open",
  heroHeadline: "Capturing\nLife's Radiance",
  heroBtnText: "Explore Our Portfolios",
  servicesEyebrow: "OUR EXPERTISE",
  servicesSectionTitle: "Curated Photography Services",
  aboutEyebrow: "OUR ESSENCE",
  storyTitle: "Crafting Timeless Moments Since Inception",
  storyText1:
    "Experience a hand-picked collection where timeless sophistication meets contemporary comfort. Aura Studio is your sanctuary for premium style and breathtaking photography.",
  highlight1Title: "1,200+",
  highlight1Desc: "Sessions Captured",
  highlight2Title: "15+",
  highlight2Desc: "Studio Awards",
  aboutBtnText: "View Our Services",
  portfolioBadge: "AURA PORTFOLIO",
  portfolioTitle: "Our Photography Services",
  portfolioSubtitle:
    "Browse our packages or search to find the ideal setup for your next session.",
  social: {
    instagram: "instagram.com/aurastudio",
    facebook: "facebook.com/aurastudio",
    youtube: "https://youtube.com/@aurastudio",
    otherLink: "https://www.aurastudio.in",
  },
  products: DEFAULT_SERVICES.slice(0, 4).map((s) => ({
    id: s.id,
    name: s.name,
    price: s.price,
    desc: s.desc1,
    desc2: s.desc2,
    img: s.img,
  })),
};

const SERVICES_PER_PAGE = 6;

/**
 * Template 2 View: Photography & Studio (Multi-Page: Home, Services, About Us)
 * Reuses the exact original UI, styling, colors, and layout with dynamic bindings.
 */
export default function Template2View({
  previewMode = "desktop",
  customData = null,
  subPage,
  onNavigate,
}) {
  const data = useTemplateBusinessData("template2", TEMPLATE2_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const [localSubPage, setLocalSubPage] = useState(subPage || "home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Search, Sort & Pagination states for Services page
  const [search, setSearch] = useState("");
  const [sortValue, setSortValue] = useState("price_desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activePage = onNavigate ? (subPage || localSubPage) : localSubPage;

  const navigateTo = (page) => {
    setLocalSubPage(page);
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(page);
    }
  };

  // Close sort dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, sortValue, activePage]);

  // Merge dynamic business form products into full services catalog
  const fullServices = useMemo(() => {
    if (data.products && data.products.length > 0) {
      return data.products.map((p, idx) => {
        const rawNum =
          typeof p.rawPrice === "number"
            ? p.rawPrice
            : parseFloat(String(p.price || "").replace(/[^0-9.]/g, "")) || (idx + 1) * 2000;
        const fallbackService = DEFAULT_SERVICES[idx % DEFAULT_SERVICES.length];
        return {
          id: p.id || `dyn-${idx}`,
          name: p.name,
          price: p.price,
          numPrice: rawNum,
          desc1: p.desc1 || p.desc || "Professional studio photography package tailored to your needs.",
          desc2:
            p.desc2 ||
            (p.isDefault ? fallbackService?.desc2 : "") ||
            "High-resolution edited delivery included in every package.",
          img: p.img || fallbackService.img,
        };
      });
    }
    return DEFAULT_SERVICES;
  }, [data.products]);

  // Filter & sort services
  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    let list = fullServices.filter((s) =>
      !query ||
      s.name.toLowerCase().includes(query) ||
      String(s.desc1 || "").toLowerCase().includes(query)
    );

    if (sortValue === "price_desc") {
      list = [...list].sort((a, b) => b.numPrice - a.numPrice);
    } else if (sortValue === "price_asc") {
      list = [...list].sort((a, b) => a.numPrice - b.numPrice);
    } else if (sortValue === "alpha_asc") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortValue === "alpha_desc") {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortValue === "recent") {
      list = [...list].reverse();
    }
    return list;
  }, [fullServices, search, sortValue]);

  const totalPages = Math.max(1, Math.ceil(filteredServices.length / SERVICES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedServices = useMemo(() => {
    const startIdx = (safePage - 1) * SERVICES_PER_PAGE;
    return filteredServices.slice(startIdx, startIdx + SERVICES_PER_PAGE);
  }, [filteredServices, safePage]);

  const activeSortLabel = SORT_OPTIONS.find((o) => o.value === sortValue)?.label;

  // Format hero headline into normal + italic sage emphasis
  const rawHeadline = data.heroHeadline || "Capturing\nLife's Radiance";
  const heroLines = useMemo(() => {
    if (rawHeadline.includes("\n")) {
      const parts = rawHeadline.split("\n").filter((s) => s.trim().length > 0);
      return {
        primary: parts[0] || rawHeadline,
        emphasis: parts.slice(1).join(" "),
      };
    }
    const words = rawHeadline.trim().split(/\s+/);
    if (words.length >= 3) {
      return {
        primary: words.slice(0, -2).join(" "),
        emphasis: words.slice(-2).join(" "),
      };
    }
    if (words.length === 2) {
      return {
        primary: words[0],
        emphasis: words[1],
      };
    }
    return { primary: rawHeadline, emphasis: "" };
  }, [rawHeadline]);

  const galleryPhotos = useMemo(() => {
    if (Array.isArray(data.businessImages) && data.businessImages.length > 0) {
      return data.businessImages.filter((img) => img && (img.url || img.src));
    }
    return [];
  }, [data.businessImages]);

  return (
    <div className="w-full min-h-screen bg-[#faf9f6] font-sans text-gray-800 antialiased flex flex-col justify-between overflow-x-hidden">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-[1300px] mx-auto px-3.5 sm:px-4 md:px-10 h-14 sm:h-16 flex items-center justify-between gap-2">
          <button
            onClick={() => navigateTo("home")}
            className="flex items-center gap-2 cursor-pointer text-left min-w-0"
          >
            {data.logoUrl ? (
              <img
                src={data.logoUrl}
                alt={data.storeName}
                className="w-7 h-7 rounded-full object-cover shrink-0"
              />
            ) : (
              <div className="w-6 h-6 border-2 border-[#819973] rotate-45 flex items-center justify-center shrink-0">
                <div className="w-1.5 h-1.5 bg-[#819973] rounded-full" />
              </div>
            )}
            <span className="font-serif font-bold text-base sm:text-lg text-[#819973] tracking-wide ml-1 truncate max-w-[140px] sm:max-w-[200px]">
              {data.storeName}
            </span>
          </button>

          {!isMobile && (
            <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-gray-500">
              <button
                onClick={() => navigateTo("home")}
                className={`transition-colors cursor-pointer pb-0.5 ${
                  activePage === "home"
                    ? "text-gray-900 border-b-2 border-[#819973] font-bold"
                    : "hover:text-[#819973]"
                }`}
              >
                Home
              </button>
              <button
                onClick={() => navigateTo("services")}
                className={`transition-colors cursor-pointer pb-0.5 ${
                  activePage === "services"
                    ? "text-gray-900 border-b-2 border-[#819973] font-bold"
                    : "hover:text-[#819973]"
                }`}
              >
                Services
              </button>
              <button
                onClick={() => navigateTo("about")}
                className={`transition-colors cursor-pointer pb-0.5 ${
                  activePage === "about"
                    ? "text-gray-900 border-b-2 border-[#819973] font-bold"
                    : "hover:text-[#819973]"
                }`}
              >
                About Us
              </button>
            </nav>
          )}

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="text-[10px] sm:text-[11px] font-bold text-[#819973] border border-[#819973] px-2.5 sm:px-3 py-1 rounded-full whitespace-nowrap">
              {data.statusBadge || "Studio Open"}
            </span>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-1.5 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 cursor-pointer ${
                isMobile ? "" : "md:hidden"
              }`}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      {isMobileMenuOpen && (
        <div
          className={`bg-white border-b border-gray-200 px-4 py-2.5 space-y-1 sticky top-14 sm:top-16 z-30 shadow-md ${
            isMobile ? "" : "md:hidden"
          }`}
        >
          {[
            { id: "home", label: "Home" },
            { id: "services", label: "Services" },
            { id: "about", label: "About Us" },
          ].map((navItem) => (
            <button
              key={navItem.id}
              type="button"
              onClick={() => navigateTo(navItem.id)}
              className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer block ${
                activePage === navItem.id
                  ? "text-[#819973] bg-[#f4f7f2] font-bold border-l-2 border-[#819973]"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {navItem.label}
            </button>
          ))}
        </div>
      )}

      {/* PAGE CONTENT SWITCHER */}
      <main className="flex-1">
        {/* ================= VIEW: SERVICES SUBPAGE ================= */}
        {activePage === "services" && (
          <div className="max-w-[1400px] mx-auto px-4 md:px-12 py-7 sm:py-10 animate-fadeIn">
            {/* Header / Breadcrumb */}
            <div className="mb-6 sm:mb-8 flex flex-wrap items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#819973] uppercase">
                  {data.portfolioBadge || "AURA PORTFOLIO"}
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#2a3623] mt-1">
                  {data.portfolioTitle || "Our Photography Services"}
                </h1>
                <p className="text-xs text-gray-500 mt-1 max-w-md">
                  {data.portfolioSubtitle ||
                    "Browse our packages or search to find the ideal setup for your next session."}
                </p>
              </div>
              <button
                onClick={() => navigateTo("home")}
                className="text-xs font-bold text-[#819973] hover:underline cursor-pointer shrink-0"
              >
                ← Back to Home
              </button>
            </div>

            {/* FILTER / SEARCH BAR */}
            <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 sm:gap-6 mb-6 sm:mb-8 border-b border-gray-200 pb-6 sm:pb-8">
              <div className="relative w-full max-w-md">
                <Search
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Search collection..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-full py-2.5 pl-12 pr-4 text-xs focus:outline-none focus:border-[#819973]"
                />
              </div>

              <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto">
                <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase shrink-0">
                  SORT BY:
                </span>
                <div className="relative flex-1 sm:flex-initial" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen((v) => !v)}
                    className="flex items-center justify-between gap-3 text-xs font-medium border border-[#d3a165] text-gray-800 rounded px-3.5 sm:px-4 py-2 w-full sm:w-52 bg-white hover:bg-[#fdf7f0] transition-colors cursor-pointer"
                  >
                    <span className="truncate">{activeSortLabel}</span>
                    <ChevronDown
                      size={14}
                      className={`shrink-0 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute top-full right-0 sm:left-0 sm:right-auto mt-1 bg-white border border-gray-100 rounded shadow-xl z-20 py-1 w-full min-w-[200px] sm:min-w-[220px]">
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => {
                            setSortValue(opt.value);
                            setDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                            sortValue === opt.value
                              ? "text-[#d3a165] bg-[#fdf7f0] font-semibold"
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          {sortValue === opt.value && (
                            <span className="text-[#d3a165]">✓</span>
                          )}
                          {sortValue !== opt.value && <span className="w-4" />}
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* SERVICES WRAPPER */}
            <div className="bg-[#f0eadd] rounded-2xl p-4 sm:p-6 md:p-10 mb-8 sm:mb-10">
              {paginatedServices.length === 0 ? (
                <p className="text-center text-gray-500 py-12 text-sm">
                  No services match your search query.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {paginatedServices.map((service) => {
                    const waHref = buildWhatsAppHref(
                      data.whatsappNumber || data.phone,
                      service.name,
                      data.storeName
                    );
                    const telHref = data.phone ? `tel:${data.phone}` : null;
                    const bookingHref = waHref || telHref;
                    return (
                      <div
                        key={service.id}
                        className="bg-white rounded-[20px] sm:rounded-[24px] p-3.5 sm:p-4 flex flex-col justify-between hover:-translate-y-1 transition-transform shadow-2xs"
                      >
                        <div>
                          <div className="aspect-[4/3] sm:aspect-[4/5] rounded-xl overflow-hidden mb-3.5 sm:mb-4 bg-gray-100">
                            <img
                              src={service.img}
                              alt={service.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex justify-between items-start mb-2 px-1 gap-2">
                            <h3 className="font-serif font-bold text-gray-900 text-sm leading-tight">
                              {service.name}
                            </h3>
                            <span className="font-bold text-gray-900 text-sm shrink-0">
                              {service.price}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-500 mb-1 px-1 leading-relaxed">
                            {service.desc1}
                          </p>
                          {service.desc2 && (
                            <p className="text-[11px] text-gray-400 mb-3 px-1 leading-relaxed">
                              {service.desc2}
                            </p>
                          )}
                        </div>

                        {bookingHref && (
                          <div className="pt-2.5 mt-1 border-t border-gray-100 px-1 flex items-center justify-between">
                            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                              Studio Booking
                            </span>
                            <a
                              href={bookingHref}
                              target={waHref ? "_blank" : undefined}
                              rel={waHref ? "noopener noreferrer" : undefined}
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#819973] hover:text-[#647b56] transition-colors"
                            >
                              {waHref && <MessageCircle size={12} />}
                              <span>Book Now</span>
                              <ArrowRight size={12} />
                            </a>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="flex flex-wrap justify-center items-center gap-1.5 sm:gap-2 mt-8 sm:mt-10">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className={`border border-[#d3a165] px-3 sm:px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      safePage <= 1
                        ? "opacity-40 cursor-not-allowed text-[#d3a165]"
                        : "text-[#d3a165] hover:bg-[#d3a165] hover:text-white cursor-pointer"
                    }`}
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        safePage === pageNum
                          ? "bg-[#d3a165] text-white"
                          : "text-[#d3a165] hover:bg-[#d3a165] hover:text-white"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className={`border border-[#d3a165] px-3 sm:px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      safePage >= totalPages
                        ? "opacity-40 cursor-not-allowed text-[#d3a165]"
                        : "text-[#d3a165] hover:bg-[#d3a165] hover:text-white cursor-pointer"
                    }`}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= VIEW: ABOUT US SUBPAGE ================= */}
        {activePage === "about" && (
          <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-7 sm:py-12 animate-fadeIn space-y-8 sm:space-y-12">
            <div className="flex flex-col md:flex-row gap-6 sm:gap-10 items-center">
              <div className="w-full md:w-1/2 aspect-[4/3] sm:aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-gray-100">
                <img
                  src={data.storyImageUrl || data.storyImg || data.bannerUrl}
                  alt={data.storeName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-4 sm:space-y-5">
                <span className="text-[10px] font-bold tracking-widest text-[#819973] uppercase">
                  {data.aboutEyebrow || "OUR ESSENCE"}
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif text-[#2a3623] leading-tight">
                  {data.storyTitle || "Crafting Timeless Moments Since Inception"}
                </h1>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  {data.storyText1 || data.description}
                </p>
                <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2">
                  <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-gray-100 shadow-2xs">
                    <p className="text-xl sm:text-2xl font-serif font-bold text-[#819973]">
                      {data.highlight1Title || "1,200+"}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {data.highlight1Desc || "Sessions Captured"}
                    </p>
                  </div>
                  <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-gray-100 shadow-2xs">
                    <p className="text-xl sm:text-2xl font-serif font-bold text-[#819973]">
                      {data.highlight2Title || "15+"}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {data.highlight2Desc || "Studio Awards"}
                    </p>
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => navigateTo("services")}
                    className="w-full sm:w-auto text-center bg-[#819973] text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-[#6c825f] transition-colors cursor-pointer"
                  >
                    {data.aboutBtnText || "View Our Services"}
                  </button>
                </div>
              </div>
            </div>

            {galleryPhotos.length > 0 && (
              <div className="pt-6 sm:pt-8 border-t border-gray-200/80 space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-[#819973] uppercase">
                      STUDIO GALLERY
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif text-[#2a3623] mt-1">
                      Captured Moments
                    </h2>
                  </div>
                  <button
                    onClick={() => navigateTo("services")}
                    className="text-xs font-bold text-[#819973] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    Explore Packages <ArrowRight size={13} />
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                  {galleryPhotos.map((photo, idx) => (
                    <div
                      key={photo.id || idx}
                      className="group relative aspect-[4/3] sm:aspect-[4/5] rounded-xl sm:rounded-2xl overflow-hidden bg-gray-100 shadow-2xs"
                    >
                      <img
                        src={photo.url || photo.src}
                        alt={photo.label || `Studio photo ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {photo.label && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-3">
                          <p className="text-[11px] font-semibold text-white truncate">
                            {photo.label}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= VIEW: HOME (DEFAULT) ================= */}
        {activePage === "home" && (
          <>
            {/* HERO SECTION */}
            <section className="max-w-[1300px] mx-auto px-4 md:px-10 py-7 sm:py-12 md:py-20 w-full flex flex-col lg:flex-row items-center gap-6 sm:gap-10">
              <div className="flex-1 w-full space-y-4 sm:space-y-6">
                <div className="inline-block border border-yellow-200 bg-amber-50 px-3 sm:px-3.5 py-1 rounded-full text-[10px] font-bold text-yellow-700 tracking-widest uppercase">
                  {data.category || "AURA STUDIO"}
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-6xl font-serif text-[#2a3623] leading-tight">
                  {heroLines.primary}
                  {heroLines.emphasis && (
                    <>
                      <br />
                      <span className="text-[#819973] italic font-light">
                        {heroLines.emphasis}
                      </span>
                    </>
                  )}
                </h1>

                <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-md">
                  {data.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
                  <div className="bg-white p-3.5 rounded-xl border border-gray-100 flex items-start gap-3 shadow-2xs">
                    <MapPin size={17} className="text-[#819973] mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold text-gray-400 tracking-wider">
                        LOCATION
                      </p>
                      <p className="text-xs text-gray-800 font-medium truncate mt-0.5">
                        {data.location || data.address}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-gray-100 flex items-start gap-3 shadow-2xs">
                    <Clock size={17} className="text-[#819973] mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold text-gray-400 tracking-wider">
                        HOURS
                      </p>
                      <p className="text-xs text-gray-800 font-medium truncate mt-0.5">
                        {data.workingHours}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    onClick={() => navigateTo("services")}
                    className="w-full sm:w-auto justify-center bg-[#819973] hover:bg-[#6c825f] text-white text-xs font-bold px-7 py-3 rounded-full transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                  >
                    <span>{data.heroBtnText || "Explore Our Portfolios"}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              <div className="flex-1 w-full relative">
                <div className="relative aspect-[4/3] sm:aspect-[4/5] max-w-md mx-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white">
                  <img
                    src={data.bannerUrl}
                    alt={data.storeName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* SERVICES PREVIEW SECTION */}
            <section className="bg-white py-10 sm:py-16 px-4 md:px-10 border-t border-gray-100">
              <div className="max-w-[1300px] mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 sm:mb-12 gap-3 sm:gap-4">
                  <div>
                    <span className="text-[11px] sm:text-xs font-bold text-[#819973] uppercase tracking-widest">
                      {data.servicesEyebrow || "OUR EXPERTISE"}
                    </span>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-serif text-[#2a3623] mt-1">
                      {data.servicesSectionTitle || "Curated Photography Services"}
                    </h2>
                  </div>
                  <button
                    onClick={() => navigateTo("services")}
                    className="text-xs font-bold text-[#819973] hover:underline flex items-center gap-1 self-start sm:self-auto cursor-pointer"
                  >
                    View All Services <ArrowRight size={13} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {fullServices.slice(0, 4).map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#faf9f6] rounded-2xl overflow-hidden border border-gray-100 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      <div className="h-40 sm:h-44 overflow-hidden bg-gray-100 relative">
                        {item.img ? (
                          <img
                            src={item.img}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            <Camera size={28} />
                          </div>
                        )}
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif font-bold text-sm text-[#2a3623] line-clamp-1">
                            {item.name}
                          </h3>
                          <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                            {item.desc1}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-200/60 flex items-center justify-between">
                          <span className="text-sm font-bold text-[#2a3623]">
                            {item.price}
                          </span>
                          <button
                            onClick={() => navigateTo("services")}
                            className="text-xs font-medium text-[#819973] flex items-center gap-1 group-hover:underline cursor-pointer"
                          >
                            Book Now <ArrowRight size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#1c2d27] text-white py-9 sm:py-12 px-4 md:px-10 mt-auto">
        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-serif font-bold text-lg text-white">
              {data.storeName}
            </h4>
            <p className="text-xs text-gray-400 mt-1 max-w-sm break-words">
              {data.address || data.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-gray-300">
            {data.phone && (
              <a
                href={`tel:${data.phone}`}
                className="hover:text-white transition-colors"
              >
                Tel: {data.phone}
              </a>
            )}
            {data.email && (
              <a
                href={`mailto:${data.email}`}
                className="hover:text-white transition-colors break-all"
              >
                Email: {data.email}
              </a>
            )}
          </div>

          <div className="flex items-center gap-4 text-gray-400">
            {data.social?.instagram && (
              <a
                href={normalizeExternalHref(data.social.instagram)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-white transition-colors"
              >
                <Instagram size={17} />
              </a>
            )}
            {data.social?.facebook && (
              <a
                href={normalizeExternalHref(data.social.facebook)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-white transition-colors"
              >
                <Facebook size={17} />
              </a>
            )}
            {data.social?.youtube && (
              <a
                href={normalizeExternalHref(data.social.youtube)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:text-white transition-colors"
              >
                <Youtube size={17} />
              </a>
            )}
            {data.social?.twitter && (
              <a
                href={normalizeExternalHref(data.social.twitter)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="hover:text-white transition-colors"
              >
                <Twitter size={17} />
              </a>
            )}
            {data.social?.otherLink && (
              <a
                href={normalizeExternalHref(data.social.otherLink)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
                className="hover:text-white transition-colors"
              >
                <Globe size={17} />
              </a>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
