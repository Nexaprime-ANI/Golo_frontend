"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import {
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  Menu,
  X,
  Check,
} from "lucide-react";
import { useTemplateBusinessData } from "../hooks/useTemplateBusinessData";

const DEFAULT_PRODUCTS = [
  {
    id: "p1",
    name: "Color Ballpoint Pens",
    price: "$4.00",
    desc: "A set of 5 color ballpoint pens perfect for drawing, writing and more. Available in 5 colors.",
    img: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=600&q=80",
    badge: "NEW",
    stockStatus: "IN STOCK",
  },
  {
    id: "p2",
    name: "Heavy Artist Ribbons",
    price: "$5.00",
    desc: "Premium artistic ribbons for all your decoration and DIY needs. Sold per bundle.",
    img: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
    badge: "NEW",
    stockStatus: "LIMITED",
  },
  {
    id: "p3",
    name: "Golden Leaf Pens",
    price: "$3.50",
    desc: "Traditional design with luxurious golden leaf details. Smooth writing experience.",
    img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    badge: "SALE",
    stockStatus: "IN STOCK",
  },
  {
    id: "p4",
    name: "Color Ballpoint Pencils",
    price: "$4.00",
    desc: "A pack of vibrant colored pencils for artists and students.",
    img: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80",
    badge: "NEW",
    stockStatus: "IN STOCK",
  },
  {
    id: "p5",
    name: "Fine Artist Brushes",
    price: "$8.50",
    desc: "Professional grade brushes for watercolor, acrylics, and oil painting.",
    img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
    badge: "NEW",
    stockStatus: "LIMITED",
  },
  {
    id: "p6",
    name: "Blank Canvas & Easel",
    price: "$12.00",
    desc: "Start your masterpiece with our premium stretched canvas and mini wooden easel.",
    img: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=600&q=80",
    badge: "SALE",
    stockStatus: "IN STOCK",
  },
];

const TEMPLATE1_DEFAULTS = {
  storeName: "Jumbo Stationary",
  tagline: "Stationery & Gifts",
  description:
    "Curating quality stationary and modern supplies for the creative individual. Your haven for high-quality products.",
  location: "123 STATIONARY ST, NEW YORK",
  address: "123 Stationary St, NY",
  phone: "+1 234 567 8900",
  whatsappNumber: "+1 234 567 8900",
  email: "hello@jumbo.com",
  workingHours: "Mon - Sat: 9:00 AM - 8:00 PM",
  bannerUrl:
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
  storyImg:
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=80",
  testimonialQuote:
    "\"Highly recommended stationary store in town. Best quality products, wide selection, and great service. I've found everything I needed for my artwork!\"",
  testimonialAvatarUrl:
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  heroHeadline: "Jumbo\nStationary",
  heroBtnText: "Explore All Our Products",
  highlight1Title: "10,000+ Customers",
  highlight1Desc: "Providing reliable products for your everyday needs.",
  highlight2Title: "Best Quality",
  highlight2Desc: "Find all your stationary needs in one place with best quality.",
  storyTitle: "Where Every Cup\nTells a Story",
  storyText1:
    "Immerse yourself in our collection and discover the joy of creating your best work with Jumbo Stationary. Let us fuel your creativity. Every product we make is crafted with premium quality materials, and a commitment to excellence.",
  storyText2:
    "When you put pen to paper, it gives you peace of mind. Let your ideas flow freely, with a trusted brand behind you, and a world of imagination ahead. Discover why \"Jumbo\" is a name you can trust, with quality in your hand.",
  products: DEFAULT_PRODUCTS,
  social: {
    instagram: "instagram.com/jumbostationary",
    facebook: "facebook.com/jumbostationary",
    twitter: "twitter.com/jumbostationary",
  },
};

