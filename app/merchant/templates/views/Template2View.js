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
  Camera,
  ArrowRight,
  Search,
  ChevronDown,
  Menu as MenuIcon,
  X as CloseIcon,
  Sparkles,
  Award,
} from "lucide-react";
import { useTemplateBusinessData } from "../hooks/useTemplateBusinessData";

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
  description:
    "Experience a hand-picked collection where timeless sophistication meets contemporary comfort. Aura Studio is your sanctuary for premium style and breathtaking photography.",
  location: "124 Fashion Ave, Milan, IT",
  address: "124 Fashion Ave, Milan, IT",
  phone: "+39 02 8901 2345",
  whatsappNumber: "+39 02 8901 2345",
  email: "hello@aurastudio.com",
  workingHours: "Mon-Sat, 10am - 8pm",
  bannerUrl:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
  subdomain: "aurastudio",
  social: {
    instagram: "instagram.com/aurastudio",
    facebook: "facebook.com/aurastudio",
    twitter: "twitter.com/aurastudio",
  },
  products: DEFAULT_SERVICES.slice(0, 4).map((s) => ({
    id: s.id,
    name: s.name,
    price: s.price,
    desc: s.desc1,
    img: s.img,
  })),
};

/**
 * Template 2 View: Photography & Studio (2 Pages: Home, Services, About)
 * Reuses the exact original UI, styling, colors, and layout.
 */
