"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Coffee,
  ArrowRight,
  MapPin,
  Clock,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  Globe,
  MessageCircle,
  Search,
  ChevronDown,
  Menu as MenuIcon,
  X as CloseIcon,
} from "lucide-react";
import { useTemplateBusinessData } from "../hooks/useTemplateBusinessData";

function normalizeExternalHref(url) {
  if (!url || typeof url !== "string") return "#";
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function buildWhatsAppHref(number, itemName, storeName) {
  const digits = String(number || "").replace(/[^0-9]/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(
    `Hi ${storeName || "Cafe"}, I would like to order ${itemName || "from your menu"}.`
  );
  return `https://wa.me/${digits}?text=${text}`;
}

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
  tagline: "Restaurant & Cafe",
  category: "Restaurant & Cafe",
  description:
    "Where artisanal coffee roasting meets comforting culinary warmth. Sand & Saga Cafe crafts mindful blends, sourdough pastries, and a warm gathering haven.",
  location: "Rajarampuri, Kolhapur",
  address: "Shop 14, Heritage Arcade, Rajarampuri, Kolhapur",
  phone: "+91 98230 45678",
  whatsappNumber: "+91 98230 45678",
  email: "hello@sandandsagacafe.in",
  workingHours: "Daily: 8:00 AM - 11:00 PM",
  bannerUrl:
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
  storyImg:
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
  subdomain: "sandandsagacafe",
  statusBadge: "Dine In / Takeaway",
  heroBadge: "ARTISAN COFFEE & BISTRO",
  heroHeadline: "Sand & Saga Cafe",
  heroBtnText: "View Full Menu",
  servicesEyebrow: "SEASONAL SELECTIONS",
  servicesSectionTitle: "Menu Highlights",
  portfolioBadge: "FRESH SIPS & EATS",
  portfolioTitle: "Artisanal Menu",
  portfolioSubtitle: "Small-batch brews, warm bakes, and seasonal kitchen plates.",
  welcomeHeadline: "Welcome to Sand & Saga Cafe",
  storyTitle: "Our Culinary Heritage",
  aboutStory:
    "Sand & Saga Cafe began with a simple idea: great coffee and comforting fresh bakes shouldn't be complicated. Every single pour and freshly baked loaf reflects our devotion to quality, warmth, and the community.",
  aboutBtnText: "Explore Our Menu",
  contactHeadline: "Locations & Service Hours",
  contactSubtitle: "We're always brewing fresh cups for our community.",
  social: {
    instagram: "instagram.com/sandandsaga",
    facebook: "facebook.com/sandandsaga",
    youtube: "https://youtube.com/@sandandsagacafe",
    otherLink: "https://www.sandandsagacafe.in",
  },
  products: DEFAULT_MENU_ITEMS.slice(0, 3).map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    desc: p.desc,
    img: p.img,
    tags: p.tags,
  })),
};

const ITEMS_PER_PAGE = 6;

const SORT_OPTIONS = [
  { label: "Price - High to Low", value: "high-to-low" },
  { label: "Price - Low to High", value: "low-to-high" },
  { label: "Alphabetically", value: "alpha" },
  { label: "Recently Added", value: "recent" },
];

/**
 * Template 5 View: Cafe & Restaurant (Multi-Page: Home, Menu, Our Story, Contact)
 * Preserves the exact visual styling while binding every customizable field and interaction.
 */
