"use client";

import React, { useState, useMemo } from "react";
import {
  Wrench,
  Zap,
  Wind,
  PenTool,
  Paintbrush,
  Trash2,
  Star,
  Check,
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
  Menu as MenuIcon,
  X as CloseIcon,
} from "lucide-react";
import { useTemplateBusinessData } from "../hooks/useTemplateBusinessData";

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
  description:
    "Your home, perfectly maintained. From electrical wiring to precision plumbing and handyman tasks, our certified technicians ensure total peace of mind.",
  location: "Sector 18, Central City",
  address: "Plot 42, Service Lane, Sector 18, Central City",
  phone: "+91 800-456-7890",
  whatsappNumber: "+91 800-456-7890",
  email: "help@cleanhomeservices.com",
  workingHours: "24/7 Emergency Service Available",
  bannerUrl:
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80",
  subdomain: "cleanhome",
  social: {
    facebook: "facebook.com/cleanhome",
    instagram: "instagram.com/cleanhome",
  },
  products: DEFAULT_SERVICES.slice(0, 4).map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    desc: p.desc,
    img: p.img,
  })),
};

/**
 * Template 4 View: Home Services (4 Pages: Home, Services, About Us, Contact)
 * Reuses the exact original UI, styling, colors, and layout.
 */
export default function Template4View({
  previewMode = "desktop",
  customData = null,
  subPage = "home",
  onNavigate,
}) {
  const data = useTemplateBusinessData("template4", TEMPLATE4_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const [localSubPage, setLocalSubPage] = useState(subPage || "home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const activePage = subPage || localSubPage;

  const navigateTo = (page) => {
    setLocalSubPage(page);
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(page);
    }
  };

  // Merge form dynamic products into the services catalog
  const servicesList = useMemo(() => {
    if (data.products && data.products.length > 0) {
      return data.products.map((p, idx) => ({
        id: p.id || `srv-${idx}`,
        name: p.name,
        category: idx % 2 === 0 ? "Plumbing" : "Repairs",
        provider: "Certified Pro",
        providerImg: DEFAULT_SERVICES[idx % DEFAULT_SERVICES.length].providerImg,
        img: p.img || DEFAULT_SERVICES[idx % DEFAULT_SERVICES.length].img,
        desc: p.desc || "Professional guaranteed repair & maintenance service.",
        price: p.price,
        badge: "Verified",
      }));
    }
    return DEFAULT_SERVICES;
  }, [data.products]);

  // Filter services by category
  const filteredServices = useMemo(() => {
    if (activeCategory === "All") return servicesList;
    return servicesList.filter(
      (s) => s.category?.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [servicesList, activeCategory]);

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
              <div className="w-7 h-7 bg-[#f5a623] rounded-lg flex items-center justify-center text-white">
                <Wrench size={16} />
              </div>
            )}
            <span className="font-bold text-lg text-gray-900 tracking-tight ml-1 truncate max-w-[180px]">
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

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateTo("services")}
              className="text-xs bg-[#f5a623] hover:bg-[#d98f1a] text-white font-bold px-3.5 py-1.5 rounded-full flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
            >
              <Phone size={12} /> Book Now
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
              activePage === "home" ? "text-[#f5a623]" : "text-gray-700"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => navigateTo("services")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "services" ? "text-[#f5a623]" : "text-gray-700"
            }`}
          >
            Services
          </button>
          <button
            onClick={() => navigateTo("about")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "about" ? "text-[#f5a623]" : "text-gray-700"
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => navigateTo("contact")}
            className={`w-full text-left py-2 text-xs font-semibold ${
              activePage === "contact" ? "text-[#f5a623]" : "text-gray-700"
            }`}
          >
            Contact
          </button>
        </div>
      )}

      {/* PAGE SWITCHER */}
      <main className="flex-1">
        {/* ================= VIEW: SERVICES SUBPAGE ================= */}
        {activePage === "services" && (
          <div className="max-w-[1300px] mx-auto px-4 md:px-10 py-10 animate-fadeIn">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#f5a623] uppercase">
                  HOME SERVICES
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-1">
                  All Repair & Maintenance Services
                </h1>
                <p className="text-xs text-gray-500 mt-1 max-w-md">
                  Certified technicians ready for on-demand doorstep service in {data.location}.
                </p>
              </div>
              <button
                onClick={() => navigateTo("home")}
                className="text-xs font-bold text-[#f5a623] hover:underline hidden sm:inline"
              >
                ← Back to Home
              </button>
            </div>

            {/* CATEGORY FILTER PILLS */}
            <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-gray-100 pb-4 overflow-x-auto">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full border transition-colors cursor-pointer ${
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

            {/* SERVICES GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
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
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] text-gray-400">Fixed rate</p>
                        <p className="text-base font-extrabold text-[#f5a623]">
                          {service.price}
                        </p>
                      </div>
                      <button
                        onClick={() => navigateTo("contact")}
                        className="bg-[#6b35c8] hover:bg-[#5827b0] text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= VIEW: ABOUT US (CONTRACTOR PROFILE) ================= */}
        {activePage === "about" && (
          <div className="bg-white max-w-[1200px] mx-auto px-4 md:px-10 py-12 animate-fadeIn">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              {/* Profile Image with Purple Accent Corner */}
              <div className="w-full md:w-[380px] shrink-0 relative pt-4 pl-4">
                <div className="absolute top-0 left-0 w-24 h-24 border-t-[3px] border-l-[3px] border-[#6b35c8]" />
                <div className="rounded-2xl overflow-hidden aspect-[4/5] shadow-xl relative z-10 bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=800&q=80"
                    alt={data.storeName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-[#6b35c8] w-14 h-14 rounded-xl flex items-center justify-center shadow-lg translate-x-[-16px] translate-y-[-16px]">
                    <Award className="text-white" size={24} />
                  </div>
                </div>
              </div>

              {/* Profile Info */}
              <div className="flex-1 flex flex-col pt-2">
                <div className="inline-flex items-center gap-1.5 text-[9px] font-bold text-[#6b35c8] bg-[#f8f6ff] px-4 py-2 rounded-full mb-4 uppercase tracking-wider border border-[#e8e0f8] w-max">
                  <MapPin size={10} /> {data.location}
                </div>

                <h1 className="text-3xl md:text-5xl font-extrabold text-[#1a1a2e] mb-3 tracking-tight">
                  {data.storeName}
                </h1>

                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6 max-w-2xl">
                  {data.description}
                </p>

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-2.5 mb-8">
                  <span className="flex items-center gap-1.5 bg-[#f9f9f9] text-gray-600 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-gray-200">
                    <Hammer size={14} className="text-[#f5a623]" /> Carpentry
                  </span>
                  <span className="flex items-center gap-1.5 bg-[#f9f9f9] text-gray-600 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-gray-200">
                    <Droplets size={14} className="text-blue-500" /> Plumbing
                  </span>
                  <span className="flex items-center gap-1.5 bg-[#f9f9f9] text-gray-600 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-gray-200">
                    <Zap size={14} className="text-[#f5a623]" /> Electrical
                  </span>
                  <span className="flex items-center gap-1.5 bg-[#f9f9f9] text-gray-600 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-gray-200">
                    <Palette size={14} className="text-purple-500" /> Painting
                  </span>
                </div>

                {/* Stats */}
                <div className="flex gap-12 border-t border-b border-gray-100 py-6 mb-8 w-full max-w-xl">
                  <div>
                    <p className="text-2xl font-extrabold text-[#1a1a2e]">482+</p>
                    <p className="text-[10px] text-gray-400 mt-0.5 uppercase tracking-wider">
                      JOBS COMPLETED
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-[#1a1a2e]">4.95 ★</p>
                    <p className="text-[10px] text-gray-400 mt-0.5 uppercase tracking-wider">
                      CLIENT RATING
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-[#1a1a2e]">15+ Yrs</p>
                    <p className="text-[10px] text-gray-400 mt-0.5 uppercase tracking-wider">
                      EXPERIENCE
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigateTo("services")}
                  className="bg-[#6b35c8] hover:bg-[#5a2aad] text-white font-bold px-7 py-3 rounded-xl text-xs transition-colors shadow-sm flex items-center gap-2 w-max cursor-pointer"
                >
                  <Calendar size={15} /> Book Consultation
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: CONTACT SUBPAGE ================= */}
        {activePage === "contact" && (
          <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-12 animate-fadeIn space-y-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-[10px] font-bold text-[#f5a623] uppercase tracking-wider">
                GET IN TOUCH
              </span>
              <h1 className="text-3xl font-extrabold text-gray-900 mt-1">
                Emergency & Scheduled Service
              </h1>
              <p className="text-xs text-gray-500 mt-2">
                We provide round-the-clock technician dispatch in {data.location}.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-amber-50/40 p-6 rounded-2xl border border-amber-100 text-center">
                <Phone size={24} className="text-[#f5a623] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Phone & WhatsApp</h3>
                <p className="text-xs text-gray-600 mt-1">{data.phone || data.whatsappNumber}</p>
              </div>

              <div className="bg-amber-50/40 p-6 rounded-2xl border border-amber-100 text-center">
                <Mail size={24} className="text-[#f5a623] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Customer Support</h3>
                <p className="text-xs text-gray-600 mt-1">{data.email}</p>
              </div>

              <div className="bg-amber-50/40 p-6 rounded-2xl border border-amber-100 text-center">
                <Clock size={24} className="text-[#f5a623] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-gray-900">Coverage Hours</h3>
                <p className="text-xs text-gray-600 mt-1">{data.workingHours}</p>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: HOME (DEFAULT) ================= */}
        {activePage === "home" && (
          <>
            {/* HERO SECTION */}
            <section className="bg-gradient-to-br from-amber-50/40 via-white to-amber-50/20 py-12 md:py-16 px-4 md:px-10 border-b border-gray-100">
              <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-center gap-10">
                <div className="flex-1 space-y-5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    <ShieldCheck size={13} />
                    Verified & Insured Pros
                  </div>

                  <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Your Home, <br />
                    <span className="text-[#f5a623]">Perfectely Maintained.</span>
                  </h1>

                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed max-w-md">
                    {data.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-900 bg-white px-3.5 py-2 rounded-xl border border-gray-200 shadow-2xs">
                      <Clock size={15} className="text-[#f5a623]" />
                      <span>{data.workingHours}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-900 bg-white px-3.5 py-2 rounded-xl border border-gray-200 shadow-2xs">
                      <MapPin size={15} className="text-[#f5a623]" />
                      <span className="truncate max-w-[180px]">{data.location}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => navigateTo("services")}
                      className="bg-[#f5a623] hover:bg-[#e09419] text-white text-xs font-bold px-7 py-3 rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                    >
                      <span>Explore All Services</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex-1 w-full relative">
                  <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3] max-w-md mx-auto border-4 border-white">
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
            <section className="py-14 px-4 md:px-10 max-w-[1300px] mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                <div>
                  <span className="text-xs font-bold text-[#f5a623] uppercase tracking-wider">
                    WHAT WE DO
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
                    Our Premium Services
                  </h2>
                </div>
                <button
                  onClick={() => navigateTo("services")}
                  className="text-xs font-bold text-[#f5a623] hover:underline flex items-center gap-1"
                >
                  View Catalog <ArrowRight size={13} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
      <footer className="bg-[#1e1b4b] text-white py-10 px-4 md:px-10 mt-auto">
        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-bold text-base text-white">{data.storeName}</h4>
            <p className="text-xs text-indigo-200 mt-1">
              {data.address || data.location}
            </p>
          </div>

          <div className="text-xs text-indigo-200 text-center">
            {data.phone && <p>Support: {data.phone}</p>}
            {data.email && <p className="mt-0.5">{data.email}</p>}
          </div>

          <p className="text-xs text-indigo-300">
            &copy; {new Date().getFullYear()} {data.storeName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