export default function Template1View({ previewMode = "desktop", customData = null }) {
  const data = useTemplateBusinessData("template1", TEMPLATE1_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const rootRef = useRef(null);
  const sortRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 6;
  const SORT_OPTIONS = [
    { label: "Featured", value: "featured" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
    { label: "Name: A to Z", value: "name-asc" },
  ];

  const scrollTo = (id) => {
    setIsMobileMenuOpen(false);
    if (typeof window === "undefined") return;
    const el = rootRef.current?.querySelector(`#${id}`) || document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const productsList =
    Array.isArray(data.products) && data.products.length > 0
      ? data.products
      : DEFAULT_PRODUCTS;

  const parseNumericPrice = (item) => {
    if (typeof item?.rawPrice === "number") return item.rawPrice;
    if (typeof item?.numPrice === "number") return item.numPrice;
    return parseFloat(String(item?.price || "").replace(/[^0-9.]/g, "")) || 0;
  };

  const sortedProducts = useMemo(() => {
    const list = [...productsList];
    if (sortBy === "price-asc") {
      return list.sort((a, b) => parseNumericPrice(a) - parseNumericPrice(b));
    }
    if (sortBy === "price-desc") {
      return list.sort((a, b) => parseNumericPrice(b) - parseNumericPrice(a));
    }
    if (sortBy === "name-asc") {
      return list.sort((a, b) =>
        String(a?.name || "").localeCompare(String(b?.name || ""))
      );
    }
    return list;
  }, [productsList, sortBy]);

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = sortedProducts.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  const showingFrom = sortedProducts.length === 0 ? 0 : startIdx + 1;
  const showingTo = Math.min(startIdx + ITEMS_PER_PAGE, sortedProducts.length);
  const activeSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label || "Featured";

  const handlePageChange = (nextPage) => {
    const clamped = Math.max(1, Math.min(nextPage, totalPages));
    setCurrentPage(clamped);
    scrollTo("products");
  };

  // Split headline into lines if line breaks exist, or format nicely
  const headline = data.heroHeadline || data.storeName || "Jumbo\nStationary";
  const headlineParts = headline.includes("\n")
    ? headline.split("\n")
    : headline.includes(" – ")
    ? headline.split(" – ")
    : [headline];

  return (
    <div
      ref={rootRef}
      className={`min-h-screen bg-white font-sans text-gray-800 overflow-x-hidden ${
        isMobile ? "max-w-[420px] mx-auto text-sm" : "w-full"
      }`}
    >
      {/* HEADER */}
      <header className="bg-[#32a1c8] text-white py-3.5 sm:py-4 px-4 sm:px-6 md:px-12 flex items-center justify-between gap-2 sticky top-0 z-50">
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="flex items-center gap-2 cursor-pointer text-left min-w-0"
        >
          {data.logoUrl ? (
            <img
              src={data.logoUrl}
              alt={data.storeName || "Store"}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border-2 border-white shrink-0"
            />
          ) : (
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center shrink-0">
              <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-[#32a1c8] rounded-full"></div>
            </div>
          )}
          <span className="font-bold text-base sm:text-xl tracking-tight truncate max-w-[200px] sm:max-w-none">
            {data.storeName || "Jumbo Stationary"}
          </span>
        </button>

        {!isMobile && (
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button
              type="button"
              onClick={() => scrollTo("hero")}
              className="hover:text-yellow-200 transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollTo("products")}
              className="hover:text-yellow-200 transition-colors cursor-pointer"
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => scrollTo("about")}
              className="hover:text-yellow-200 transition-colors cursor-pointer"
            >
              About Us
            </button>
          </nav>
        )}

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className={`${isMobile ? "inline-flex" : "md:hidden inline-flex"} p-1.5 rounded-lg text-white hover:bg-white/15 transition-colors cursor-pointer`}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* MOBILE NAV DRAWER */}
      {isMobileMenuOpen && (
        <div className={`${isMobile ? "block" : "md:hidden block"} bg-[#2b8fb3] text-white border-b border-white/15 px-6 py-3 space-y-2 sticky top-16 z-40 shadow-md`}>
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="block w-full text-left py-1.5 text-sm font-medium hover:text-yellow-200 cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => scrollTo("products")}
            className="block w-full text-left py-1.5 text-sm font-medium hover:text-yellow-200 cursor-pointer"
          >
            Products
          </button>
          <button
            type="button"
            onClick={() => scrollTo("about")}
            className="block w-full text-left py-1.5 text-sm font-medium hover:text-yellow-200 cursor-pointer"
          >
            About Us
          </button>
        </div>
      )}

      {/* HERO SECTION */}
      <section
        id="hero"
        className="relative pt-6 sm:pt-12 pb-12 sm:pb-24 px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto overflow-hidden"
      >
        {/* Yellow corner accent */}
        <div
          className="absolute top-0 left-0 w-16 h-16 sm:w-32 sm:h-32 bg-[#ffc107]"
          style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
        ></div>

        <div className="relative z-10 flex flex-col md:flex-row shadow-2xl rounded-sm overflow-hidden">
          {/* Left image */}
          <div className="md:w-1/2 h-56 sm:h-[360px] md:h-[600px] relative">
            <img
              src={
                data.bannerUrl ||
                "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80"
              }
              alt={data.storeName || "Stationary Store"}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right content */}
          <div className="md:w-1/2 bg-white p-6 sm:p-10 md:p-16 flex flex-col justify-center border border-gray-100">
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-[#ffc107] leading-tight sm:leading-none mb-4 sm:mb-6 break-words">
              {headlineParts.map((part, i) => (
                <React.Fragment key={i}>
                  {part}
                  {i < headlineParts.length - 1 && <br />}
                </React.Fragment>
              ))}
            </h1>

            <div className="flex items-start sm:items-center gap-2 text-gray-500 mb-6 sm:mb-10 text-xs sm:text-sm font-medium tracking-wider sm:tracking-widest uppercase">
              <MapPin size={16} className="text-[#ffc107] shrink-0 mt-0.5 sm:mt-0" />
              <span className="break-words">
                {data.address || data.location || "123 STATIONARY ST, NEW YORK"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 mb-8 sm:mb-12">
              <div>
                <h3 className="font-bold text-gray-900 mb-1.5 sm:mb-2 flex items-center gap-2 text-sm sm:text-base">
                  <div className="w-1.5 h-1.5 bg-[#ffc107] rounded-full shrink-0"></div>
                  {data.highlight1Title || "10,000+ Customers"}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {data.highlight1Desc ||
                    "Providing reliable products for your everyday needs."}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1.5 sm:mb-2 flex items-center gap-2 text-sm sm:text-base">
                  <div className="w-1.5 h-1.5 bg-[#ffc107] rounded-full shrink-0"></div>
                  {data.highlight2Title || "Best Quality"}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {data.highlight2Desc ||
                    "Find all your stationary needs in one place with best quality."}
                </p>
              </div>
            </div>

            <div>
              <button
                onClick={() => scrollTo("products")}
                className="w-full sm:w-auto text-center border-2 border-[#ffc107] text-[#ffc107] hover:bg-[#ffc107] hover:text-white transition-colors px-6 sm:px-8 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wide cursor-pointer"
              >
                {data.heroBtnText || "Explore All Our Products"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY SECTION */}
      <section id="about" className="flex flex-col md:flex-row">
        <div className="md:w-1/2 bg-[#b5d8e6] p-7 sm:p-12 md:p-24 flex flex-col justify-center items-center text-center">
          <div className="flex items-center gap-2 mb-4 sm:mb-6">
            <div className="w-4 h-4 rounded-full border-2 border-gray-800 flex items-center justify-center">
              <div className="w-1 h-1 bg-gray-800 rounded-full"></div>
            </div>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-800 uppercase">
              Our Story
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif text-[#297895] mb-5 sm:mb-8 leading-tight">
            {(data.storyTitle || "Where Every Cup\nTells a Story")
              .split("\n")
              .map((line, idx) => (
                <React.Fragment key={idx}>
                  {line}
                  {idx === 0 && <br />}
                </React.Fragment>
              ))}
          </h2>

          <div className="max-w-md space-y-4 sm:space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <p>
              {data.storyText1 ||
                data.description ||
                "Immerse yourself in our collection and discover the joy of creating your best work with Jumbo Stationary. Let us fuel your creativity. Every product we make is crafted with premium quality materials, and a commitment to excellence."}
            </p>
            <p className="font-medium text-gray-900">
              {data.storyText2 ||
                'When you put pen to paper, it gives you peace of mind. Let your ideas flow freely, with a trusted brand behind you, and a world of imagination ahead. Discover why "Jumbo" is a name you can trust, with quality in your hand.'}
            </p>
          </div>
        </div>

        <div className="md:w-1/2 h-[260px] sm:h-[380px] md:h-auto md:min-h-[500px]">
          <img
            src={
              data.storyImg ||
              "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=80"
            }
            alt="Our Story"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" className="py-10 sm:py-20 px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-7 sm:mb-10 border-b border-gray-200 pb-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
            <span className="w-4 h-[1px] bg-gray-400 shrink-0"></span>
            <span>
              SHOWING {showingFrom}-{showingTo} OF {sortedProducts.length} PRODUCTS
            </span>
          </div>

          <div className="relative self-end sm:self-auto" ref={sortRef}>
            <button
              type="button"
              onClick={() => setIsSortOpen((prev) => !prev)}
              className="flex items-center gap-4 text-sm font-medium border border-gray-200 rounded px-4 py-2 hover:bg-gray-50 cursor-pointer"
            >
              <span>Sort by: {activeSortLabel}</span>
              <ChevronDown
                size={14}
                className={`transition-transform ${isSortOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isSortOpen && (
              <div className="absolute right-0 mt-1.5 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-30">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setSortBy(opt.value);
                      setCurrentPage(1);
                      setIsSortOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 text-left text-xs font-medium flex items-center justify-between hover:bg-gray-50 cursor-pointer ${
                      sortBy === opt.value ? "text-[#32a1c8] font-bold" : "text-gray-700"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {sortBy === opt.value && <Check size={13} />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 sm:gap-x-8 gap-y-8 sm:gap-y-12">
          {paginatedProducts.map((item, idx) => (
            <div key={item.id || startIdx + idx} className="group cursor-pointer">
              <div className="relative aspect-square overflow-hidden mb-4 rounded-sm bg-gray-100">
                <div className="absolute top-3 left-3 z-10 flex gap-2">
                  <span className="bg-white text-xs font-bold px-2 py-1 rounded-sm shadow-sm">
                    {item.badge || ((startIdx + idx) % 2 === 0 ? "NEW" : "SALE")}
                  </span>
                  <span className="bg-white text-xs font-bold px-2 py-1 rounded-sm shadow-sm">
                    {item.stockStatus || "IN STOCK"}
                  </span>
                </div>
                <img
                  src={
                    item.img ||
                    item.imageUrl ||
                    DEFAULT_PRODUCTS[(startIdx + idx) % DEFAULT_PRODUCTS.length].img
                  }
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-gray-900 text-lg">{item.name}</h3>
                <span className="font-bold text-[#ffc107]">{item.price}</span>
              </div>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                {item.desc || item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mt-10 sm:mt-16">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => handlePageChange(safePage - 1)}
            className={`text-sm font-bold pb-1 uppercase tracking-wider transition-colors ${
              safePage <= 1
                ? "text-gray-300 cursor-not-allowed"
                : "text-[#ffc107] border-b-2 border-[#ffc107] cursor-pointer hover:opacity-80"
            }`}
          >
            PREV
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => handlePageChange(pageNum)}
                className={`w-8 h-8 rounded-full text-sm font-bold transition-colors cursor-pointer ${
                  safePage === pageNum
                    ? "bg-[#ffc107] text-white shadow-xs"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {pageNum}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => handlePageChange(safePage + 1)}
            className={`text-sm font-bold pb-1 uppercase tracking-wider transition-colors ${
              safePage >= totalPages
                ? "text-gray-300 cursor-not-allowed"
                : "text-[#ffc107] border-b-2 border-[#ffc107] cursor-pointer hover:opacity-80"
            }`}
          >
            NEXT
          </button>
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section className="flex flex-col md:flex-row bg-[#b5d8e6] mb-12 sm:mb-20">
        <div className="md:w-1/2 p-7 sm:p-12 md:p-24 flex flex-col justify-center items-center text-center">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mb-5 sm:mb-8 border-4 border-white shadow-lg">
            <img
              src={
                data.testimonialAvatarUrl ||
                data.testimonialImageUrl ||
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80"
              }
              alt="Customer"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-base sm:text-lg md:text-xl font-medium text-gray-900 max-w-md leading-relaxed italic">
            {data.testimonialQuote ||
              '"Highly recommended stationary store in town. Best quality products, wide selection, and great service. I\'ve found everything I needed for my artwork!"'}
          </p>
        </div>
        <div className="md:w-1/2 h-[240px] sm:h-[300px] md:h-auto md:min-h-[400px]">
          <img
            src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80"
            alt="Store Testimonial"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 mb-14 sm:mb-24">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#ffc107] text-center mb-8 sm:mb-12">
          {data.storeName || "Jumbo Stationary"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="border border-gray-200 rounded-sm p-5 sm:p-6 flex flex-col items-center text-center gap-3 bg-white hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 rounded-full bg-[#f0f9fb] text-[#32a1c8] flex items-center justify-center">
              <Phone size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                CALL US
              </p>
              <p className="font-medium text-gray-900 text-sm break-words">
                {data.phone || data.whatsappNumber || "+1 234 567 8900"}
              </p>
            </div>
          </div>

          <div className="border border-gray-200 rounded-sm p-5 sm:p-6 flex flex-col items-center text-center gap-3 bg-white hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 rounded-full bg-[#f0f9fb] text-[#32a1c8] flex items-center justify-center">
              <MapPin size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                VISIT US
              </p>
              <p className="font-medium text-gray-900 text-sm break-words">
                {data.address || data.location || "123 Stationary St, NY"}
              </p>
            </div>
          </div>

          <div className="border border-gray-200 rounded-sm p-5 sm:p-6 flex flex-col items-center text-center gap-3 bg-white hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 rounded-full bg-[#f0f9fb] text-[#32a1c8] flex items-center justify-center">
              <Mail size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                EMAIL US
              </p>
              <p className="font-medium text-gray-900 text-sm break-all">
                {data.email || "hello@jumbo.com"}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#b5d8e6] p-5 sm:p-8 md:p-12 rounded-sm relative overflow-hidden">
          <h3 className="text-xl font-bold text-[#297895] mb-6 flex items-center gap-2">
            <div className="w-2 h-2 bg-[#ffc107] rounded-full"></div>
            OUR DETAILS
          </h3>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-white/80 border border-transparent focus:border-white rounded-sm outline-none transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-white/80 border border-transparent focus:border-white rounded-sm outline-none transition-colors"
                  placeholder="Your Email"
                />
              </div>
            </div>
            <div className="flex flex-col h-full">
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Message
              </label>
              <textarea
                className="w-full flex-1 min-h-[100px] px-4 py-3 bg-white/80 border border-transparent focus:border-white rounded-sm outline-none transition-colors resize-none mb-4"
                placeholder="Your Message"
              ></textarea>
              <button
                type="button"
                className="w-full md:w-auto self-center md:self-end bg-[#ffc107] text-white font-bold px-10 py-3 rounded-full hover:bg-yellow-500 transition-colors shadow-md cursor-pointer"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#3B9DB9] text-white py-10 sm:py-16 px-4 sm:px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 relative">
          <div className="space-y-5 md:pr-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 border-[2.5px] border-white rotate-45 shrink-0 ml-1"></div>
              <span className="font-serif font-bold text-xl tracking-tight ml-2">
                {data.storeName || "Jumbo Stationary"}
              </span>
            </div>
            <p className="text-[13px] text-white/90 leading-relaxed font-medium">
              {data.footerDesc ||
                data.description ||
                "Curating quality stationary and modern supplies for the creative individual. Your haven for high-quality products."}
            </p>
          </div>

          <div>
            <h4 className="font-serif font-bold text-base mb-5 text-white tracking-wide">
              Shop Collections
            </h4>
            <ul className="space-y-4 text-[13px] text-white/90 font-medium">
              <li>
                <button
                  onClick={() => scrollTo("hero")}
                  className="hover:opacity-80 transition-opacity cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("products")}
                  className="hover:opacity-80 transition-opacity cursor-pointer"
                >
                  Products
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-base mb-5 text-white tracking-wide">
              Information
            </h4>
            <ul className="space-y-4 text-[13px] text-white/90 font-medium">
              <li>
                <button
                  onClick={() => scrollTo("about")}
                  className="hover:opacity-80 transition-opacity cursor-pointer"
                >
                  Our Story
                </button>
              </li>
            </ul>
          </div>

          <div className="relative">
            <h4 className="font-serif font-bold text-base mb-5 text-white tracking-wide">
              Connect
            </h4>
            <ul className="space-y-3 sm:space-y-4 text-[13px] text-white/90 font-medium md:mb-12">
              <li className="flex items-start gap-3">
                <Mail size={16} className="shrink-0 mt-0.5" />
                <span className="break-all">{data.email || "hello@jumbostationary.com"}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="shrink-0 mt-0.5" />
                <span className="break-words">{data.address || data.location || "123 Stationary Ave, NY"}</span>
              </li>
            </ul>

            <div className="flex gap-5 mt-8 md:mt-0 md:absolute md:bottom-0 md:right-0">
              {data.social?.instagram && (
                <a
                  href={`https://${data.social.instagram.replace(/^https?:\/\//, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:opacity-80 transition-opacity"
                >
                  <Instagram size={18} strokeWidth={2} />
                </a>
              )}
              {data.social?.facebook && (
                <a
                  href={`https://${data.social.facebook.replace(/^https?:\/\//, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:opacity-80 transition-opacity"
                >
                  <Facebook size={18} strokeWidth={2} />
                </a>
              )}
              {data.social?.twitter && (
                <a
                  href={`https://${data.social.twitter.replace(/^https?:\/\//, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:opacity-80 transition-opacity"
                >
                  <Twitter size={18} strokeWidth={2} />
                </a>
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
