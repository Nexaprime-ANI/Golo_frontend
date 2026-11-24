"use client";

import React, { useState, useMemo } from "react";
import {
  Coffee,
  Leaf,
  ShieldCheck,
  Heart,
  Truck,
  Gift,
  Sun,
  ArrowRight,
  MapPin,
  Clock,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Search,
  ChevronDown,
  Menu as MenuIcon,
  X as CloseIcon,
} from "lucide-react";
import { useTemplateBusinessData } from "../hooks/useTemplateBusinessData";

const DEFAULT_MENU_ITEMS = [
  {
    id: "c1",
    name: "Citrus Sunbeam Oolong",
    price: "₹240",
    numPrice: 240,
    desc: "A light, floral oolong infused with dried orange peel and a hint of fresh lemongrass.",
    img: "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?auto=format&fit=crop&w=600&q=80",
    tags: ["Popular", "Organic"],
  },
  {
    id: "c2",
    name: "Honey Lemon Hibiscus",
    price: "₹210",
    numPrice: 210,
    desc: "A vibrant ruby infusion with tart hibiscus, local raw forest honey, and fresh lemon zest.",
    img: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=600&q=80",
    tags: ["Best Seller", "Caffeine Free"],
  },
  {
    id: "c3",
    name: "Single Origin Cortado",
    price: "₹180",
    numPrice: 180,
    desc: "Equal parts double espresso extracted from Ethiopian beans and silky micro-foamed milk.",
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
    tags: ["Signature", "House Blend"],
  },
  {
    id: "c4",
    name: "Wildflower Honey Latte",
    price: "₹220",
    numPrice: 220,
    desc: "Locally sourced raw forest honey gently infused with cinnamon bark and double espresso.",
    img: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80",
    tags: ["Popular", "Artisan"],
  },
  {
    id: "c5",
    name: "Artisan Sourdough Croissant",
    price: "₹160",
    numPrice: 160,
    desc: "48-hour slow fermented French butter croissant baked golden and crispy fresh every morning.",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
    tags: ["Freshly Baked", "Organic"],
  },
  {
    id: "c6",
    name: "Golden Earl Grey",
    price: "₹200",
    numPrice: 200,
    desc: "Traditional bergamot-infused black tea elevated with edible gold leaf and citrus oils.",
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
    tags: ["Classic", "Premium"],
  },
];

const TEMPLATE5_DEFAULTS = {
  storeName: "Sand & Saga Cafe",
  tagline: "Artisan Coffee & Bistro",
  description:
    "Where artisanal coffee roasting meets comforting culinary warmth. Sand & Saga Cafe crafts mindful blends, sourdough pastries, and a warm gathering haven.",
  location: "Old Town Square, Heritage Lane",
  address: "Shop 14, Heritage Arcade, Old Town Square",
  phone: "+91 98230 45678",
  whatsappNumber: "+91 98230 45678",
  email: "hello@sandandsagacafe.com",
  workingHours: "Daily: 8:00 AM - 11:00 PM",
  bannerUrl:
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
  subdomain: "sandandsagacafe",
  social: {
    instagram: "instagram.com/sandandsaga",
    facebook: "facebook.com/sandandsaga",
  },
  products: DEFAULT_MENU_ITEMS.slice(0, 3).map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    desc: p.desc,
    img: p.img,
  })),
};

const SORT_OPTIONS = [
  { label: "Price - High to Low", value: "high-to-low" },
  { label: "Price - Low to High", value: "low-to-high" },
  { label: "Alphabetically", value: "alpha" },
  { label: "Recently Added", value: "recent" },
];

/**
 * Template 5 View: Cafe & Restaurant (5 Pages: Home, Menu, Our Story, Contact)
 * Reuses the exact original UI, styling, colors, and layout.
 */
