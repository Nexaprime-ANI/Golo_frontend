"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  ArrowRight,
  Building,
  Search,
  ChevronDown,
  Check,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  Globe,
  MessageCircle,
  Menu as MenuIcon,
  X as CloseIcon,
} from "lucide-react";
import { useTemplateBusinessData } from "../hooks/useTemplateBusinessData";

function parsePriceNumeric(val) {
  if (typeof val === "number") return val;
  const s = String(val || "").trim();
  const num = parseFloat(s.replace(/[^0-9.]/g, "")) || 0;
  if (/\bcr\b|crore/i.test(s)) return num * 10000000;
  if (/\bl\b|lac|lakh/i.test(s)) return num * 100000;
  return num;
}

function normalizeExternalHref(url) {
  if (!url || typeof url !== "string") return "#";
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function buildWhatsAppHref(number, propertyTitle, storeName) {
  const digits = String(number || "").replace(/[^0-9]/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(
    `Hi ${storeName || "Advisory Team"}, I would like to schedule a viewing / enquire about ${
      propertyTitle || "your property listings"
    }.`
  );
  return `https://wa.me/${digits}?text=${text}`;
}

const DEFAULT_PROPERTIES = [
  {
    id: "e1",
    title: "Azure Sky Mansion",
    price: "₹8.90 Cr",
    numPrice: 89000000,
    desc: "4 BHK luxury modern villa with private landscaped garden and panoramic infinity pool.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "e2",
    title: "The Concrete Loft",
    price: "₹4.25 Cr",
    numPrice: 42500000,
    desc: "Architect-designed minimalist duplex featuring double-height ceiling and exposed concrete.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "e3",
    title: "Modernist Retreat",
    price: "₹15.00 Cr",
    numPrice: 150000000,
    desc: "Sprawling private estate with state-of-the-art smart home integration and courtyard.",
    image: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "e4",
    title: "Eco-Villa Series",
    price: "₹2.10 Cr",
    numPrice: 21000000,
    desc: "Solar-powered contemporary townhouse surrounded by lush nature reserve and trails.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "e5",
    title: "Heritage Manor",
    price: "₹3.50 Cr",
    numPrice: 35000000,
    desc: "Restored heritage colonial mansion blending vintage warmth with ultra-modern comforts.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "e6",
    title: "Sunscape Terrace",
    price: "₹6.70 Cr",
    numPrice: 67000000,
    desc: "Top-floor penthouse with private 1,200 sq.ft wrap-around observation sun deck.",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80",
  },
];

const TEMPLATE3_DEFAULTS = {
  storeName: "Aura Estates",
  tagline: "Real Estate & Property",
  category: "Real Estate & Property",
  description:
    "Explore our curated collection of luxury villas, modern apartments, and premium estates tailored to your unique lifestyle. Your trusted real estate partner.",
  location: "Tarabai Park, Kolhapur",
  address: "742 Tarabai Park, Opposite Residency Club, Kolhapur",
  phone: "+91 98765 01234",
  whatsappNumber: "+91 98765 01234",
  email: "contact@auraestates.in",
  workingHours: "Mon - Sat: 9:30 AM - 7:30 PM",
  bannerUrl:
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  subdomain: "auraestates",
  statusBadge: "Enquire",
  heroBadge: "Trusted Real Estate Partner",
  heroHeadline: "Find Your Perfect Home\nwith Aura Estates.",
  heroBtnText: "Explore Properties",
  storyTitle: "What We Offer",
  storyText1:
    "Tailored real estate solutions whether you are purchasing, leasing, or investing.",
  highlight1Title: "Luxury Residential",
  highlight1Desc:
    "Hand-picked villas, townhouses, and waterfront estates matching premium lifestyles.",
  highlight2Title: "Commercial Spaces",
  highlight2Desc:
    "Grade-A office suites and retail showrooms strategically situated in high-footfall areas.",
  highlight3Title: "Property Management",
  highlight3Desc:
    "End-to-end tenant vetting, maintenance handling, and seamless rental management.",
  portfolioBadge: "PORTFOLIO",
  servicesSectionTitle: "Featured Properties",
  portfolioTitle: "Exclusive Properties",
  portfolioSubtitle: "Explore curated residential and commercial listings.",
  aboutEyebrow: "OUR LEGACY",
  aboutStory:
    "With years of regional market expertise, Aura Estates connects families and enterprises to verified properties featuring transparent documentation and end-to-end advisory support.",
  detailBadge: "EXCLUSIVE MANDATE",
  social: {
    instagram: "instagram.com/auraestates",
    facebook: "facebook.com/auraestates",
    youtube: "https://youtube.com/@auraestates",
    otherLink: "https://www.auraestates.in",
  },
  products: DEFAULT_PROPERTIES.slice(0, 4).map((p) => ({
    id: p.id,
    name: p.title,
    price: p.price,
    desc: p.desc,
    img: p.image,
  })),
};

const PROPERTIES_PER_PAGE = 6;

const SORT_OPTIONS = [
  { label: "Price - High to Low", value: "high-to-low" },
  { label: "Price - Low to High", value: "low-to-high" },
  { label: "Alphabetically", value: "alpha" },
  { label: "Recently Added", value: "recent" },
];

/**
 * Template 3 View: Real Estate & Property (Multi-Page: Home, Properties, Details, About, Contact)
 * Preserves the exact visual styling while binding every customizable field and interaction.
 */
export default function Template3View({
  previewMode = "desktop",
  customData = null,
  subPage,
  onNavigate,
}) {
  const data = useTemplateBusinessData("template3", TEMPLATE3_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const [localSubPage, setLocalSubPage] = useState(subPage || "home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);

  // Search, Sort & Pagination states for Properties catalog
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("high-to-low");
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activePage = onNavigate ? (subPage || localSubPage) : localSubPage;

  const navigateTo = (page, propertyId = null) => {
    setLocalSubPage(page);
    setIsMobileMenuOpen(false);
    if (propertyId) {
      setSelectedPropertyId(propertyId);
    }
    if (onNavigate) {
      onNavigate(page);
    }
  };

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, sort, activePage]);

  // Merge form products with real estate property defaults
  const allProperties = useMemo(() => {
    if (data.products && data.products.length > 0) {
      return data.products.map((p, idx) => {
        const rawNum =
          typeof p.rawPrice === "number"
            ? p.rawPrice
            : parsePriceNumeric(p.price) || (idx + 1) * 15000000;
        return {
          id: p.id || `prop-${idx}`,
          title: p.name,
          price: p.price,
          numPrice: rawNum,
          desc:
            p.desc1 ||
            p.desc ||
            "Exquisite architectural design with premium amenities and prime location.",
          desc2: p.desc2 || "",
          image: p.img || DEFAULT_PROPERTIES[idx % DEFAULT_PROPERTIES.length].image,
        };
      });
    }
    return DEFAULT_PROPERTIES;
  }, [data.products]);

  // Filtered properties for catalog
  const filteredProperties = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = allProperties.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        String(p.desc || "").toLowerCase().includes(q) ||
        String(p.desc2 || "").toLowerCase().includes(q)
    );

    if (sort === "high-to-low") {
      list = [...list].sort((a, b) => b.numPrice - a.numPrice);
    } else if (sort === "low-to-high") {
      list = [...list].sort((a, b) => a.numPrice - b.numPrice);
    } else if (sort === "alpha") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "recent") {
      list = [...list].reverse();
    }
    return list;
  }, [allProperties, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / PROPERTIES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProperties = useMemo(() => {
    const startIdx = (safePage - 1) * PROPERTIES_PER_PAGE;
    return filteredProperties.slice(startIdx, startIdx + PROPERTIES_PER_PAGE);
  }, [filteredProperties, safePage]);

  const currentLabel = SORT_OPTIONS.find((o) => o.value === sort)?.label;

  const selectedProperty =
    allProperties.find((p) => p.id === selectedPropertyId) || allProperties[0];

  const heroHeadlineLines = useMemo(() => {
    const raw = data.heroHeadline || `Find Your Perfect Home\nwith ${data.storeName}.`;
    if (raw.includes("\n")) {
      const parts = raw.split("\n").filter((s) => s.trim().length > 0);
      return { line1: parts[0] || raw, line2: parts.slice(1).join(" ") };
    }
    const words = raw.trim().split(/\s+/);
    if (words.length >= 4) {
      const mid = Math.ceil(words.length / 2);
      return {
        line1: words.slice(0, mid).join(" "),
        line2: words.slice(mid).join(" "),
      };
    }
    return { line1: raw, line2: "" };
  }, [data.heroHeadline, data.storeName]);

  const galleryPhotos = useMemo(() => {
    if (Array.isArray(data.businessImages) && data.businessImages.length > 0) {
      return data.businessImages.filter((img) => img && (img.url || img.src));
    }
    return [];
  }, [data.businessImages]);

  return (
    <div className="w-full min-h-screen bg-white font-sans text-gray-800 antialiased flex flex-col justify-between overflow-x-hidden">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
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
              <div className="w-7 h-7 bg-[#a45441] rounded-lg flex items-center justify-center text-white shrink-0">
                <Building size={16} />
              </div>
            )}
            <span className="font-serif font-bold text-base sm:text-lg text-gray-900 tracking-tight ml-0.5 truncate max-w-[140px] sm:max-w-[200px]">
              {data.storeName}
            </span>
          </button>

          {!isMobile && (
            <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-gray-500">
              <button
                onClick={() => navigateTo("home")}
                className={`transition-colors cursor-pointer ${
                  activePage === "home" ? "text-[#a45441] font-bold" : "hover:text-[#a45441]"
                }`}
              >
                Home
              </button>
              <button
                onClick={() => navigateTo("properties")}
                className={`transition-colors cursor-pointer ${
                  activePage === "properties" || activePage === "property-details"
                    ? "text-[#a45441] font-bold"
                    : "hover:text-[#a45441]"
                }`}
              >
                Properties
              </button>
              <button
                onClick={() => navigateTo("about")}
                className={`transition-colors cursor-pointer ${
                  activePage === "about" ? "text-[#a45441] font-bold" : "hover:text-[#a45441]"
                }`}
              >
                About Us
              </button>
              <button
                onClick={() => navigateTo("contact")}
                className={`transition-colors cursor-pointer ${
                  activePage === "contact" ? "text-[#a45441] font-bold" : "hover:text-[#a45441]"
                }`}
              >
                Contact
              </button>
            </nav>
          )}

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => navigateTo("contact")}
              className="text-[10.5px] sm:text-[11px] font-bold bg-[#a45441] text-white px-2.5 sm:px-3 py-1 rounded-full shadow-2xs hover:bg-[#8f3f2d] transition-colors cursor-pointer whitespace-nowrap"
            >
              {data.statusBadge || "Enquire"}
            </button>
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
            { id: "properties", label: "Properties" },
            { id: "about", label: "About Us" },
            { id: "contact", label: "Contact" },
          ].map((navItem) => (
            <button
              key={navItem.id}
              type="button"
              onClick={() => navigateTo(navItem.id)}
              className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer block ${
                activePage === navItem.id ||
                (navItem.id === "properties" && activePage === "property-details")
                  ? "text-[#a45441] bg-[#f8f3ed] font-bold border-l-2 border-[#a45441]"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {navItem.label}
            </button>
          ))}
        </div>
      )}

      {/* PAGE SWITCHER */}
      <main className="flex-1">
        {/* ================= VIEW: PROPERTIES SUBPAGE ================= */}
        {activePage === "properties" && (
          <div className="bg-[#e2d5c3] min-h-screen py-7 sm:py-10 px-4 md:px-12 animate-fadeIn">
            <div className="max-w-[1400px] mx-auto">
              <div className="mb-6 sm:mb-8 flex flex-wrap items-start sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#7e2b29]">
                    {data.portfolioTitle || "Exclusive Properties"}
                  </h1>
                  <p className="text-xs text-gray-700 mt-1">
                    {data.portfolioSubtitle || `Explore curated listings from ${data.storeName}.`}
                  </p>
                </div>
                <button
                  onClick={() => navigateTo("home")}
                  className="text-xs font-bold text-[#7e2b29] hover:underline cursor-pointer shrink-0"
                >
                  ← Back to Home
                </button>
              </div>

              {/* FILTER BAR */}
              <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3.5 sm:gap-6 mb-7 sm:mb-10">
                <div className="relative w-full max-w-2xl">
                  <Search
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Search properties..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-white border border-transparent rounded-full py-2.5 sm:py-3 pl-11 sm:pl-12 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-[#7e2b29] shadow-sm"
                  />
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto shrink-0">
                  <span className="text-[10px] font-bold tracking-widest text-gray-700 uppercase shrink-0">
                    SORT BY:
                  </span>
                  <div className="relative flex-1 sm:flex-initial" ref={dropdownRef}>
                    <button
                      onClick={() => setDropdownOpen((o) => !o)}
                      className="flex items-center justify-between gap-3 text-xs font-medium border border-gray-300 text-gray-800 rounded bg-white px-3.5 sm:px-4 py-2 sm:py-2.5 w-full sm:w-56 shadow-sm hover:border-[#7e2b29] transition-colors cursor-pointer"
                    >
                      <span className="truncate">{currentLabel}</span>
                      <ChevronDown
                        size={14}
                        className={`shrink-0 transition-transform ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {dropdownOpen && (
                      <div className="absolute top-full right-0 sm:left-0 sm:right-auto mt-1 bg-white border border-gray-100 rounded-lg shadow-xl z-30 py-1 overflow-hidden w-full min-w-[200px]">
                        {SORT_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => {
                              setSort(opt.value);
                              setDropdownOpen(false);
                            }}
                            className={`w-full flex items-center gap-2 text-left px-4 py-2 text-xs transition-colors cursor-pointer ${
                              sort === opt.value
                                ? "bg-[#f0e9df] text-[#7e2b29] font-semibold"
                                : "text-gray-600 hover:bg-gray-50"
                            }`}
                          >
                            {sort === opt.value && (
                              <Check size={12} className="shrink-0 text-[#7e2b29]" />
                            )}
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* PRODUCTS / PROPERTIES GRID */}
              {paginatedProperties.length === 0 ? (
                <div className="bg-white/80 rounded-2xl p-12 text-center text-sm text-gray-600">
                  No properties match your search query.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedProperties.map((p) => (
                    <div
                      key={p.id}
                      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between"
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-gray-100 relative">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif font-bold text-gray-900 text-base mb-1">
                            {p.title}
                          </h3>
                          <p className="text-xs text-gray-500 line-clamp-2">{p.desc}</p>
                          {p.desc2 && (
                            <p className="text-[11px] font-medium text-[#a45441] mt-1.5 truncate">
                              {p.desc2}
                            </p>
                          )}
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                          <span className="font-bold text-[#7e2b29] text-base">
                            {p.price}
                          </span>
                          <button
                            onClick={() => navigateTo("property-details", p.id)}
                            className="bg-[#7e2b29] hover:bg-[#662321] text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            View Details <ArrowRight size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="flex flex-wrap justify-center items-center gap-1.5 sm:gap-2 mt-8 sm:mt-10">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className={`border border-[#7e2b29] px-3 sm:px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      safePage <= 1
                        ? "opacity-40 cursor-not-allowed text-[#7e2b29]"
                        : "text-[#7e2b29] hover:bg-[#7e2b29] hover:text-white cursor-pointer"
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
                          ? "bg-[#7e2b29] text-white"
                          : "bg-white text-[#7e2b29] hover:bg-[#7e2b29] hover:text-white"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className={`border border-[#7e2b29] px-3 sm:px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      safePage >= totalPages
                        ? "opacity-40 cursor-not-allowed text-[#7e2b29]"
                        : "text-[#7e2b29] hover:bg-[#7e2b29] hover:text-white cursor-pointer"
                    }`}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= VIEW: PROPERTY DETAILS SUBPAGE ================= */}
        {activePage === "property-details" && (
          <div className="bg-[#e8ddc7] min-h-screen pb-10 sm:pb-16 animate-fadeIn">
            <div className="max-w-[1300px] mx-auto px-4 md:px-12 pt-6 sm:pt-8 pb-4">
              <button
                onClick={() => navigateTo("properties")}
                className="text-xs font-bold text-[#7e2b29] hover:underline flex items-center gap-1 mb-3 sm:mb-4 cursor-pointer"
              >
                ← Back to Properties
              </button>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#7e2b29]">
                Property Details
              </h1>
            </div>

            <div className="max-w-[1300px] mx-auto px-4 md:px-12">
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col">
                {/* Top Split Section */}
                <div className="flex flex-col md:flex-row md:min-h-[440px]">
                  {/* Left Image Section */}
                  <div className="flex-1 bg-[#64795c] p-4 sm:p-6 md:p-10 flex items-center justify-center">
                    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden shadow-xl">
                      <img
                        src={selectedProperty.image}
                        alt={selectedProperty.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Right Details Section */}
                  <div className="flex-1 bg-[#7e2b29] p-5 sm:p-6 md:p-12 flex flex-col justify-center text-white relative">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-200 mb-2">
                      {data.detailBadge || "EXCLUSIVE MANDATE"}
                    </span>
                    <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-3 sm:mb-4 font-serif">
                      {selectedProperty.title}
                    </h2>
                    <p className="text-white/90 text-xs md:text-sm leading-relaxed mb-4 font-medium">
                      {selectedProperty.desc}
                    </p>
                    {selectedProperty.desc2 && (
                      <p className="text-amber-100/95 text-xs bg-white/10 px-3.5 py-2 rounded-lg mb-5">
                        {selectedProperty.desc2}
                      </p>
                    )}
                    <div className="flex items-center gap-2 text-xs text-amber-100 mb-5 sm:mb-6">
                      <MapPin size={14} className="text-amber-300 shrink-0" />
                      <span>{data.location || data.address}</span>
                    </div>
                    <div className="mt-auto flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 w-full pt-4 border-t border-white/20">
                      <span className="text-xl sm:text-2xl font-bold text-amber-200">
                        {selectedProperty.price}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {buildWhatsAppHref(
                          data.whatsappNumber || data.phone,
                          selectedProperty.title,
                          data.storeName
                        ) && (
                          <a
                            href={buildWhatsAppHref(
                              data.whatsappNumber || data.phone,
                              selectedProperty.title,
                              data.storeName
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-emerald-600 text-white hover:bg-emerald-700 px-4 py-2 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                          >
                            <MessageCircle size={13} />
                            WhatsApp
                          </a>
                        )}
                        <button
                          onClick={() => navigateTo("contact")}
                          className="bg-white text-[#7e2b29] hover:bg-amber-100 px-5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                        >
                          Schedule Viewing
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Gallery Section (uses Step 2 Business Images) */}
                <div className="bg-white py-7 sm:py-10 px-4 sm:px-6 md:px-16 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#a45441]">
                    Property &amp; Project Gallery
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(galleryPhotos.length > 0
                      ? galleryPhotos
                      : [
                          {
                            id: "g1",
                            url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80",
                            label: "Exterior Architecture",
                          },
                          {
                            id: "g2",
                            url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80",
                            label: "Estate Grounds",
                          },
                        ]
                    ).map((photo, idx) => (
                      <div
                        key={photo.id || idx}
                        className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-gray-100 shadow-sm group"
                      >
                        <img
                          src={photo.url || photo.src}
                          alt={photo.label || `Gallery ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {photo.label && (
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent px-3 py-2">
                            <p className="text-[11px] font-semibold text-white truncate">
                              {photo.label}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: ABOUT / CONTACT SUBPAGE ================= */}
        {(activePage === "about" || activePage === "contact") && (
          <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-8 sm:py-12 animate-fadeIn space-y-7 sm:space-y-10">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[10px] font-bold text-[#a45441] uppercase tracking-wider">
                {activePage === "about" ? data.aboutEyebrow || "OUR LEGACY" : "REACH OUT"}
              </span>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mt-1">
                {activePage === "about" ? `About ${data.storeName}` : "Contact Our Advisory Team"}
              </h1>
              <p className="text-xs md:text-sm text-gray-600 mt-3 leading-relaxed">
                {activePage === "about" ? data.aboutStory || data.description : data.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-[#efe7db]/40 p-5 sm:p-6 rounded-2xl border border-gray-100 text-center break-words">
                <MapPin size={24} className="text-[#a45441] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Head Office</h3>
                <p className="text-xs text-gray-600 mt-1 break-words">{data.address || data.location}</p>
              </div>

              <div className="bg-[#efe7db]/40 p-5 sm:p-6 rounded-2xl border border-gray-100 text-center break-words">
                <Phone size={24} className="text-[#a45441] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Direct Helpline</h3>
                <div className="text-xs text-gray-600 mt-1 space-y-1">
                  {(data.phone || data.whatsappNumber) && (
                    <p>
                      <a
                        href={`tel:${data.phone || data.whatsappNumber}`}
                        className="hover:text-[#a45441] font-medium"
                      >
                        {data.phone || data.whatsappNumber}
                      </a>
                    </p>
                  )}
                  {data.email && (
                    <p>
                      <a href={`mailto:${data.email}`} className="hover:text-[#a45441] break-all">
                        {data.email}
                      </a>
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-[#efe7db]/40 p-5 sm:p-6 rounded-2xl border border-gray-100 text-center">
                <Clock size={24} className="text-[#a45441] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Consultation Hours</h3>
                <p className="text-xs text-gray-600 mt-1">{data.workingHours}</p>
              </div>
            </div>

            {activePage === "about" && galleryPhotos.length > 0 && (
              <div className="pt-4 space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#a45441]">
                      PORTFOLIO SHOWCASE
                    </span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-gray-900 mt-1">
                      Featured Spaces
                    </h2>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {galleryPhotos.map((photo, idx) => (
                    <div
                      key={photo.id || idx}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 shadow-2xs group"
                    >
                      <img
                        src={photo.url || photo.src}
                        alt={photo.label || `Space ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {photo.label && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent px-3 py-2">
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

            <div className="text-center pt-2 sm:pt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => navigateTo("properties")}
                className="w-full sm:w-auto justify-center bg-[#a45441] hover:bg-[#8f3f2d] text-white px-8 py-3 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
              >
                Browse All Properties
              </button>
              {buildWhatsAppHref(
                data.whatsappNumber || data.phone,
                "a property consultation",
                data.storeName
              ) && (
                <a
                  href={buildWhatsAppHref(
                    data.whatsappNumber || data.phone,
                    "a property consultation",
                    data.storeName
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto justify-center bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-xs font-bold transition-all shadow-sm inline-flex items-center gap-2"
                >
                  <MessageCircle size={15} />
                  Chat on WhatsApp
                </a>
              )}
            </div>
          </div>
        )}

        {/* ================= VIEW: HOME (DEFAULT) ================= */}
        {activePage === "home" && (
          <>
            {/* HERO SECTION */}
            <section className="bg-white flex flex-col md:flex-row border-b border-gray-100">
              <div className="flex-1 px-4 sm:px-6 md:px-14 py-8 sm:py-14 flex flex-col justify-center">
                <div className="inline-block border border-gray-200 bg-gray-50 px-3 py-1 rounded-full text-[10px] text-gray-600 font-semibold mb-3 sm:mb-4 self-start">
                  {data.heroBadge || data.category || "Trusted Real Estate Partner"}
                </div>

                <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-3 sm:mb-4">
                  {heroHeadlineLines.line1}
                  {heroHeadlineLines.line2 && (
                    <>
                      <br />
                      <span className="text-[#a45441] italic font-serif">
                        {heroHeadlineLines.line2}
                      </span>
                    </>
                  )}
                </h1>

                <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-sm mb-5 sm:mb-6">
                  {data.description}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    onClick={() => navigateTo("properties")}
                    className="bg-[#b3664d] text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-[#9a543e] transition-colors shadow-sm cursor-pointer text-center"
                  >
                    {data.heroBtnText || "Explore Properties"}
                  </button>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium sm:ml-1">
                    <MapPin size={14} className="text-[#a45441] shrink-0" />
                    <span className="truncate">{data.location || data.address}</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 relative aspect-[16/10] sm:aspect-[4/3] md:aspect-auto min-h-[220px] sm:min-h-[300px]">
                <img
                  src={data.bannerUrl}
                  alt={data.storeName}
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

            {/* WHAT WE OFFER */}
            <section className="bg-[#efe7db]/40 py-9 sm:py-14 px-4 md:px-10">
              <div className="max-w-[1300px] mx-auto text-center">
                <h2 className="text-[#a45441] text-xl md:text-2xl font-bold mb-2">
                  {data.storyTitle || "What We Offer"}
                </h2>
                <p className="text-xs text-gray-500 max-w-md mx-auto mb-6 sm:mb-8">
                  {data.storyText1 ||
                    "Tailored real estate solutions whether you are purchasing, leasing, or investing."}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 text-left">
                  <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-2xs border border-gray-100">
                    <h3 className="font-bold text-sm text-gray-900 mb-2">
                      {data.highlight1Title || "Luxury Residential"}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {data.highlight1Desc ||
                        "Hand-picked villas, townhouses, and waterfront estates matching premium lifestyles."}
                    </p>
                  </div>
                  <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-2xs border border-gray-100">
                    <h3 className="font-bold text-sm text-gray-900 mb-2">
                      {data.highlight2Title || "Commercial Spaces"}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {data.highlight2Desc ||
                        "Grade-A office suites and retail showrooms strategically situated in high-footfall areas."}
                    </p>
                  </div>
                  <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-2xs border border-gray-100">
                    <h3 className="font-bold text-sm text-gray-900 mb-2">
                      {data.highlight3Title || "Property Management"}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {data.highlight3Desc ||
                        "End-to-end tenant vetting, maintenance handling, and seamless rental management."}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* FEATURED ESTATES */}
            <section className="py-9 sm:py-14 px-4 md:px-10 max-w-[1300px] mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-2.5">
                <div>
                  <span className="text-[11px] sm:text-xs font-bold text-[#a45441] uppercase tracking-wider">
                    {data.portfolioBadge || "PORTFOLIO"}
                  </span>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mt-1">
                    {data.servicesSectionTitle || "Featured Properties"}
                  </h2>
                </div>
                <button
                  onClick={() => navigateTo("properties")}
                  className="text-xs font-bold text-[#a45441] hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
                >
                  View All <ArrowRight size={13} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {allProperties.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div className="h-44 overflow-hidden relative bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-sm text-gray-900 line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                          {item.desc}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-base font-extrabold text-[#a45441]">
                          {item.price}
                        </span>
                        <button
                          onClick={() => navigateTo("property-details", item.id)}
                          className="text-xs text-gray-400 group-hover:text-gray-700 flex items-center gap-1 cursor-pointer"
                        >
                          Details <ArrowRight size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#242424] text-white py-8 sm:py-10 px-4 md:px-10 mt-auto">
        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-bold text-base text-white">{data.storeName}</h4>
            <p className="text-xs text-gray-400 mt-1 break-words">
              {data.address || data.location}
            </p>
          </div>

          <div className="text-xs text-gray-400 text-center space-y-1">
            {data.phone && (
              <p>
                <a href={`tel:${data.phone}`} className="hover:text-white transition-colors">
                  Helpline: {data.phone}
                </a>
              </p>
            )}
            {data.email && (
              <p>
                <a href={`mailto:${data.email}`} className="hover:text-white transition-colors break-all">
                  {data.email}
                </a>
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center md:text-right">
            <div className="flex items-center gap-3 text-gray-400">
              {data.social?.instagram && (
                <a
                  href={normalizeExternalHref(data.social.instagram)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-white transition-colors"
                >
                  <Instagram size={16} />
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
                  <Facebook size={16} />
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
                  <Youtube size={16} />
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
                  <Twitter size={16} />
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
                  <Globe size={16} />
                </a>
              )}
            </div>
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} {data.storeName}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
