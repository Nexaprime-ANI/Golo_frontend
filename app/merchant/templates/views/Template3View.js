"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Home as HomeIcon,
  CheckCircle,
  ArrowRight,
  Building,
  Search,
  ChevronDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Menu as MenuIcon,
  X as CloseIcon,
} from "lucide-react";
import { useTemplateBusinessData } from "../hooks/useTemplateBusinessData";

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
  tagline: "Real Estate & Luxury Living",
  description:
    "Explore our curated collection of luxury villas, modern apartments, and premium estates tailored to your unique lifestyle. Your trusted real estate partner.",
  location: "Downtown Boulevard, Metro City",
  address: "742 Evergreen Terrace, Sector 4, Metro City",
  phone: "+91 98765 01234",
  whatsappNumber: "+91 98765 01234",
  email: "contact@auraestates.com",
  workingHours: "Mon-Sat, 9:30 AM - 7:30 PM",
  bannerUrl:
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  subdomain: "auraestates",
  social: {
    instagram: "instagram.com/auraestates",
    facebook: "facebook.com/auraestates",
  },
  products: DEFAULT_PROPERTIES.slice(0, 4).map((p) => ({
    id: p.id,
    name: p.title,
    price: p.price,
    desc: p.desc,
    img: p.image,
  })),
};

const SORT_OPTIONS = [
  { label: "Price - High to Low", value: "high-to-low" },
  { label: "Price - Low to High", value: "low-to-high" },
  { label: "Alphabetically", value: "alpha" },
  { label: "Recently Added", value: "recent" },
];

/**
 * Template 3 View: Real Estate & Property (3 Pages: Home, Properties, Details/Contact)
 * Reuses the exact original UI, styling, colors, and layout.
 */