export default function Template2View({
  previewMode = "desktop",
  customData = null,
  subPage = "home",
  onNavigate,
}) {
  const data = useTemplateBusinessData("template2", TEMPLATE2_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const [localSubPage, setLocalSubPage] = useState(subPage || "home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Search & Sort states for Services page
  const [search, setSearch] = useState("");
  const [sortValue, setSortValue] = useState("price_desc");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activePage = subPage || localSubPage;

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

  // Merge dynamic business form products into full services catalog
  const fullServices = useMemo(() => {
    if (data.products && data.products.length > 0) {
      return data.products.map((p, idx) => {
        const rawNum =
          typeof p.rawPrice === "number"
            ? p.rawPrice
            : parseFloat(String(p.price || "").replace(/[^0-9.]/g, "")) || (idx + 1) * 2000;
        return {
          id: p.id || `dyn-${idx}`,
          name: p.name,
          price: p.price,
          numPrice: rawNum,
          desc1: p.desc || "Professional studio photography package tailored to your needs.",
          desc2: "High-resolution edited delivery with full commercial reproduction rights.",
          img: p.img || DEFAULT_SERVICES[idx % DEFAULT_SERVICES.length].img,
        };
      });
    }
    return DEFAULT_SERVICES;
  }, [data.products]);

  // Filter & sort services
  const filteredServices = useMemo(() => {
    let list = fullServices.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase())
    );

    if (sortValue === "price_desc") {
      list.sort((a, b) => b.numPrice - a.numPrice);
    } else if (sortValue === "price_asc") {
      list.sort((a, b) => a.numPrice - b.numPrice);
    } else if (sortValue === "alpha_asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortValue === "alpha_desc") {
      list.sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [fullServices, search, sortValue]);

  const activeSortLabel = SORT_OPTIONS.find((o) => o.value === sortValue)?.label;

  return (
    <div className="w-full min-h-screen bg-[#faf9f6] font-sans text-gray-800 antialiased flex flex-col justify-between">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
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
              <div className="w-6 h-6 border-2 border-[#819973] rotate-45 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-[#819973] rounded-full" />
              </div>
            )}
            <span className="font-serif font-bold text-lg text-[#819973] tracking-wide ml-1 truncate max-w-[180px]">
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

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-[#819973] border border-[#819973] px-3 py-1 rounded-full">
              Studio Open
            </span>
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
              activePage === "home" ? "text-[#819973]" : "text-gray-700"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => navigateTo("services")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "services" ? "text-[#819973]" : "text-gray-700"
            }`}
          >
            Services
          </button>
          <button
            onClick={() => navigateTo("about")}
            className={`w-full text-left py-2 text-xs font-semibold ${
              activePage === "about" ? "text-[#819973]" : "text-gray-700"
            }`}
          >
            About Us
          </button>
        </div>
      )}

      {/* PAGE CONTENT SWITCHER */}
      <main className="flex-1">
        {/* ================= VIEW: SERVICES SUBPAGE ================= */}
        {activePage === "services" && (
          <div className="max-w-[1400px] mx-auto px-4 md:px-12 py-10 animate-fadeIn">
            {/* Header / Breadcrumb */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#819973] uppercase">
                  AURA PORTFOLIO
                </span>
                <h1 className="text-3xl md:text-4xl font-serif text-[#2a3623] mt-1">
                  Our Photography Services
                </h1>
                <p className="text-xs text-gray-500 mt-1 max-w-md">
                  Browse our packages or search to find the ideal setup for your next session.
                </p>
              </div>
              <button
                onClick={() => navigateTo("home")}
                className="text-xs font-bold text-[#819973] hover:underline hidden sm:inline"
              >
                ← Back to Home
              </button>
            </div>

            {/* FILTER / SEARCH BAR */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8 border-b border-gray-200 pb-8">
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

              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">
                  SORT BY:
                </span>
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen((v) => !v)}
                    className="flex items-center justify-between gap-4 text-xs font-medium border border-[#d3a165] text-gray-800 rounded px-4 py-2 w-52 bg-white hover:bg-[#fdf7f0] transition-colors"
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
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded shadow-xl z-20 py-1 min-w-[220px]">
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => {
                            setSortValue(opt.value);
                            setDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-xs flex items-center gap-2 transition-colors ${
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
            <div className="bg-[#f0eadd] rounded-2xl p-6 md:p-10 mb-10">
              {filteredServices.length === 0 ? (
                <p className="text-center text-gray-500 py-12 text-sm">
                  No services match your search query.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredServices.map((service) => (
                    <div
                      key={service.id}
                      className="bg-white rounded-[24px] p-4 flex flex-col hover:-translate-y-1 transition-transform shadow-2xs"
                    >
                      <div className="aspect-[4/5] rounded-xl overflow-hidden mb-4">
                        <img
                          src={service.img}
                          alt={service.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex justify-between items-start mb-2 px-1">
                        <h3 className="font-serif font-bold text-gray-900 text-sm w-2/3 leading-tight">
                          {service.name}
                        </h3>
                        <span className="font-bold text-gray-900 text-sm">
                          {service.price}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 mb-1 px-1 leading-relaxed">
                        {service.desc1}
                      </p>
                      <p className="text-[11px] text-gray-400 mb-3 px-1 leading-relaxed">
                        {service.desc2}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* PAGINATION */}
              <div className="flex justify-center items-center gap-2 mt-10">
                <button className="border border-[#d3a165] text-[#d3a165] px-4 py-1.5 rounded-lg text-xs font-bold mr-2 hover:bg-[#d3a165] hover:text-white transition-colors">
                  Previous
                </button>
                <button className="w-8 h-8 rounded-lg bg-[#d3a165] text-white text-xs font-bold">
                  1
                </button>
                <button className="w-8 h-8 rounded-lg text-[#d3a165] text-xs font-bold hover:bg-[#d3a165] hover:text-white transition-colors">
                  2
                </button>
                <button className="border border-[#d3a165] text-[#d3a165] px-4 py-1.5 rounded-lg text-xs font-bold ml-2 hover:bg-[#d3a165] hover:text-white transition-colors">
                  Next
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: ABOUT US SUBPAGE ================= */}
        {activePage === "about" && (
          <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-12 animate-fadeIn space-y-12">
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="w-full md:w-1/2 aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={data.bannerUrl}
                  alt={data.storeName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-5">
                <span className="text-[10px] font-bold tracking-widest text-[#819973] uppercase">
                  OUR ESSENCE
                </span>
                <h1 className="text-3xl md:text-5xl font-serif text-[#2a3623] leading-tight">
                  Crafting Timeless Moments Since Inception
                </h1>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  {data.description}
                </p>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-2xs">
                    <p className="text-2xl font-serif font-bold text-[#819973]">1,200+</p>
                    <p className="text-xs text-gray-500 mt-0.5">Sessions Captured</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-2xs">
                    <p className="text-2xl font-serif font-bold text-[#819973]">15+</p>
                    <p className="text-xs text-gray-500 mt-0.5">Studio Awards</p>
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => navigateTo("services")}
                    className="bg-[#819973] text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-[#6c825f] transition-colors"
                  >
                    View Our Services
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: HOME (DEFAULT) ================= */}
        {activePage === "home" && (
          <>
            {/* HERO SECTION */}
            <section className="max-w-[1300px] mx-auto px-4 md:px-10 py-12 md:py-20 w-full flex flex-col lg:flex-row items-center gap-10">
              <div className="flex-1 space-y-6">
                <div className="inline-block border border-yellow-200 bg-amber-50 px-3.5 py-1 rounded-full text-[10px] font-bold text-yellow-700 tracking-widest uppercase">
                  {data.category || "AURA STUDIO"}
                </div>

                <h1 className="text-4xl md:text-6xl font-serif text-[#2a3623] leading-tight">
                  Capturing <br />
                  <span className="text-[#819973] italic font-light">Life's Radiance</span>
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
                        {data.location}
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
                    className="bg-[#819973] hover:bg-[#6c825f] text-white text-xs font-bold px-7 py-3 rounded-full transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                  >
                    <span>Explore Our Portfolios</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              <div className="flex-1 w-full relative">
                <div className="relative aspect-[4/5] max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <img
                    src={data.bannerUrl}
                    alt={data.storeName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* SERVICES PREVIEW SECTION */}
            <section className="bg-white py-16 px-4 md:px-10 border-t border-gray-100">
              <div className="max-w-[1300px] mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
                  <div>
                    <span className="text-xs font-bold text-[#819973] uppercase tracking-widest">
                      OUR EXPERTISE
                    </span>
                    <h2 className="text-2xl md:text-3xl font-serif text-[#2a3623] mt-1">
                      Curated Photography Services
                    </h2>
                  </div>
                  <button
                    onClick={() => navigateTo("services")}
                    className="text-xs font-bold text-[#819973] hover:underline flex items-center gap-1 self-start sm:self-auto"
                  >
                    View All Services <ArrowRight size={13} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {fullServices.slice(0, 4).map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#faf9f6] rounded-2xl overflow-hidden border border-gray-100 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      <div className="h-44 overflow-hidden bg-gray-100 relative">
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
      <footer className="bg-[#1c2d27] text-white py-12 px-4 md:px-10 mt-auto">
        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-serif font-bold text-lg text-white">
              {data.storeName}
            </h4>
            <p className="text-xs text-gray-400 mt-1 max-w-sm">
              {data.address || data.location}
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs text-gray-300">
            {data.phone && <span>Tel: {data.phone}</span>}
            {data.email && <span>Email: {data.email}</span>}
          </div>

          <div className="flex items-center gap-4 text-gray-400">
            {data.social?.instagram && <Instagram size={17} />}
            {data.social?.facebook && <Facebook size={17} />}
            {data.social?.twitter && <Twitter size={17} />}
          </div>
        </div>
      </footer>
    </div>
  );
}