export default function Template5View({
  previewMode = "desktop",
  customData = null,
  subPage,
  onNavigate,
}) {
  const data = useTemplateBusinessData("template5", TEMPLATE5_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const [localSubPage, setLocalSubPage] = useState(subPage || "home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Search, Sort & Pagination states for Menu page
  const [search, setSearch] = useState("");
  const [sortValue, setSortValue] = useState("high-to-low");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef(null);

  const activePage = onNavigate ? (subPage || localSubPage) : localSubPage;

  const navigateTo = (page) => {
    setLocalSubPage(page);
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(page);
    }
  };

  useEffect(() => {
    function handleOutside(e) {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, sortValue, activePage]);

  // Merge form dynamic products into the full cafe menu
  const menuList = useMemo(() => {
    if (data.products && data.products.length > 0) {
      return data.products.map((p, idx) => {
        const rawNum =
          typeof p.rawPrice === "number"
            ? p.rawPrice
            : parseFloat(String(p.price || "").replace(/[^0-9.]/g, "")) || (idx + 1) * 150;
        const parsedTags = Array.isArray(p.tags)
          ? p.tags
          : typeof p.tags === "string" && p.tags.trim()
          ? p.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : idx % 2 === 0
          ? ["House Special", "Fresh"]
          : ["Chef's Pick"];
        return {
          id: p.id || `menu-${idx}`,
          name: p.name,
          price: p.price,
          numPrice: rawNum,
          desc: p.desc1 || p.desc || "Artisanal preparation made fresh with organic ingredients.",
          desc2: p.desc2 || "",
          img: p.img || DEFAULT_MENU_ITEMS[idx % DEFAULT_MENU_ITEMS.length].img,
          tags: parsedTags,
        };
      });
    }
    return DEFAULT_MENU_ITEMS;
  }, [data.products]);

  // Filter & sort menu
  const filteredMenu = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = menuList.filter(
      (m) =>
        !q ||
        m.name.toLowerCase().includes(q) ||
        String(m.desc || "").toLowerCase().includes(q) ||
        (m.tags || []).some((t) => String(t).toLowerCase().includes(q))
    );

    if (sortValue === "high-to-low") {
      list = [...list].sort((a, b) => b.numPrice - a.numPrice);
    } else if (sortValue === "low-to-high") {
      list = [...list].sort((a, b) => a.numPrice - b.numPrice);
    } else if (sortValue === "alpha") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortValue === "recent") {
      list = [...list].reverse();
    }
    return list;
  }, [menuList, search, sortValue]);

  const totalPages = Math.max(1, Math.ceil(filteredMenu.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedMenu = useMemo(() => {
    const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredMenu.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  }, [filteredMenu, safePage]);

  const activeSortLabel = SORT_OPTIONS.find((o) => o.value === sortValue)?.label;

  const collagePhotos = useMemo(() => {
    if (Array.isArray(data.businessImages) && data.businessImages.length > 0) {
      return data.businessImages.filter((img) => img && (img.url || img.src));
    }
    return [
      {
        id: "f1",
        url: "https://images.unsplash.com/photo-1461023058943-0708ce151ed2?auto=format&fit=crop&w=500&q=80",
        label: "Signature Pour",
      },
      {
        id: "f2",
        url: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=500&q=80",
        label: "Warm Plates",
      },
      {
        id: "f3",
        url: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=500&q=80",
        label: "Fresh Tarts",
      },
      {
        id: "f4",
        url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80",
        label: "Stone-Baked",
      },
    ];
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
              <div className="w-7 h-7 bg-[#d4af37] rounded-full flex items-center justify-center text-white shrink-0">
                <Coffee size={15} />
              </div>
            )}
            <span className="font-serif font-bold text-base sm:text-lg text-[#78350f] tracking-tight ml-0.5 truncate max-w-[130px] sm:max-w-[200px]">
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

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="text-[10px] sm:text-[11px] font-bold bg-[#d4af37] text-white px-2.5 sm:px-3 py-1 rounded-full shadow-2xs whitespace-nowrap">
              {data.statusBadge || "Dine In / Takeaway"}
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
            { id: "menu", label: "Menu" },
            { id: "about", label: "Our Story" },
            { id: "contact", label: "Contact" },
          ].map((navItem) => (
            <button
              key={navItem.id}
              type="button"
              onClick={() => navigateTo(navItem.id)}
              className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer block ${
                activePage === navItem.id
                  ? "text-[#78350f] bg-amber-50 font-bold border-l-2 border-[#d4af37]"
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
        {/* ================= VIEW: MENU SUBPAGE ================= */}
        {activePage === "menu" && (
          <div className="bg-white min-h-screen pb-10 sm:pb-16 animate-fadeIn">
            <div className="max-w-[1200px] mx-auto px-4 md:px-10 pt-6 sm:pt-10">
              <div className="mb-6 flex flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-[#d4af37] uppercase">
                    {data.portfolioBadge || "FRESH SIPS & EATS"}
                  </span>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#78350f] mt-1">
                    {data.portfolioTitle || "Artisanal Menu"}
                  </h1>
                  {data.portfolioSubtitle && (
                    <p className="text-xs text-gray-500 mt-1 max-w-md">
                      {data.portfolioSubtitle}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => navigateTo("home")}
                  className="text-xs font-bold text-[#d4af37] hover:underline cursor-pointer shrink-0"
                >
                  ← Back to Home
                </button>
              </div>

              {/* SEARCH & SORT TOOLBAR */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 sm:gap-4 mb-6 sm:mb-8 pb-4 border-b border-gray-100">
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

                <div className="relative w-full md:w-auto" ref={sortRef}>
                  <button
                    onClick={() => setSortOpen((o) => !o)}
                    className="w-full md:w-auto flex items-center justify-between gap-2 text-xs font-medium border border-gray-200 rounded-full px-4 py-2 bg-white hover:bg-gray-50 cursor-pointer"
                  >
                    <span>Sort: {activeSortLabel}</span>
                    <ChevronDown
                      size={14}
                      className={`text-gray-400 transition-transform ${
                        sortOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {sortOpen && (
                    <div className="absolute right-0 top-full mt-1 w-full sm:w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-1 z-20">
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => {
                            setSortValue(opt.value);
                            setSortOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-xs cursor-pointer ${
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
              {paginatedMenu.length === 0 ? (
                <div className="bg-amber-50/40 border border-dashed border-amber-200 rounded-2xl p-10 text-center space-y-3">
                  <p className="text-sm font-semibold text-[#78350f]">
                    No menu items match your search.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="text-xs font-bold text-[#d4af37] hover:underline cursor-pointer"
                  >
                    Show All Items
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedMenu.map((item) => {
                    const waHref = buildWhatsAppHref(
                      data.whatsappNumber || data.phone,
                      item.name,
                      data.storeName
                    );
                    return (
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
                          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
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
                            {item.desc2 && (
                              <p className="text-[11px] font-medium text-[#b8952b] mt-1.5 truncate">
                                {item.desc2}
                              </p>
                            )}
                          </div>
                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                            <span className="text-base font-bold text-[#d4af37]">
                              {item.price}
                            </span>
                            <div className="flex items-center gap-2">
                              {waHref && (
                                <a
                                  href={waHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Order ${item.name} on WhatsApp`}
                                  className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors"
                                >
                                  <MessageCircle size={14} />
                                </a>
                              )}
                              <button
                                onClick={() => navigateTo("contact")}
                                className="text-xs font-bold text-[#78350f] hover:underline cursor-pointer"
                              >
                                Order Now
                              </button>
                            </div>
                          </div>
                        </div>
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
                    className={`border border-[#d4af37] px-3 sm:px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      safePage <= 1
                        ? "opacity-40 cursor-not-allowed text-[#d4af37]"
                        : "text-[#78350f] hover:bg-[#d4af37] hover:text-white cursor-pointer"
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
                          ? "bg-[#d4af37] text-white"
                          : "bg-amber-50 text-[#78350f] hover:bg-[#d4af37] hover:text-white"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className={`border border-[#d4af37] px-3 sm:px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      safePage >= totalPages
                        ? "opacity-40 cursor-not-allowed text-[#d4af37]"
                        : "text-[#78350f] hover:bg-[#d4af37] hover:text-white cursor-pointer"
                    }`}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= VIEW: OUR STORY SUBPAGE ================= */}
        {activePage === "about" && (
          <div className="bg-white overflow-hidden pb-10 sm:pb-16 animate-fadeIn">
            {/* Top Image Collage Strip (renders all Step 2 Business Images) */}
            <div className="w-full grid grid-cols-2 md:flex md:h-[320px]">
              {collagePhotos.map((photo, idx) => (
                <div
                  key={photo.id || idx}
                  className="aspect-[4/3] md:aspect-auto md:flex-1 md:h-full overflow-hidden bg-amber-50"
                >
                  <img
                    src={photo.url || photo.src}
                    alt={photo.label || `Cafe Gallery ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Welcome Section */}
            <section className="bg-[#e8dfb4] py-9 sm:py-14 px-4 sm:px-6 text-center">
              <div className="max-w-3xl mx-auto">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif italic font-bold text-white mb-3 sm:mb-4">
                  {data.welcomeHeadline || `Welcome to ${data.storeName}`}
                </h1>
                <p className="text-[#a67c00] text-xs md:text-sm leading-relaxed font-medium">
                  {data.description}
                </p>
              </div>
            </section>

            {/* Our Story Section with Diagonal Clip Path on Desktop */}
            <section className="relative flex flex-col md:flex-row items-stretch bg-white md:min-h-[380px]">
              <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-14 flex flex-col justify-center">
                <h2 className="text-2xl md:text-3xl font-serif italic font-bold text-[#d4af37] mb-3 sm:mb-4">
                  {data.storyTitle || "Our Culinary Heritage"}
                </h2>
                <p className="text-gray-700 text-xs md:text-sm leading-loose max-w-md">
                  {data.aboutStory ||
                    data.storyText1 ||
                    `${data.storeName} began with a simple idea: great coffee and comforting fresh bakes shouldn't be complicated. Every single pour and freshly baked loaf reflects our devotion to quality, warmth, and the community.`}
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => navigateTo("menu")}
                    className="w-full sm:w-auto text-center bg-[#d4af37] text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-[#b8952b] transition-colors cursor-pointer"
                  >
                    {data.aboutBtnText || "Explore Our Menu"}
                  </button>
                </div>
              </div>

              <div className="w-full md:w-1/2 h-60 sm:h-[300px] md:h-auto relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center md:[clip-path:polygon(15%_0,100%_0,100%_100%,0%_100%)]"
                  style={{
                    backgroundImage: `url(${data.storyImageUrl || data.storyImg || data.bannerUrl})`,
                  }}
                />
              </div>
            </section>
          </div>
        )}

        {/* ================= VIEW: CONTACT SUBPAGE ================= */}
        {activePage === "contact" && (
          <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-8 sm:py-12 animate-fadeIn space-y-7 sm:space-y-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-[10px] font-bold text-[#d4af37] uppercase tracking-wider">
                JOIN US AT THE CAFE
              </span>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#78350f] mt-1">
                {data.contactHeadline || "Locations & Service Hours"}
              </h1>
              <p className="text-xs text-gray-500 mt-2">
                {data.contactSubtitle || "We're always brewing fresh cups for our community."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-amber-50/40 p-5 sm:p-6 rounded-2xl border border-amber-100 text-center break-words">
                <MapPin size={24} className="text-[#d4af37] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#78350f]">Our Address</h3>
                <p className="text-xs text-gray-600 mt-1 break-words">{data.address || data.location}</p>
              </div>

              <div className="bg-amber-50/40 p-5 sm:p-6 rounded-2xl border border-amber-100 text-center break-words">
                <Phone size={24} className="text-[#d4af37] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#78350f]">Orders &amp; Takeaway</h3>
                <div className="text-xs text-gray-600 mt-1 space-y-1">
                  {(data.phone || data.whatsappNumber) && (
                    <p>
                      <a
                        href={`tel:${data.phone || data.whatsappNumber}`}
                        className="hover:text-[#78350f] font-medium"
                      >
                        {data.phone || data.whatsappNumber}
                      </a>
                    </p>
                  )}
                  {data.email && (
                    <p>
                      <a href={`mailto:${data.email}`} className="hover:text-[#78350f] break-all">
                        {data.email}
                      </a>
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-amber-50/40 p-5 sm:p-6 rounded-2xl border border-amber-100 text-center">
                <Clock size={24} className="text-[#d4af37] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#78350f]">Opening Hours</h3>
                <p className="text-xs text-gray-600 mt-1">{data.workingHours}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
              {data.phone && (
                <a
                  href={`tel:${data.phone}`}
                  className="w-full sm:w-auto justify-center bg-[#d4af37] hover:bg-[#b8952b] text-white px-6 py-2.5 rounded-full text-xs font-bold inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  <Phone size={14} /> Call to Order
                </a>
              )}
              {buildWhatsAppHref(
                data.whatsappNumber || data.phone,
                "a table or takeaway order",
                data.storeName
              ) && (
                <a
                  href={buildWhatsAppHref(
                    data.whatsappNumber || data.phone,
                    "a table or takeaway order",
                    data.storeName
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto justify-center bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full text-xs font-bold inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle size={14} /> Order on WhatsApp
                </a>
              )}
            </div>
          </div>
        )}

        {/* ================= VIEW: HOME (DEFAULT) ================= */}
        {activePage === "home" && (
          <>
            {/* HERO SECTION */}
            <section className="relative max-w-[1200px] mx-auto px-4 md:px-10 py-7 sm:py-12 md:py-16">
              <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-10 md:gap-14">
                <div className="w-full md:w-1/2">
                  <div className="rounded-2xl sm:rounded-[32px] overflow-hidden aspect-[4/3] sm:aspect-square md:aspect-[4/5] shadow-xl border-2 sm:border-4 border-amber-50">
                    <img
                      src={data.bannerUrl}
                      alt={data.storeName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <div className="inline-block px-3 py-1 bg-amber-50 text-[#78350f] text-[10px] font-bold rounded-full uppercase tracking-widest mb-3 self-start">
                    {data.heroBadge || data.category || "ARTISAN COFFEE & BISTRO"}
                  </div>

                  <h1 className="text-2xl sm:text-4xl md:text-5xl font-serif font-bold text-[#d4af37] leading-tight mb-3 sm:mb-4">
                    {data.heroHeadline || data.storeName}
                  </h1>

                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-5 sm:mb-6">
                    {data.description}
                  </p>

                  <div className="space-y-2 mb-5 sm:mb-6 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={15} className="text-[#d4af37] shrink-0" />
                      <span>{data.location || data.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={15} className="text-[#d4af37] shrink-0" />
                      <span>{data.workingHours}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <button
                      onClick={() => navigateTo("menu")}
                      className="w-full sm:w-auto text-center bg-[#d4af37] hover:bg-[#b8952b] text-white font-bold text-xs px-6 py-2.5 rounded-full transition-all shadow-sm cursor-pointer"
                    >
                      {data.heroBtnText || "View Full Menu"}
                    </button>
                    <button
                      onClick={() => navigateTo("about")}
                      className="text-xs font-bold text-[#78350f] hover:underline cursor-pointer"
                    >
                      Our Story →
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* MENU HIGHLIGHTS */}
            <section className="py-9 sm:py-14 px-4 md:px-10 bg-amber-50/30 border-t border-amber-100/50">
              <div className="max-w-[1200px] mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-10 gap-2.5 sm:gap-4">
                  <div>
                    <span className="text-[11px] sm:text-xs font-bold text-[#d4af37] uppercase tracking-wider">
                      {data.servicesEyebrow || "SEASONAL SELECTIONS"}
                    </span>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-[#78350f] mt-1">
                      {data.servicesSectionTitle || "Menu Highlights"}
                    </h2>
                  </div>
                  <button
                    onClick={() => navigateTo("menu")}
                    className="text-xs font-bold text-[#78350f] hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
                  >
                    Complete Menu <ArrowRight size={13} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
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
                        {Array.isArray(item.tags) && item.tags.length > 0 && (
                          <span className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded-full font-medium">
                            {item.tags[0]}
                          </span>
                        )}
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
      <footer className="bg-[#451a03] text-white py-8 sm:py-10 px-4 md:px-10 mt-auto">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-serif font-bold text-lg text-amber-200">
              {data.storeName}
            </h4>
            <p className="text-xs text-amber-100/70 mt-1 break-words">
              {data.address || data.location}
            </p>
          </div>

          <div className="text-xs text-amber-100/80 text-center space-y-1">
            {data.phone && (
              <p>
                <a href={`tel:${data.phone}`} className="hover:text-white transition-colors">
                  Orders: {data.phone}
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
            <div className="flex items-center gap-3 text-amber-200/80">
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
            <p className="text-xs text-amber-200/60">
              &copy; {new Date().getFullYear()} {data.storeName}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
