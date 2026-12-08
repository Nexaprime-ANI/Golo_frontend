"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Wrench,
  Zap,
  Wind,
  PenTool,
  Paintbrush,
  Trash2,
  Phone,
  Clock,
  MapPin,
  Mail,
  ShieldCheck,
  ArrowRight,
  Hammer,
  Droplets,
  Palette,
  Calendar,
  Award,
  Search,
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

function inferServiceCategory(item, idx = 0) {
  if (item?.category && String(item.category).trim()) {
    return String(item.category).trim();
  }
  const text = `${item?.name || ""} ${item?.desc || ""} ${item?.description || ""}`.toLowerCase();
  if (/plumb|pipe|tap|faucet|leak|drain|bath/.test(text)) return "Plumbing";
  if (/electr|wire|wiring|switch|circuit|breaker|light/.test(text)) return "Electrical";
  if (/\bac\b|hvac|cool|air cond|duct|vent/.test(text)) return "HVAC";
  if (/clean|sanit|scrub|maid|wash/.test(text)) return "Cleaning";
  if (/paint|coat|wall|brush/.test(text)) return "Painting";
  if (/waste|junk|trash|garbage|disposal/.test(text)) return "Waste";
  return DEFAULT_SERVICES[idx % DEFAULT_SERVICES.length]?.category || "Repairs";
}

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
    `Hi ${storeName || "Team"}, I would like to book ${serviceName || "a home service"}.`
  );
  return `https://wa.me/${digits}?text=${text}`;
}

function getSpecialtyIcon(label) {
  const lower = String(label || "").toLowerCase();
  if (/plumb|water|pipe|leak/.test(lower)) return <Droplets size={14} className="text-blue-500" />;
  if (/electr|power|wire/.test(lower)) return <Zap size={14} className="text-[#f5a623]" />;
  if (/paint|color|wall/.test(lower)) return <Palette size={14} className="text-purple-500" />;
  if (/ac|hvac|cool/.test(lower)) return <Wind size={14} className="text-cyan-500" />;
  if (/clean|sanit/.test(lower)) return <ShieldCheck size={14} className="text-emerald-600" />;
  return <Hammer size={14} className="text-[#f5a623]" />;
}

const CATEGORIES = [
  { name: "All", icon: <Wrench size={16} /> },
  { name: "Plumbing", icon: <Wrench size={16} /> },
  { name: "Repairs", icon: <PenTool size={16} /> },
  { name: "Electrical", icon: <Zap size={16} /> },
  { name: "HVAC", icon: <Wind size={16} /> },
  { name: "Waste", icon: <Trash2 size={16} /> },
  { name: "Painting", icon: <Paintbrush size={16} /> },
  { name: "Cleaning", icon: <ShieldCheck size={16} /> },
];

const DEFAULT_SERVICES = [
  {
    id: "h1",
    name: "Plumbing Services",
    category: "Plumbing",
    provider: "Daniel Chen",
    providerImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=600&q=80",
    desc: "Burst pipe fixes, faucet installations, drain cleaning, and full bathroom line checks.",
    price: "₹499",
    badge: "Plumbing",
  },
  {
    id: "h2",
    name: "Electrical Repairs",
    category: "Electrical",
    provider: "James Wilson",
    providerImg: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
    desc: "Safe circuit troubleshooting, breaker repairs, lighting setup, and appliance wiring.",
    price: "₹399",
    badge: "Electrical",
  },
  {
    id: "h3",
    name: "HVAC & AC Service",
    category: "HVAC",
    provider: "Robert Taylor",
    providerImg: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80",
    img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=600&q=80",
    desc: "Comprehensive filter replacement, coolant refilling, and seasonal system tune-ups.",
    price: "₹699",
    badge: "HVAC",
  },
  {
    id: "h4",
    name: "Handyman & Carpentry",
    category: "Repairs",
    provider: "Maria Rodriguez",
    providerImg: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=100&q=80",
    img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80",
    desc: "Furniture assembly, TV mounting, door lock repairs, and custom shelving fixes.",
    price: "₹349",
    badge: "Repairs",
  },
  {
    id: "h5",
    name: "Full Home Deep Cleaning",
    category: "Cleaning",
    provider: "Elena Rossi",
    providerImg: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80",
    desc: "Comprehensive sanitisation and eco-friendly scrubbing for every corner of your living spaces.",
    price: "₹1,299",
    badge: "Cleaning",
  },
  {
    id: "h6",
    name: "Interior Repainting",
    category: "Painting",
    provider: "Sarah Green",
    providerImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
    img: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&w=600&q=80",
    desc: "Professional multi-coat painting with precision edging and premium odorless washable paints.",
    price: "₹2,499",
    badge: "Painting",
  },
];