export default function Template5View({
  previewMode = "desktop",
  customData = null,
  subPage = "home",
  onNavigate,
}) {
  const data = useTemplateBusinessData("template5", TEMPLATE5_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const [localSubPage, setLocalSubPage] = useState(subPage || "home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Search & Sort states for Menu page
  const [search, setSearch] = useState("");
  const [sortValue, setSortValue] = useState("high-to-low");
  const [sortOpen, setSortOpen] = useState(false);

  const activePage = subPage || localSubPage;

  const navigateTo = (page) => {
    setLocalSubPage(page);
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(page);
    }
  };

  // Merge form dynamic products into the full cafe menu
  const menuList = useMemo(() => {
    if (data.products && data.products.length > 0) {
      return data.products.map((p, idx) => {
        const rawNum =
          typeof p.rawPrice === "number"
            ? p.rawPrice
            : parseFloat(String(p.price || "").replace(/[^0-9.]/g, "")) || (idx + 1) * 150;
        return {
          id: p.id || `menu-${idx}`,
          name: p.name,
          price: p.price,
          numPrice: rawNum,
          desc: p.desc || "Artisanal preparation made fresh with organic ingredients.",
          img: p.img || DEFAULT_MENU_ITEMS[idx % DEFAULT_MENU_ITEMS.length].img,
          tags: idx % 2 === 0 ? ["House Special", "Fresh"] : ["Chef's Pick"],
        };
      });
    }
    return DEFAULT_MENU_ITEMS;
  }, [data.products]);

  // Filter & sort menu
  const filteredMenu = useMemo(() => {
    let list = menuList.filter((m) =>
      m.name.toLowerCase().includes(search.toLowerCase())
    );

    if (sortValue === "high-to-low") {
      list.sort((a, b) => b.numPrice - a.numPrice);
    } else if (sortValue === "low-to-high") {
      list.sort((a, b) => a.numPrice - b.numPrice);
    } else if (sortValue === "alpha") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [menuList, search, sortValue]);

  const activeSortLabel = SORT_OPTIONS.find((o) => o.value === sortValue)?.label;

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
              <div className="w-7 h-7 bg-[#d4af37] rounded-full flex items-center justify-center text-white">
                <Coffee size={15} />
              </div>
            )}
            <span className="font-serif font-bold text-lg text-[#78350f] tracking-tight ml-1 truncate max-w-[180px]">
              {data.storeName}
            </span>
          </button>

          {!isMobile && (
            <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-gray-500">
              <button
                onClick={() => navigateTo("home")}
                className={`transition-colors cursor-pointer ${
                  activePage === "home" ? "text-[#d4af37] font-bold" : "hover:text-[#d4af37]"
                }`}
              >
                Home
              </button>
              <button
                onClick={() => navigateTo("menu")}
                className={`transition-colors cursor-pointer ${
                  activePage === "menu" ? "text-[#d4af37] font-bold" : "hover:text-[#d4af37]"
                }`}
              >
                Menu
              </button>
              <button
                onClick={() => navigateTo("about")}
                className={`transition-colors cursor-pointer ${
                  activePage === "about" ? "text-[#d4af37] font-bold" : "hover:text-[#d4af37]"
                }`}
              >
                Our Story
              </button>
              <button
                onClick={() => navigateTo("contact")}
                className={`transition-colors cursor-pointer ${
                  activePage === "contact" ? "text-[#d4af37] font-bold" : "hover:text-[#d4af37]"
                }`}
              >
                Contact
              </button>
            </nav>
          )}

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold bg-[#d4af37] text-white px-3 py-1 rounded-full shadow-2xs">
              Dine In / Takeaway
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
              activePage === "home" ? "text-[#d4af37]" : "text-gray-700"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => navigateTo("menu")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "menu" ? "text-[#d4af37]" : "text-gray-700"
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => navigateTo("about")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "about" ? "text-[#d4af37]" : "text-gray-700"
            }`}
          >
            Our Story
          </button>
          <button
            onClick={() => navigateTo("contact")}
            className={`w-full text-left py-2 text-xs font-semibold ${
              activePage === "contact" ? "text-[#d4af37]" : "text-gray-700"
            }`}
          >
            Contact
          </button>
        </div>
      )}

      {/* PAGE SWITCHER */}
      <main className="flex-1">
        {/* ================= VIEW: MENU SUBPAGE ================= */}
        {activePage === "menu" && (
          <div className="bg-white min-h-screen pb-16 animate-fadeIn">
            <div className="max-w-[1200px] mx-auto px-4 md:px-10 pt-10">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-[#d4af37] uppercase">
                    FRESH SIPS & EATS
                  </span>
                  <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#78350f] mt-1">
                    Artisanal Menu
                  </h1>
                </div>
                <button
                  onClick={() => navigateTo("home")}
                  className="text-xs font-bold text-[#d4af37] hover:underline hidden sm:inline"
                >
                  ← Back to Home
                </button>
              </div>

              {/* SEARCH & SORT TOOLBAR */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-gray-100">
                <div className="relative flex-1 max-w-md">
                  <Search
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Search coffee, drinks, pastries..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-full pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-[#d4af37] focus:bg-white"
                  />
                </div>

                <div className="relative">
                  <button
                    onClick={() => setSortOpen(!sortOpen)}
                    className="flex items-center gap-2 text-xs font-medium border border-gray-200 rounded-full px-4 py-2 bg-white hover:bg-gray-50"
                  >
                    <span>Sort: {activeSortLabel}</span>
                    <ChevronDown size={14} className="text-gray-400" />
                  </button>

                  {sortOpen && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-1 z-20">
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => {
                            setSortValue(opt.value);
                            setSortOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-xs ${
                            sortValue === opt.value
                              ? "bg-amber-50 text-[#d4af37] font-bold"
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* MENU GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMenu.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div className="h-44 overflow-hidden relative bg-gray-100">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2.5 left-2.5 flex gap-1.5">
                        {(item.tags || []).map((t) => (
                          <span
                            key={t}
                            className="bg-black/60 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded-full font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif font-bold text-base text-[#78350f]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">
                          {item.desc}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-base font-bold text-[#d4af37]">
                          {item.price}
                        </span>
                        <button
                          onClick={() => navigateTo("contact")}
                          className="text-xs font-bold text-[#78350f] hover:underline"
                        >
                          Order Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: OUR STORY SUBPAGE ================= */}
        {activePage === "about" && (
          <div className="bg-white overflow-hidden pb-16 animate-fadeIn">
            {/* Top Image Collage Strip */}
            <div className="w-full flex h-[220px] md:h-[320px]">
              <div className="w-1/4 h-full">
                <img
                  src="https://images.unsplash.com/photo-1461023058943-0708ce151ed2?auto=format&fit=crop&w=500&q=80"
                  alt="Coffee"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-1/4 h-full">
                <img
                  src="https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=500&q=80"
                  alt="Fries"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-1/4 h-full">
                <img
                  src="https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=500&q=80"
                  alt="Tart"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-1/4 h-full">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"
                  alt="Pizza"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Welcome Section */}
            <section className="bg-[#e8dfb4] py-14 px-6 text-center">
              <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl md:text-5xl font-serif italic font-bold text-white mb-4">
                  Welcome to {data.storeName}
                </h1>
                <p className="text-[#a67c00] text-xs md:text-sm leading-relaxed font-medium">
                  {data.description}
                </p>
              </div>
            </section>

            {/* Our Story Section with Diagonal Clip Path */}
            <section className="relative flex flex-col md:flex-row items-stretch bg-white min-h-[380px]">
              <div className="w-full md:w-1/2 p-8 md:p-14 flex flex-col justify-center">
                <h2 className="text-2xl md:text-3xl font-serif italic font-bold text-[#d4af37] mb-4">
                  Our Culinary Heritage
                </h2>
                <p className="text-gray-700 text-xs md:text-sm leading-loose max-w-md">
                  {data.storeName} began with a simple idea: great coffee and comforting fresh bakes shouldn't be complicated. Every single pour and freshly baked loaf reflects our devotion to quality, warmth, and the community.
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => navigateTo("menu")}
                    className="bg-[#d4af37] text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-[#b8952b] transition-colors"
                  >
                    Explore Our Menu
                  </button>
                </div>
              </div>

              <div className="w-full md:w-1/2 h-[300px] md:h-auto relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${data.bannerUrl})`,
                    clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
                  }}
                />
              </div>
            </section>
          </div>
        )}

        {/* ================= VIEW: CONTACT SUBPAGE ================= */}
        {activePage === "contact" && (
          <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-12 animate-fadeIn space-y-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-[10px] font-bold text-[#d4af37] uppercase tracking-wider">
                JOIN US AT THE CAFE
              </span>
              <h1 className="text-3xl font-serif font-bold text-[#78350f] mt-1">
                Locations & Service Hours
              </h1>
              <p className="text-xs text-gray-500 mt-2">
                We're always brewing fresh cups for our community.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-amber-50/40 p-6 rounded-2xl border border-amber-100 text-center">
                <MapPin size={24} className="text-[#d4af37] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#78350f]">Our Address</h3>
                <p className="text-xs text-gray-600 mt-1">{data.address || data.location}</p>
              </div>

              <div className="bg-amber-50/40 p-6 rounded-2xl border border-amber-100 text-center">
                <Phone size={24} className="text-[#d4af37] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#78350f]">Orders & Takeaway</h3>
                <p className="text-xs text-gray-600 mt-1">{data.phone || data.whatsappNumber}</p>
              </div>

              <div className="bg-amber-50/40 p-6 rounded-2xl border border-amber-100 text-center">
                <Clock size={24} className="text-[#d4af37] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#78350f]">Opening Hours</h3>
                <p className="text-xs text-gray-600 mt-1">{data.workingHours}</p>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: HOME (DEFAULT) ================= */}
        {activePage === "home" && (
          <>
            {/* HERO SECTION */}
            <section className="relative max-w-[1200px] mx-auto px-4 md:px-10 py-12 md:py-16">
              <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14">
                <div className="w-full md:w-1/2">
                  <div className="rounded-[32px] overflow-hidden aspect-square md:aspect-[4/5] shadow-xl border-4 border-amber-50">
                    <img
                      src={data.bannerUrl}
                      alt={data.storeName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <div className="inline-block px-3 py-1 bg-amber-50 text-[#78350f] text-[10px] font-bold rounded-full uppercase tracking-widest mb-3 self-start">
                    {data.category || "ARTISAN COFFEE & BISTRO"}
                  </div>

                  <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#d4af37] leading-tight mb-4">
                    {data.storeName}
                  </h1>

                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-6">
                    {data.description}
                  </p>

                  <div className="space-y-2 mb-6 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={15} className="text-[#d4af37] shrink-0" />
                      <span>{data.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={15} className="text-[#d4af37] shrink-0" />
                      <span>{data.workingHours}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => navigateTo("menu")}
                      className="bg-[#d4af37] hover:bg-[#b8952b] text-white font-bold text-xs px-6 py-2.5 rounded-full transition-all shadow-sm cursor-pointer"
                    >
                      View Full Menu
                    </button>
                    <button
                      onClick={() => navigateTo("about")}
                      className="text-xs font-bold text-[#78350f] hover:underline"
                    >
                      Our Story →
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* CITRUS SWEETS / MENU HIGHLIGHTS */}
            <section className="py-14 px-4 md:px-10 bg-amber-50/30 border-t border-amber-100/50">
              <div className="max-w-[1200px] mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                  <div>
                    <span className="text-xs font-bold text-[#d4af37] uppercase tracking-wider">
                      SEASONAL SELECTIONS
                    </span>
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#78350f] mt-1">
                      Menu Highlights
                    </h2>
                  </div>
                  <button
                    onClick={() => navigateTo("menu")}
                    className="text-xs font-bold text-[#78350f] hover:underline flex items-center gap-1"
                  >
                    Complete Menu <ArrowRight size={13} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {menuList.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-amber-100 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      <div className="h-44 overflow-hidden relative bg-gray-100">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif font-bold text-sm text-[#78350f]">
                            {item.name}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                            {item.desc}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                          <span className="text-sm font-extrabold text-[#d4af37]">
                            {item.price}
                          </span>
                          <button
                            onClick={() => navigateTo("menu")}
                            className="text-xs font-bold text-[#78350f] group-hover:underline cursor-pointer"
                          >
                            Order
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
      <footer className="bg-[#451a03] text-white py-10 px-4 md:px-10 mt-auto">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-serif font-bold text-lg text-amber-200">
              {data.storeName}
            </h4>
            <p className="text-xs text-amber-100/70 mt-1">
              {data.address || data.location}
            </p>
          </div>

          <div className="text-xs text-amber-100/80 text-center">
            {data.phone && <p>Orders: {data.phone}</p>}
            {data.email && <p className="mt-0.5">{data.email}</p>}
          </div>

          <p className="text-xs text-amber-200/60">
            &copy; {new Date().getFullYear()} {data.storeName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