export default function Template3View({
  previewMode = "desktop",
  customData = null,
  subPage = "home",
  onNavigate,
}) {
  const data = useTemplateBusinessData("template3", TEMPLATE3_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const [localSubPage, setLocalSubPage] = useState(subPage || "home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);

  // Search & Sort states for Properties catalog
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("high-to-low");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activePage = subPage || localSubPage;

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

  // Merge form products with real estate property defaults
  const allProperties = useMemo(() => {
    if (data.products && data.products.length > 0) {
      return data.products.map((p, idx) => {
        const rawNum =
          typeof p.rawPrice === "number"
            ? p.rawPrice
            : parseFloat(String(p.price || "").replace(/[^0-9.]/g, "")) || (idx + 1) * 15000000;
        return {
          id: p.id || `prop-${idx}`,
          title: p.name,
          price: p.price,
          numPrice: rawNum,
          desc: p.desc || "Exquisite architectural design with premium amenities and prime location.",
          image: p.img || DEFAULT_PROPERTIES[idx % DEFAULT_PROPERTIES.length].image,
        };
      });
    }
    return DEFAULT_PROPERTIES;
  }, [data.products]);

  // Filtered properties for catalog
  const filteredProperties = useMemo(() => {
    let list = allProperties.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "high-to-low") {
      list.sort((a, b) => b.numPrice - a.numPrice);
    } else if (sort === "low-to-high") {
      list.sort((a, b) => a.numPrice - b.numPrice);
    } else if (sort === "alpha") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [allProperties, search, sort]);

  const currentLabel = SORT_OPTIONS.find((o) => o.value === sort)?.label;

  const selectedProperty =
    allProperties.find((p) => p.id === selectedPropertyId) || allProperties[0];

  return (
    <div className="w-full min-h-screen bg-white font-sans text-gray-800 antialiased flex flex-col justify-between">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-[1300px] mx-auto px-4 md:px-10 h-16 flex items-center justify-between">
          <button
            onClick={() => navigateTo("home")}
            className="flex items-center gap-2 cursor-pointer text-left"
          >
            {data.logoUrl ? (
              <img
                src={data.logoUrl}
                alt={data.storeName}
                className="w-7 h-7 rounded-full object-cover"
              />
            ) : (
              <div className="w-7 h-7 bg-[#a45441] rounded-lg flex items-center justify-center text-white">
                <Building size={16} />
              </div>
            )}
            <span className="font-serif font-bold text-lg text-gray-900 tracking-tight ml-1 truncate max-w-[180px]">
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

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateTo("contact")}
              className="text-[11px] font-bold bg-[#a45441] text-white px-3 py-1 rounded-full shadow-2xs hover:bg-[#8f3f2d] transition-colors cursor-pointer"
            >
              Enquire
            </button>
            {isMobile && (
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-1.5 text-gray-600 hover:text-gray-900"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      {isMobile && isMobileMenuOpen && (
        <div className="bg-white border-b border-gray-200 px-5 py-3 space-y-2 sticky top-16 z-30 shadow-md">
          <button
            onClick={() => navigateTo("home")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "home" ? "text-[#a45441]" : "text-gray-700"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => navigateTo("properties")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "properties" ? "text-[#a45441]" : "text-gray-700"
            }`}
          >
            Properties
          </button>
          <button
            onClick={() => navigateTo("about")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "about" ? "text-[#a45441]" : "text-gray-700"
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => navigateTo("contact")}
            className={`w-full text-left py-2 text-xs font-semibold ${
              activePage === "contact" ? "text-[#a45441]" : "text-gray-700"
            }`}
          >
            Contact
          </button>
        </div>
      )}

      {/* PAGE SWITCHER */}
      <main className="flex-1">
        {/* ================= VIEW: PROPERTIES SUBPAGE ================= */}
        {activePage === "properties" && (
          <div className="bg-[#e2d5c3] min-h-screen py-10 px-4 md:px-12 animate-fadeIn">
            <div className="max-w-[1400px] mx-auto">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#7e2b29]">
                    Exclusive Properties
                  </h1>
                  <p className="text-xs text-gray-700 mt-1">
                    Explore curated listings from {data.storeName}.
                  </p>
                </div>
                <button
                  onClick={() => navigateTo("home")}
                  className="text-xs font-bold text-[#7e2b29] hover:underline hidden sm:inline"
                >
                  ← Back to Home
                </button>
              </div>

              {/* FILTER BAR */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
                <div className="relative w-full max-w-2xl">
                  <Search
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Search collection..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-white border border-transparent rounded-full py-3 pl-12 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-[#7e2b29] shadow-sm"
                  />
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-[10px] font-bold tracking-widest text-gray-700 uppercase">
                    SORT BY:
                  </span>
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setDropdownOpen((o) => !o)}
                      className="flex items-center justify-between gap-4 text-xs font-medium border border-gray-300 text-gray-800 rounded bg-white px-4 py-2.5 w-56 shadow-sm hover:border-[#7e2b29] transition-colors"
                    >
                      {currentLabel}
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {dropdownOpen && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-xl z-30 py-1 overflow-hidden">
                        {SORT_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => {
                              setSort(opt.value);
                              setDropdownOpen(false);
                            }}
                            className={`w-full flex items-center gap-2 text-left px-4 py-2 text-xs transition-colors ${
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((p) => (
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
            </div>
          </div>
        )}

        {/* ================= VIEW: PROPERTY DETAILS SUBPAGE ================= */}
        {activePage === "property-details" && (
          <div className="bg-[#e8ddc7] min-h-screen pb-16 animate-fadeIn">
            <div className="max-w-[1300px] mx-auto px-4 md:px-12 pt-8 pb-4">
              <button
                onClick={() => navigateTo("properties")}
                className="text-xs font-bold text-[#7e2b29] hover:underline flex items-center gap-1 mb-4"
              >
                ← Back to Properties
              </button>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#7e2b29]">
                Property Details
              </h1>
            </div>

            <div className="max-w-[1300px] mx-auto px-4 md:px-12">
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col">
                {/* Top Split Section */}
                <div className="flex flex-col md:flex-row min-h-[440px]">
                  {/* Left Image Section */}
                  <div className="flex-1 bg-[#64795c] p-6 md:p-10 flex items-center justify-center">
                    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden shadow-xl">
                      <img
                        src={selectedProperty.image}
                        alt={selectedProperty.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Right Details Section */}
                  <div className="flex-1 bg-[#7e2b29] p-6 md:p-12 flex flex-col justify-center text-white relative">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-200 mb-2">
                      EXCLUSIVE MANDATE
                    </span>
                    <h2 className="text-2xl md:text-4xl font-bold mb-4 font-serif">
                      {selectedProperty.title}
                    </h2>
                    <p className="text-white/90 text-xs md:text-sm leading-relaxed mb-6 font-medium">
                      {selectedProperty.desc}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-amber-100 mb-6">
                      <MapPin size={14} className="text-amber-300" />
                      <span>{data.location}</span>
                    </div>
                    <div className="mt-auto flex items-center justify-between w-full pt-4 border-t border-white/20">
                      <span className="text-2xl font-bold text-amber-200">
                        {selectedProperty.price}
                      </span>
                      <button
                        onClick={() => navigateTo("contact")}
                        className="bg-white text-[#7e2b29] hover:bg-amber-100 px-5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                      >
                        Schedule Viewing
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom Gallery Section */}
                <div className="bg-white py-10 px-6 md:px-16 flex items-center justify-between gap-4">
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="aspect-[16/9] w-full rounded-xl overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80"
                        alt="Gallery 1"
                        className="w-full h-full object-cover shadow-sm"
                      />
                    </div>
                    <div className="aspect-[16/9] w-full rounded-xl overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
                        alt="Gallery 2"
                        className="w-full h-full object-cover shadow-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: ABOUT / CONTACT SUBPAGE ================= */}
        {(activePage === "about" || activePage === "contact") && (
          <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-12 animate-fadeIn space-y-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-[10px] font-bold text-[#a45441] uppercase tracking-wider">
                {activePage === "about" ? "OUR LEGACY" : "REACH OUT"}
              </span>
              <h1 className="text-3xl font-serif font-bold text-gray-900 mt-1">
                {activePage === "about" ? `About ${data.storeName}` : "Contact Our Advisory Team"}
              </h1>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                {data.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#efe7db]/40 p-6 rounded-2xl border border-gray-100 text-center">
                <MapPin size={24} className="text-[#a45441] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Head Office</h3>
                <p className="text-xs text-gray-600 mt-1">{data.address || data.location}</p>
              </div>

              <div className="bg-[#efe7db]/40 p-6 rounded-2xl border border-gray-100 text-center">
                <Phone size={24} className="text-[#a45441] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Direct Helpline</h3>
                <p className="text-xs text-gray-600 mt-1">{data.phone || data.whatsappNumber}</p>
              </div>

              <div className="bg-[#efe7db]/40 p-6 rounded-2xl border border-gray-100 text-center">
                <Clock size={24} className="text-[#a45441] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Consultation Hours</h3>
                <p className="text-xs text-gray-600 mt-1">{data.workingHours}</p>
              </div>
            </div>

            <div className="text-center pt-4">
              <button
                onClick={() => navigateTo("properties")}
                className="bg-[#a45441] hover:bg-[#8f3f2d] text-white px-8 py-3 rounded-xl text-xs font-bold transition-all shadow-sm"
              >
                Browse All Properties
              </button>
            </div>
          </div>
        )}

        {/* ================= VIEW: HOME (DEFAULT) ================= */}
        {activePage === "home" && (
          <>
            {/* HERO SECTION */}
            <section className="bg-white flex flex-col md:flex-row border-b border-gray-100">
              <div className="flex-1 px-6 md:px-14 py-14 flex flex-col justify-center">
                <div className="inline-block border border-gray-200 bg-gray-50 px-3 py-1 rounded-full text-[10px] text-gray-600 font-semibold mb-4 self-start">
                  Trusted Real Estate Partner
                </div>

                <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
                  Find Your <br />
                  <span className="text-[#a45441] italic font-serif">Perfect</span> Home <br />
                  with{" "}
                  <span className="text-[#a45441] italic font-serif">
                    {data.storeName}.
                  </span>
                </h1>

                <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-sm mb-6">
                  {data.description}
                </p>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => navigateTo("properties")}
                    className="bg-[#b3664d] text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-[#9a543e] transition-colors shadow-sm cursor-pointer"
                  >
                    Explore Properties
                  </button>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium ml-2">
                    <MapPin size={14} className="text-[#a45441]" />
                    <span className="truncate max-w-[160px]">{data.location}</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 relative aspect-[4/3] md:aspect-auto min-h-[300px]">
                <img
                  src={data.bannerUrl}
                  alt={data.storeName}
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

            {/* WHAT WE OFFER */}
            <section className="bg-[#efe7db]/40 py-14 px-4 md:px-10">
              <div className="max-w-[1300px] mx-auto text-center">
                <h2 className="text-[#a45441] text-xl md:text-2xl font-bold mb-2">
                  What We Offer
                </h2>
                <p className="text-xs text-gray-500 max-w-md mx-auto mb-8">
                  Tailored real estate solutions whether you are purchasing, leasing, or investing.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                  <div className="bg-white p-6 rounded-2xl shadow-2xs border border-gray-100">
                    <h3 className="font-bold text-sm text-gray-900 mb-2">
                      Luxury Residential
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Hand-picked villas, townhouses, and waterfront estates matching premium lifestyles.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-2xs border border-gray-100">
                    <h3 className="font-bold text-sm text-gray-900 mb-2">
                      Commercial Spaces
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Grade-A office suites and retail showrooms strategically situated in high-footfall areas.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-2xs border border-gray-100">
                    <h3 className="font-bold text-sm text-gray-900 mb-2">
                      Property Management
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      End-to-end tenant vetting, maintenance handling, and seamless rental management.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* FEATURED ESTATES */}
            <section className="py-14 px-4 md:px-10 max-w-[1300px] mx-auto">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <span className="text-xs font-bold text-[#a45441] uppercase tracking-wider">
                    PORTFOLIO
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">
                    Featured Properties
                  </h2>
                </div>
                <button
                  onClick={() => navigateTo("properties")}
                  className="text-xs font-bold text-[#a45441] hover:underline flex items-center gap-1"
                >
                  View All <ArrowRight size={13} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
      <footer className="bg-[#242424] text-white py-10 px-4 md:px-10 mt-auto">
        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-bold text-base text-white">{data.storeName}</h4>
            <p className="text-xs text-gray-400 mt-1">
              {data.address || data.location}
            </p>
          </div>

          <div className="text-xs text-gray-400 text-center">
            {data.phone && <p>Helpline: {data.phone}</p>}
            {data.email && <p className="mt-0.5">{data.email}</p>}
          </div>

          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} {data.storeName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