const TEMPLATE4_DEFAULTS = {
  storeName: "Clean Home Services",
  tagline: "Home Maintenance & Repairs",
  category: "Home Maintenance & Repairs",
  description:
    "Your home, perfectly maintained. From electrical wiring to precision plumbing and handyman tasks, our certified technicians ensure total peace of mind.",
  location: "Rajarampuri, Kolhapur",
  address: "Plot 42, Service Lane, Rajarampuri, Kolhapur",
  phone: "+91 98765 43210",
  whatsappNumber: "+91 98765 43210",
  email: "help@cleanhomeservices.in",
  workingHours: "24/7 Emergency Service Available",
  bannerUrl:
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80",
  storyImg:
    "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=800&q=80",
  subdomain: "cleanhome",
  statusBadge: "Book Now",
  heroBadge: "Verified & Insured Pros",
  heroHeadline: "Your Home,\nPerfectly Maintained.",
  heroBtnText: "Explore All Services",
  servicesEyebrow: "WHAT WE DO",
  servicesSectionTitle: "Our Premium Services",
  portfolioBadge: "HOME SERVICES",
  portfolioTitle: "All Repair & Maintenance Services",
  portfolioSubtitle: "Certified technicians ready for on-demand doorstep service.",
  aboutStory:
    "Your home, perfectly maintained. From electrical wiring to precision plumbing and handyman tasks, our certified technicians ensure reliable doorstep repairs with transparent pricing.",
  specialties: "Carpentry, Plumbing, Electrical, Painting",
  highlight1Title: "482+",
  highlight1Desc: "JOBS COMPLETED",
  highlight2Title: "4.95 ★",
  highlight2Desc: "CLIENT RATING",
  highlight3Title: "15+ Yrs",
  highlight3Desc: "EXPERIENCE",
  aboutBtnText: "Book Consultation",
  contactHeadline: "Emergency & Scheduled Service",
  contactSubtitle: "We provide round-the-clock technician dispatch at transparent rates.",
  social: {
    facebook: "facebook.com/cleanhome",
    instagram: "instagram.com/cleanhome",
    youtube: "https://youtube.com/@cleanhomeservices",
    otherLink: "https://www.cleanhomeservices.in",
  },
  products: DEFAULT_SERVICES.slice(0, 4).map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    price: p.price,
    desc: p.desc,
    img: p.img,
  })),
};

const SERVICES_PER_PAGE = 6;

/**
 * Template 4 View: Home Services (4 Pages: Home, Services, About Us, Contact)
 * Preserves the exact visual styling while binding every customizable field and interaction.
 */
export default function Template4View({
  previewMode = "desktop",
  customData = null,
  subPage,
  onNavigate,
}) {
  const data = useTemplateBusinessData("template4", TEMPLATE4_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const [localSubPage, setLocalSubPage] = useState(subPage || "home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const activePage = onNavigate ? (subPage || localSubPage) : localSubPage;

  const navigateTo = (page) => {
    setLocalSubPage(page);
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(page);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, search, activePage]);

  // Merge form dynamic products into the services catalog
  const servicesList = useMemo(() => {
    if (data.products && data.products.length > 0) {
      return data.products.map((p, idx) => {
        const resolvedCategory = inferServiceCategory(p, idx);
        return {
          id: p.id || `srv-${idx}`,
          name: p.name,
          category: resolvedCategory,
          provider: "Certified Pro",
          providerImg: DEFAULT_SERVICES[idx % DEFAULT_SERVICES.length].providerImg,
          img: p.img || DEFAULT_SERVICES[idx % DEFAULT_SERVICES.length].img,
          desc:
            p.desc1 ||
            p.desc ||
            "Professional guaranteed repair & maintenance service.",
          desc2: p.desc2 || "",
          price: p.price,
          badge: resolvedCategory || "Verified",
        };
      });
    }
    return DEFAULT_SERVICES;
  }, [data.products]);

  // Filter services by category and search
  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    return servicesList.filter((s) => {
      const catMatch =
        activeCategory === "All" ||
        s.category?.toLowerCase() === activeCategory.toLowerCase();
      const textMatch =
        !query ||
        s.name.toLowerCase().includes(query) ||
        String(s.desc || "").toLowerCase().includes(query) ||
        String(s.category || "").toLowerCase().includes(query);
      return catMatch && textMatch;
    });
  }, [servicesList, activeCategory, search]);

  const totalPages = Math.max(1, Math.ceil(filteredServices.length / SERVICES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedServices = useMemo(() => {
    const startIdx = (safePage - 1) * SERVICES_PER_PAGE;
    return filteredServices.slice(startIdx, startIdx + SERVICES_PER_PAGE);
  }, [filteredServices, safePage]);

  const heroHeadlineLines = useMemo(() => {
    const raw = data.heroHeadline || "Your Home,\nPerfectly Maintained.";
    if (raw.includes("\n")) {
      const parts = raw.split("\n").filter((s) => s.trim().length > 0);
      return { line1: parts[0] || raw, line2: parts.slice(1).join(" ") };
    }
    const words = raw.trim().split(/\s+/);
    if (words.length >= 3) {
      return {
        line1: words.slice(0, -2).join(" "),
        line2: words.slice(-2).join(" "),
      };
    }
    return { line1: raw, line2: "" };
  }, [data.heroHeadline]);

  const specialtyList = useMemo(() => {
    const raw = data.specialties || "Carpentry, Plumbing, Electrical, Painting";
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }, [data.specialties]);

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
              <div className="w-7 h-7 bg-[#f5a623] rounded-lg flex items-center justify-center text-white shrink-0">
                <Wrench size={16} />
              </div>
            )}
            <span className="font-bold text-base sm:text-lg text-gray-900 tracking-tight ml-0.5 truncate max-w-[135px] sm:max-w-[200px]">
              {data.storeName}
            </span>
          </button>

          {!isMobile && (
            <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-gray-500">
              <button
                onClick={() => navigateTo("home")}
                className={`transition-colors cursor-pointer ${
                  activePage === "home" ? "text-[#f5a623] font-bold" : "hover:text-[#f5a623]"
                }`}
              >
                Home
              </button>
              <button
                onClick={() => navigateTo("services")}
                className={`transition-colors cursor-pointer ${
                  activePage === "services" ? "text-[#f5a623] font-bold" : "hover:text-[#f5a623]"
                }`}
              >
                Services
              </button>
              <button
                onClick={() => navigateTo("about")}
                className={`transition-colors cursor-pointer ${
                  activePage === "about" ? "text-[#f5a623] font-bold" : "hover:text-[#f5a623]"
                }`}
              >
                About Us
              </button>
              <button
                onClick={() => navigateTo("contact")}
                className={`transition-colors cursor-pointer ${
                  activePage === "contact" ? "text-[#f5a623] font-bold" : "hover:text-[#f5a623]"
                }`}
              >
                Contact
              </button>
            </nav>
          )}

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => navigateTo("services")}
              className="text-[10.5px] sm:text-xs bg-[#f5a623] hover:bg-[#d98f1a] text-white font-bold px-2.5 sm:px-3.5 py-1.5 rounded-full flex items-center gap-1 shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <Phone size={12} /> {data.statusBadge || "Book Now"}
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
            { id: "services", label: "Services" },
            { id: "about", label: "About Us" },
            { id: "contact", label: "Contact" },
          ].map((navItem) => (
            <button
              key={navItem.id}
              type="button"
              onClick={() => navigateTo(navItem.id)}
              className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer block ${
                activePage === navItem.id
                  ? "text-[#f5a623] bg-amber-50/70 font-bold border-l-2 border-[#f5a623]"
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
        {/* ================= VIEW: SERVICES SUBPAGE ================= */}
        {activePage === "services" && (
          <div className="max-w-[1300px] mx-auto px-4 md:px-10 py-7 sm:py-10 animate-fadeIn">
            <div className="mb-6 sm:mb-8 flex flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#f5a623] uppercase">
                  {data.portfolioBadge || "HOME SERVICES"}
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mt-1">
                  {data.portfolioTitle || "All Repair & Maintenance Services"}
                </h1>
                <p className="text-xs text-gray-500 mt-1 max-w-md">
                  {data.portfolioSubtitle ||
                    `Certified technicians ready for on-demand doorstep service in ${data.location}.`}
                </p>
              </div>
              <button
                onClick={() => navigateTo("home")}
                className="text-xs font-bold text-[#f5a623] hover:underline cursor-pointer shrink-0"
              >
                ← Back to Home
              </button>
            </div>

            {/* SEARCH + CATEGORY FILTER PILLS */}
            <div className="space-y-3.5 sm:space-y-4 mb-6 sm:mb-8 border-b border-gray-100 pb-4 sm:pb-5">
              <div className="relative max-w-md">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Search plumbing, electrical, AC, cleaning..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-[#f9f9f9] border border-gray-200 rounded-full py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-[#6b35c8] focus:bg-white transition-colors"
                />
              </div>

              <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto pb-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setActiveCategory(cat.name)}
                    className={`shrink-0 flex items-center gap-1.5 sm:gap-2 text-xs font-semibold px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                      activeCategory === cat.name
                        ? "bg-[#6b35c8] text-white border-[#6b35c8] shadow-xs"
                        : "bg-[#f9f9f9] text-gray-600 border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    {cat.icon}
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* SERVICES GRID */}
            {paginatedServices.length === 0 ? (
              <div className="bg-[#f9f9f9] border border-dashed border-gray-200 rounded-2xl p-10 text-center space-y-3">
                <p className="text-sm font-semibold text-gray-600">
                  No services match this category or search filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearch("");
                  }}
                  className="text-xs font-bold text-[#6b35c8] hover:underline cursor-pointer"
                >
                  Show All Services
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedServices.map((service) => {
                  const waHref = buildWhatsAppHref(
                    data.whatsappNumber || data.phone,
                    service.name,
                    data.storeName
                  );
                  return (
                    <div
                      key={service.id}
                      className="bg-white rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group"
                    >
                      <div className="h-44 overflow-hidden bg-gray-100 relative">
                        <img
                          src={service.img}
                          alt={service.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-3 left-3 bg-[#6b35c8] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                          {service.category || "Service"}
                        </span>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-base text-gray-900 mb-1">
                            {service.name}
                          </h3>
                          <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                            {service.desc}
                          </p>
                          {service.desc2 && (
                            <p className="text-[11px] font-medium text-[#6b35c8] mt-1.5 truncate">
                              {service.desc2}
                            </p>
                          )}
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[10px] text-gray-400">Fixed rate</p>
                            <p className="text-base font-extrabold text-[#f5a623]">
                              {service.price}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            {waHref && (
                              <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`WhatsApp enquiry for ${service.name}`}
                                className="p-2 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors"
                              >
                                <MessageCircle size={14} />
                              </a>
                            )}
                            <button
                              onClick={() => navigateTo("contact")}
                              className="bg-[#6b35c8] hover:bg-[#5827b0] text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
                            >
                              Book Now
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
                  className={`border border-[#6b35c8] px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    safePage <= 1
                      ? "opacity-40 cursor-not-allowed text-[#6b35c8]"
                      : "text-[#6b35c8] hover:bg-[#6b35c8] hover:text-white cursor-pointer"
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
                        ? "bg-[#6b35c8] text-white"
                        : "bg-gray-100 text-[#6b35c8] hover:bg-[#6b35c8] hover:text-white"
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className={`border border-[#6b35c8] px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    safePage >= totalPages
                      ? "opacity-40 cursor-not-allowed text-[#6b35c8]"
                      : "text-[#6b35c8] hover:bg-[#6b35c8] hover:text-white cursor-pointer"
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {/* ================= VIEW: ABOUT US (CONTRACTOR PROFILE) ================= */}
        {activePage === "about" && (
          <div className="bg-white max-w-[1200px] mx-auto px-4 md:px-10 py-7 sm:py-12 animate-fadeIn space-y-8 sm:space-y-12">
            <div className="flex flex-col md:flex-row gap-7 sm:gap-12 items-start">
              {/* Profile Image with Purple Accent Corner */}
              <div className="w-full md:w-[380px] shrink-0 relative pt-3 pl-3 sm:pt-4 sm:pl-4">
                <div className="absolute top-0 left-0 w-16 h-16 sm:w-24 sm:h-24 border-t-[3px] border-l-[3px] border-[#6b35c8]" />
                <div className="rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[4/5] shadow-xl relative z-10 bg-gray-100">
                  <img
                    src={
                      data.storyImageUrl ||
                      data.storyImg ||
                      "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=800&q=80"
                    }
                    alt={data.storeName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 right-3 bg-[#6b35c8] w-11 h-11 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center shadow-lg">
                    <Award className="text-white" size={22} />
                  </div>
                </div>
              </div>

              {/* Profile Info */}
              <div className="flex-1 w-full flex flex-col pt-1 sm:pt-2 min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[9px] font-bold text-[#6b35c8] bg-[#f8f6ff] px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4 uppercase tracking-wider border border-[#e8e0f8] max-w-full w-fit">
                  <MapPin size={10} className="shrink-0" />
                  <span className="truncate">{data.location || data.address}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[#1a1a2e] mb-3 tracking-tight">
                  {data.storeName}
                </h1>

                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-5 sm:mb-6 max-w-2xl">
                  {data.aboutStory || data.description}
                </p>

                {/* Skills Badges */}
                {specialtyList.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                    {specialtyList.map((skill, idx) => (
                      <span
                        key={idx}
                        className="flex items-center gap-1.5 bg-[#f9f9f9] text-gray-600 text-xs font-semibold px-3 sm:px-3.5 py-1.5 rounded-full border border-gray-200"
                      >
                        {getSpecialtyIcon(skill)}
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 sm:gap-8 md:gap-12 border-t border-b border-gray-100 py-5 sm:py-6 mb-6 sm:mb-8 w-full max-w-xl">
                  <div>
                    <p className="text-lg sm:text-2xl font-extrabold text-[#1a1a2e]">
                      {data.highlight1Title || "482+"}
                    </p>
                    <p className="text-[9px] sm:text-[10px] text-gray-400 mt-0.5 uppercase tracking-wider">
                      {data.highlight1Desc || "JOBS COMPLETED"}
                    </p>
                  </div>
                  <div>
                    <p className="text-lg sm:text-2xl font-extrabold text-[#1a1a2e]">
                      {data.highlight2Title || "4.95 ★"}
                    </p>
                    <p className="text-[9px] sm:text-[10px] text-gray-400 mt-0.5 uppercase tracking-wider">
                      {data.highlight2Desc || "CLIENT RATING"}
                    </p>
                  </div>
                  <div>
                    <p className="text-lg sm:text-2xl font-extrabold text-[#1a1a2e]">
                      {data.highlight3Title || "15+ Yrs"}
                    </p>
                    <p className="text-[9px] sm:text-[10px] text-gray-400 mt-0.5 uppercase tracking-wider">
                      {data.highlight3Desc || "EXPERIENCE"}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigateTo("services")}
                  className="bg-[#6b35c8] hover:bg-[#5a2aad] text-white font-bold px-7 py-3 rounded-xl text-xs transition-colors shadow-sm flex items-center justify-center gap-2 w-full sm:w-max cursor-pointer"
                >
                  <Calendar size={15} /> {data.aboutBtnText || "Book Consultation"}
                </button>
              </div>
            </div>

            {galleryPhotos.length > 0 && (
              <div className="pt-8 border-t border-gray-100 space-y-4">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-[#f5a623] uppercase">
                      WORK IN ACTION
                    </span>
                    <h2 className="text-2xl font-extrabold text-gray-900 mt-1">
                      Team &amp; Service Gallery
                    </h2>
                  </div>
                  <button
                    onClick={() => navigateTo("services")}
                    className="text-xs font-bold text-[#6b35c8] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    Browse Services <ArrowRight size={13} />
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {galleryPhotos.map((photo, idx) => (
                    <div
                      key={photo.id || idx}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 shadow-2xs group"
                    >
                      <img
                        src={photo.url || photo.src}
                        alt={photo.label || `Service photo ${idx + 1}`}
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
          </div>
        )}

        {/* ================= VIEW: CONTACT SUBPAGE ================= */}
        {activePage === "contact" && (
          <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-8 sm:py-12 animate-fadeIn space-y-7 sm:space-y-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-[10px] font-bold text-[#f5a623] uppercase tracking-wider">
                GET IN TOUCH
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
                {data.contactHeadline || "Emergency & Scheduled Service"}
              </h1>
              <p className="text-xs text-gray-500 mt-2">
                {data.contactSubtitle ||
                  `We provide round-the-clock technician dispatch in ${data.location}.`}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-amber-50/40 p-5 sm:p-6 rounded-2xl border border-amber-100 text-center">
                <Phone size={24} className="text-[#f5a623] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Phone &amp; WhatsApp</h3>
                {(data.phone || data.whatsappNumber) && (
                  <a
                    href={`tel:${data.phone || data.whatsappNumber}`}
                    className="text-xs text-gray-700 hover:text-[#f5a623] font-medium mt-1 inline-block"
                  >
                    {data.phone || data.whatsappNumber}
                  </a>
                )}
              </div>

              <div className="bg-amber-50/40 p-5 sm:p-6 rounded-2xl border border-amber-100 text-center break-words">
                <Mail size={24} className="text-[#f5a623] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Customer Support</h3>
                {data.email && (
                  <a
                    href={`mailto:${data.email}`}
                    className="text-xs text-gray-700 hover:text-[#f5a623] font-medium mt-1 inline-block break-all"
                  >
                    {data.email}
                  </a>
                )}
              </div>

              <div className="bg-amber-50/40 p-5 sm:p-6 rounded-2xl border border-amber-100 text-center break-words">
                <Clock size={24} className="text-[#f5a623] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Coverage &amp; Address</h3>
                <p className="text-xs text-gray-600 mt-1">{data.workingHours}</p>
                {(data.address || data.location) && (
                  <p className="text-[11px] text-gray-500 mt-1 break-words">
                    {data.address || data.location}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
              {data.phone && (
                <a
                  href={`tel:${data.phone}`}
                  className="w-full sm:w-auto justify-center bg-[#f5a623] hover:bg-[#e09419] text-white px-6 py-3 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  <Phone size={14} /> Call Dispatch Now
                </a>
              )}
              {buildWhatsAppHref(
                data.whatsappNumber || data.phone,
                "a home maintenance service",
                data.storeName
              ) && (
                <a
                  href={buildWhatsAppHref(
                    data.whatsappNumber || data.phone,
                    "a home maintenance service",
                    data.storeName
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto justify-center bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle size={14} /> Book on WhatsApp
                </a>
              )}
            </div>
          </div>
        )}

        {/* ================= VIEW: HOME (DEFAULT) ================= */}
        {activePage === "home" && (
          <>
            {/* HERO SECTION */}
            <section className="bg-gradient-to-br from-amber-50/40 via-white to-amber-50/20 py-7 sm:py-12 md:py-16 px-4 md:px-10 border-b border-gray-100">
              <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-center gap-6 sm:gap-10">
                <div className="flex-1 w-full space-y-4 sm:space-y-5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    <ShieldCheck size={13} />
                    {data.heroBadge || "Verified & Insured Pros"}
                  </div>

                  <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    {heroHeadlineLines.line1}
                    {heroHeadlineLines.line2 && (
                      <>
                        <br />
                        <span className="text-[#f5a623]">{heroHeadlineLines.line2}</span>
                      </>
                    )}
                  </h1>

                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed max-w-md">
                    {data.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 pt-1 sm:pt-2">
                    <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold text-gray-900 bg-white px-3 sm:px-3.5 py-2 rounded-xl border border-gray-200 shadow-2xs max-w-full">
                      <Clock size={14} className="text-[#f5a623] shrink-0" />
                      <span className="truncate">{data.workingHours}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold text-gray-900 bg-white px-3 sm:px-3.5 py-2 rounded-xl border border-gray-200 shadow-2xs max-w-full">
                      <MapPin size={14} className="text-[#f5a623] shrink-0" />
                      <span className="truncate max-w-[200px]">{data.location || data.address}</span>
                    </div>
                  </div>

                  <div className="pt-1 sm:pt-2">
                    <button
                      onClick={() => navigateTo("services")}
                      className="w-full sm:w-auto justify-center bg-[#f5a623] hover:bg-[#e09419] text-white text-xs font-bold px-7 py-3 rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                    >
                      <span>{data.heroBtnText || "Explore All Services"}</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex-1 w-full relative">
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl aspect-[16/10] sm:aspect-[4/3] max-w-md mx-auto border-2 sm:border-4 border-white">
                    <img
                      src={data.bannerUrl}
                      alt={data.storeName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* SERVICES SECTION */}
            <section className="py-9 sm:py-14 px-4 md:px-10 max-w-[1300px] mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-10 gap-2.5 sm:gap-4">
                <div>
                  <span className="text-[11px] sm:text-xs font-bold text-[#f5a623] uppercase tracking-wider">
                    {data.servicesEyebrow || "WHAT WE DO"}
                  </span>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
                    {data.servicesSectionTitle || "Our Premium Services"}
                  </h2>
                </div>
                <button
                  onClick={() => navigateTo("services")}
                  className="text-xs font-bold text-[#f5a623] hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
                >
                  View Catalog <ArrowRight size={13} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {servicesList.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-gray-100 p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="h-36 rounded-xl overflow-hidden mb-4 bg-gray-100 relative">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {item.category && (
                          <span className="absolute top-2.5 left-2.5 bg-[#6b35c8] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                            {item.category}
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-sm text-gray-900 mb-1">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] text-gray-400">Starting at</p>
                        <p className="text-sm font-extrabold text-[#f5a623]">
                          {item.price}
                        </p>
                      </div>
                      <button
                        onClick={() => navigateTo("services")}
                        className="text-xs font-bold text-gray-900 bg-gray-50 hover:bg-[#f5a623] hover:text-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#1e1b4b] text-white py-8 sm:py-10 px-4 md:px-10 mt-auto">
        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-bold text-base text-white">{data.storeName}</h4>
            <p className="text-xs text-indigo-200 mt-1 break-words">
              {data.address || data.location}
            </p>
          </div>

          <div className="text-xs text-indigo-200 text-center space-y-1">
            {data.phone && (
              <p>
                <a href={`tel:${data.phone}`} className="hover:text-white transition-colors">
                  Support: {data.phone}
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
            <div className="flex items-center gap-3 text-indigo-200">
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
            <p className="text-xs text-indigo-300">
              &copy; {new Date().getFullYear()} {data.storeName}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
