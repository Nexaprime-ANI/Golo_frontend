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
    `Hi ${storeName || "Team"}, I would like to enquire about ${itemName || "your offerings"}.`
  );
  return `https://wa.me/${digits}?text=${text}`;
}

const DEFAULT_BAKES = [
  {
    id: "b1",
    name: "Citrus Zest Brioche",
    price: "₹180",
    numPrice: 180,
    desc: "Golden buttery brioche loaf infused with fresh orange zest and organic vanilla glaze.",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    tags: ["Best Seller", "Citrus"],
  },
  {
    id: "b2",
    name: "Dark Chocolate Babka",
    price: "₹240",
    numPrice: 240,
    desc: "Braided Jewish sweet bread generously swirled with 70% dark Belgian chocolate.",
    img: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=600&q=80",
    tags: ["Chocolate", "Signature"],
  },
  {
    id: "b3",
    name: "Heritage Country Sourdough",
    price: "₹190",
    numPrice: 190,
    desc: "Naturally leavened crusty sourdough made with organic stoneground rye and whole wheat.",
    img: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80",
    tags: ["Sourdough", "Vegan"],
  },
  {
    id: "b4",
    name: "Almond Frangipane Tart",
    price: "₹220",
    numPrice: 220,
    desc: "Buttery shortcrust filled with roasted almond cream and topped with toasted slivers.",
    img: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80",
    tags: ["Patisserie", "Nuts"],
  },
  {
    id: "b5",
    name: "Glazed Hazelnut Eclair",
    price: "₹160",
    numPrice: 160,
    desc: "Crisp choux pastry filled with silky praline diplomat cream and dark chocolate mirror glaze.",
    img: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
    tags: ["French", "Sweet"],
  },
  {
    id: "b6",
    name: "Honey Cinnamon Morning Bun",
    price: "₹150",
    numPrice: 150,
    desc: "Laminated croissant dough rolled in Vietnamese cinnamon, raw honey, and brown sugar.",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
    tags: ["Morning Special"],
  },
];

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80",
    alt: "Golden Croissants",
  },
  {
    src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80",
    alt: "Berry Fruit Cake",
  },
  {
    src: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=700&q=80",
    alt: "Meringue Tart",
  },
  {
    src: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=700&q=80",
    alt: "Crispy Biscuits",
  },
  {
    src: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=700&q=80",
    alt: "Glazed Hazelnut Eclairs",
  },
  {
    src: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=80",
    alt: "Swirl Cookies on Yellow",
  },
  {
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80",
    alt: "Artisan Breads on Platter",
  },
  {
    src: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=700&q=80",
    alt: "Chef Garnishing Tart",
  },
  {
    src: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=700&q=80",
    alt: "Frosted Citrus Cupcake",
  },
];

const FAQS = [
  {
    question: "What products do you offer?",
    answer:
      "We offer an exquisite variety of artisanal breads, handcrafted croissants, eclairs, seasonal fruit tarts, cookies, and made-from-scratch pastries baked fresh daily.",
  },
  {
    question: "Are your products baked fresh every day?",
    answer:
      "Yes! Every item is prepared and baked fresh every single morning by our pastry team using 100% natural heritage flours and pure European butter. We never serve day-old bakes.",
  },
  {
    question: "Do you cater for custom celebration cakes and events?",
    answer:
      "Yes! We design bespoke celebration cakes, dessert tables, and party catering platters with 48 hours advance notice.",
  },
  {
    question: "Can I place an order for home delivery or pickup?",
    answer:
      "Absolutely. You can order online directly or reach us by phone / WhatsApp for convenient store pickup and fast doorstep delivery.",
  },
];

const TEMPLATE6_DEFAULTS = {
  storeName: "Sand & Saga Bakery",
  tagline: "Bakery & Confectionery",
  category: "Bakery & Confectionery",
  description:
    "Handcrafted daily using stone-ground heritage flours and natural sourdough starters. Sand & Saga Bakery brings warmth, nostalgia, and pure craftsmanship to every loaf.",
  location: "Tarabai Park, Kolhapur",
  address: "45 Bakery Hill, Tarabai Park, Kolhapur",
  phone: "+91 99001 23456",
  whatsappNumber: "+91 99001 23456",
  email: "hello@sandandsagabakery.in",
  workingHours: "Tue - Sun: 7:00 AM - 9:00 PM",
  bannerUrl:
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
  storyImg:
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
  subdomain: "sandandsagabakery",
  navHomeLabel: "Home",
  navProductsLabel: "Catalogue",
  navAboutLabel: "Our Story",
  navGalleryLabel: "Gallery",
  navFaqsLabel: "FAQs",
  navContactLabel: "Contact",
  statusBadge: "Enquire Now",
  heroBadge: "CRAFTED WITH EXCELLENCE",
  heroHeadline: "Sand & Saga Bakery",
  heroSubtitle: "",
  heroBtnText: "Explore Our Catalogue",
  servicesEyebrow: "FEATURED COLLECTION",
  servicesSectionTitle: "Signature Offerings",
  featuredCtaText: "View All",
  itemCtaText: "Order / Enquire",
  portfolioBadge: "OUR CATALOGUE",
  portfolioTitle: "Products & Offerings",
  portfolioSubtitle: "Explore our curated selection crafted with quality and care.",
  welcomeHeadline: "Welcome to Sand & Saga Bakery",
  storyTitle: "Our Story & Craftsmanship",
  aboutStory:
    "Every product we create reflects an unwavering commitment to authentic quality, thoughtful sourcing, and dedicated care for our customers.",
  aboutBtnText: "Browse Full Catalogue",
  galleryEyebrow: "VISUAL SHOWCASE",
  galleryTitle: "Our Gallery",
  gallerySubtitle: "A closer look at our workspace, creations, and customer favorites.",
  faqEyebrow: "COMMON QUESTIONS",
  faqTitle: "Frequently Asked Questions",
  faqSubtitle: "Everything you need to know about our offerings, ordering, and service.",
  contactEyebrow: "CONNECT WITH US",
  contactHeadline: "Visit or Contact Us",
  contactSubtitle: "Reach out anytime for custom orders, bookings, or store directions.",
  contactAddressLabel: "Store Address",
  contactPhoneLabel: "Customer Helpline",
  contactHoursLabel: "Business Hours",
  contactCallLabel: "Call Us",
  contactWhatsappLabel: "Message on WhatsApp",
  social: {
    instagram: "instagram.com/sandandsagabakery",
    facebook: "facebook.com/sandandsagabakery",
    youtube: "https://youtube.com/@sandandsagabakery",
    otherLink: "https://www.sandandsagabakery.in",
  },
  faqs: FAQS,
  products: DEFAULT_BAKES.slice(0, 3).map((p) => ({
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
  { label: "Price – High to Low", value: "price-desc" },
  { label: "Price – Low to High", value: "price-asc" },
  { label: "Alphabetically", value: "alpha" },
  { label: "Recently Added", value: "recent" },
];

/**
 * Template 6 View: Bakery & Full Website (6 Pages: Home, Bakes, Heritage, Gallery, FAQs, Contact)
 * Preserves the exact visual styling while binding every customizable field and interaction.
 */
export default function Template6View({
  previewMode = "desktop",
  customData = null,
  subPage,
  onNavigate,
}) {
  const data = useTemplateBusinessData("template6", TEMPLATE6_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const [localSubPage, setLocalSubPage] = useState(subPage || "home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Search, Sort & Pagination states for Bakes catalog
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("price-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef(null);

  // FAQ accordion open index state
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const activePage = onNavigate ? (subPage || localSubPage) : localSubPage;

  const navigateTo = (page) => {
    setLocalSubPage(page);
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(page);
    }
  };

  useEffect(() => {
    const handleOutside = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, sortBy, activePage]);

  // Merge form products with bakery catalog
  const bakesList = useMemo(() => {
    if (data.products && data.products.length > 0) {
      return data.products.map((p, idx) => {
        const rawNum =
          typeof p.rawPrice === "number"
            ? p.rawPrice
            : parseFloat(String(p.price || "").replace(/[^0-9.]/g, "")) || (idx + 1) * 160;
        const parsedTags = Array.isArray(p.tags)
          ? p.tags
          : typeof p.tags === "string" && p.tags.trim()
          ? p.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : ["Featured"];
        return {
          id: p.id || `item-${idx}`,
          name: p.name,
          price: p.price,
          numPrice: rawNum,
          desc:
            p.desc1 ||
            p.desc ||
            "Quality offering crafted and curated for our customers.",
          desc2: p.desc2 || "",
          img: p.img || DEFAULT_BAKES[idx % DEFAULT_BAKES.length].img,
          tags: parsedTags,
        };
      });
    }
    return DEFAULT_BAKES;
  }, [data.products]);

  // Filter & sort bakes
  const filteredBakes = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    let list = bakesList.filter(
      (b) =>
        !q ||
        b.name.toLowerCase().includes(q) ||
        String(b.desc || "").toLowerCase().includes(q) ||
        (b.tags || []).some((t) => String(t).toLowerCase().includes(q))
    );

    if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.numPrice - a.numPrice);
    } else if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.numPrice - b.numPrice);
    } else if (sortBy === "alpha") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "recent") {
      list = [...list].reverse();
    }
    return list;
  }, [bakesList, searchTerm, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredBakes.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedBakes = useMemo(() => {
    const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredBakes.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  }, [filteredBakes, safePage]);

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.value === sortBy)?.label || "Price – High to Low";

  const galleryList = useMemo(() => {
    if (Array.isArray(data.galleryImages) && data.galleryImages.length > 0) {
      return data.galleryImages
        .filter((img) => img && (img.url || img.src))
        .map((img, idx) => ({
          id: img.id || `gal-${idx}`,
          src: img.url || img.src,
          alt: img.label || img.alt || `Gallery Photo ${idx + 1}`,
        }));
    }
    if (Array.isArray(data.businessImages) && data.businessImages.length > 0) {
      return data.businessImages
        .filter((img) => img && (img.url || img.src))
        .map((img, idx) => ({
          id: img.id || `biz-${idx}`,
          src: img.url || img.src,
          alt: img.label || img.alt || `Photo ${idx + 1}`,
        }));
    }
    return GALLERY_IMAGES.map((img, idx) => ({ id: `def-${idx}`, ...img }));
  }, [data.galleryImages, data.businessImages]);

  const storyStripList = useMemo(() => {
    if (Array.isArray(data.storyImages) && data.storyImages.length > 0) {
      return data.storyImages
        .filter((img) => img && (img.url || img.src))
        .map((img, idx) => ({
          id: img.id || `story-${idx}`,
          src: img.url || img.src,
          alt: img.label || img.alt || `Our Story Photo ${idx + 1}`,
        }));
    }
    return galleryList.slice(0, 4);
  }, [data.storyImages, galleryList]);

  const faqList = useMemo(() => {
    if (Array.isArray(data.faqs) && data.faqs.length > 0) {
      return data.faqs.filter((f) => f && (f.question || f.answer));
    }
    return FAQS;
  }, [data.faqs]);

  const navItems = [
    { id: "home", label: data.navHomeLabel || "Home" },
    { id: "products", label: data.navProductsLabel || "Catalogue" },
    { id: "about", label: data.navAboutLabel || "Our Story" },
    { id: "gallery", label: data.navGalleryLabel || "Gallery" },
    { id: "faqs", label: data.navFaqsLabel || "FAQs" },
    { id: "contact", label: data.navContactLabel || "Contact" },
  ];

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
              <div className="w-7 h-7 bg-[#d4a329] rounded-lg flex items-center justify-center text-white shrink-0">
                <Coffee size={15} />
              </div>
            )}
            <span className="font-serif font-bold text-base sm:text-lg text-[#1f284c] tracking-tight ml-0.5 truncate max-w-[140px] sm:max-w-[200px]">
              {data.storeName}
            </span>
          </button>

          {!isMobile && (
            <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-gray-500">
              {navItems.map((navItem) => (
                <button
                  key={navItem.id}
                  onClick={() => navigateTo(navItem.id)}
                  className={`transition-colors cursor-pointer whitespace-nowrap ${
                    activePage === navItem.id
                      ? "text-[#d4a329] font-bold"
                      : "hover:text-[#d4a329]"
                  }`}
                >
                  {navItem.label}
                </button>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => navigateTo("products")}
              className="text-[10.5px] sm:text-[11px] font-bold bg-[#1f284c] hover:bg-[#2e3b6d] text-white px-2.5 sm:px-3.5 py-1.5 rounded-full shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
            >
              {data.statusBadge || "Enquire Now"}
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
          {navItems.map((navItem) => (
            <button
              key={navItem.id}
              type="button"
              onClick={() => navigateTo(navItem.id)}
              className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer block ${
                activePage === navItem.id
                  ? "text-[#1f284c] bg-[#faf6ed] font-bold border-l-2 border-[#d4a329]"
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
        {/* ================= VIEW: PRODUCTS / CATALOG SUBPAGE ================= */}
        {activePage === "products" && (
          <div className="w-full min-h-screen px-4 md:px-12 py-7 sm:py-10 max-w-[1280px] mx-auto animate-fadeIn">
            <div className="mb-6 sm:mb-8 flex flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#d4a329] uppercase">
                  {data.portfolioBadge || "OUR CATALOGUE"}
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#1f284c] mt-1">
                  {data.portfolioTitle || "Products & Offerings"}
                </h1>
                {data.portfolioSubtitle && (
                  <p className="text-xs text-gray-500 mt-1 max-w-md">
                    {data.portfolioSubtitle}
                  </p>
                )}
              </div>
              <button
                onClick={() => navigateTo("home")}
                className="text-xs font-bold text-[#d4a329] hover:underline cursor-pointer shrink-0"
              >
                ← Back to {data.navHomeLabel || "Home"}
              </button>
            </div>

            {/* SEARCH AND SORT BAR */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="relative flex-1 max-w-md">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search collection..."
                  className="w-full bg-[#f4ebe0] border border-[#d8cdbf] rounded-full pl-9 pr-4 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#d4a329] focus:bg-white transition-all shadow-inner"
                />
              </div>

              <div className="relative flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto" ref={sortRef}>
                <span className="text-[11px] font-bold tracking-wider text-gray-500 uppercase">
                  SORT BY:
                </span>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsSortOpen((o) => !o)}
                    className="bg-white border border-[#d8cdbf] rounded-[8px] px-3.5 py-1.5 text-xs font-medium text-gray-800 flex items-center gap-2 hover:border-[#d4a329] transition-colors shadow-sm cursor-pointer"
                  >
                    <span>{currentSortLabel}</span>
                    <ChevronDown
                      size={14}
                      className={`text-gray-500 transition-transform ${
                        isSortOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isSortOpen && (
                    <div className="absolute right-0 top-full mt-1.5 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-1 z-30">
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            setSortBy(opt.value);
                            setIsSortOpen(false);
                          }}
                          className={`w-full text-left px-3.5 py-2 text-xs transition-colors flex items-center justify-between cursor-pointer ${
                            sortBy === opt.value
                              ? "text-[#d4a329] font-bold bg-[#faf6ed]"
                              : "text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {sortBy === opt.value && <span>✓</span>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* CATALOG GRID */}
            {paginatedBakes.length === 0 ? (
              <div className="bg-[#faf6ed] border border-dashed border-[#e3d2b4] rounded-2xl p-10 text-center space-y-3">
                <p className="text-sm font-semibold text-[#1f284c]">
                  No items match your search.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="text-xs font-bold text-[#d4a329] hover:underline cursor-pointer"
                >
                  Show All Items
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedBakes.map((item) => {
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
                              className="bg-[#1f284c]/80 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded-full font-medium"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif font-bold text-base text-[#1f284c]">
                            {item.name}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                            {item.desc}
                          </p>
                          {item.desc2 && (
                            <p className="text-[11px] font-medium text-[#d4a329] mt-1.5 truncate">
                              {item.desc2}
                            </p>
                          )}
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                          <span className="text-sm font-extrabold text-[#d4a329]">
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
                              className="text-xs font-bold text-[#1f284c] group-hover:underline cursor-pointer"
                            >
                              {data.itemCtaText || "Order / Enquire"}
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
                  className={`border border-[#d4a329] px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    safePage <= 1
                      ? "opacity-40 cursor-not-allowed text-[#d4a329]"
                      : "text-[#1f284c] hover:bg-[#d4a329] hover:text-white cursor-pointer"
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
                        ? "bg-[#d4a329] text-white"
                        : "bg-[#faf6ed] text-[#1f284c] hover:bg-[#d4a329] hover:text-white"
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className={`border border-[#d4a329] px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    safePage >= totalPages
                      ? "opacity-40 cursor-not-allowed text-[#d4a329]"
                      : "text-[#1f284c] hover:bg-[#d4a329] hover:text-white cursor-pointer"
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {/* ================= VIEW: HERITAGE / ABOUT SUBPAGE ================= */}
        {activePage === "about" && (
          <div className="w-full pb-10 sm:pb-16 animate-fadeIn">
            {/* 1. TOP GALLERY STRIP */}
            {storyStripList.length > 0 && (
              <section
                className={`w-full grid gap-0 border-b border-gray-200 ${
                  storyStripList.length === 1
                    ? "grid-cols-1"
                    : storyStripList.length === 2
                    ? "grid-cols-2"
                    : storyStripList.length === 3
                    ? "grid-cols-2 md:grid-cols-3"
                    : "grid-cols-2 md:grid-cols-4"
                }`}
              >
                {storyStripList.slice(0, 4).map((img, idx) => (
                  <div
                    key={img.id || idx}
                    className="relative aspect-[4/3] md:aspect-[3/4] overflow-hidden group bg-gray-100"
                  >
                    <img
                      src={img.src}
                      alt={img.alt || `${data.storeName} Story Photo ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                ))}
              </section>
            )}

            {/* 2. WELCOME BANNER (SLATE BLUE) */}
            <section className="w-full bg-[#6c7f9f] text-white py-9 sm:py-14 px-4 sm:px-6 md:px-14 text-center">
              <div className="max-w-[860px] mx-auto space-y-3 sm:space-y-4">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold font-serif italic text-[#1f284c] tracking-tight leading-tight">
                  {data.welcomeHeadline || `Welcome to ${data.storeName}`}
                </h1>
                <p className="text-xs md:text-sm text-white/95 leading-relaxed font-light">
                  {data.description}
                </p>
              </div>
            </section>

            {/* 3. OUR STORY SECTION */}
            <section className="w-full bg-white py-9 sm:py-14 px-4 sm:px-6 md:px-14 border-b border-[#e2d8ca]">
              <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
                <div className="lg:col-span-6 space-y-4 sm:space-y-5">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif italic text-[#1f284c] tracking-tight">
                    {data.storyTitle || "Our Story & Craftsmanship"}
                  </h2>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                    {data.aboutStory ||
                      data.storyText1 ||
                      data.description ||
                      "Every product and service we deliver reflects an unwavering commitment to authentic quality, thoughtful sourcing, and dedicated care for our customers."}
                  </p>
                  <div>
                    <button
                      onClick={() => navigateTo("products")}
                      className="bg-[#d4a329] hover:bg-[#b88c1f] text-white font-bold text-xs px-6 py-2.5 rounded-full transition-colors cursor-pointer"
                    >
                      {data.aboutBtnText || "Browse Full Catalogue"}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 aspect-[16/10] sm:aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-gray-100">
                  <img
                    src={data.storyImageUrl || data.storyImg || data.bannerUrl}
                    alt={data.storeName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= VIEW: GALLERY SUBPAGE ================= */}
        {activePage === "gallery" && (
          <div className="max-w-[1240px] mx-auto px-4 md:px-10 py-7 sm:py-10 animate-fadeIn space-y-6 sm:space-y-10">
            <div>
              <span className="text-[10px] font-bold text-[#d4a329] uppercase tracking-wider">
                {data.galleryEyebrow || "VISUAL SHOWCASE"}
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#1f284c] mt-1">
                {data.galleryTitle || "Our Gallery"}
              </h1>
              {data.gallerySubtitle && (
                <p className="text-xs text-gray-500 mt-1 max-w-lg">
                  {data.gallerySubtitle}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {galleryList.map((img, idx) => (
                <div
                  key={img.id || idx}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group bg-gray-100"
                >
                  <img
                    src={img.src}
                    alt={img.alt || `Gallery Photo ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {img.alt && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent px-4 py-3">
                      <p className="text-xs font-semibold text-white truncate">
                        {img.alt}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= VIEW: FAQS SUBPAGE ================= */}
        {activePage === "faqs" && (
          <div className="max-w-[900px] mx-auto px-4 md:px-10 py-8 sm:py-12 animate-fadeIn space-y-6 sm:space-y-8">
            <div className="text-center">
              <span className="text-[10px] font-bold text-[#d4a329] uppercase tracking-wider">
                {data.faqEyebrow || "COMMON QUESTIONS"}
              </span>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1f284c] mt-1">
                {data.faqTitle || "Frequently Asked Questions"}
              </h1>
              <p className="text-xs text-gray-500 mt-2">
                {data.faqSubtitle ||
                  "Everything you need to know about our offerings, ordering, and service."}
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {faqList.map((faq, idx) => (
                <div
                  key={faq.id || idx}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs"
                >
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 text-left flex items-center justify-between gap-3 text-xs font-bold text-[#1f284c] hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={16}
                      className={`text-gray-400 transition-transform shrink-0 ${
                        openFaqIndex === idx ? "rotate-180 text-[#d4a329]" : ""
                      }`}
                    />
                  </button>
                  {openFaqIndex === idx && (
                    <div className="px-4 sm:px-5 pb-4 text-xs text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= VIEW: CONTACT SUBPAGE ================= */}
        {activePage === "contact" && (
          <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-8 sm:py-12 animate-fadeIn space-y-7 sm:space-y-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-[10px] font-bold text-[#d4a329] uppercase tracking-wider">
                {data.contactEyebrow || "CONNECT WITH US"}
              </span>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1f284c] mt-1">
                {data.contactHeadline || "Visit or Contact Us"}
              </h1>
              <p className="text-xs text-gray-500 mt-2">
                {data.contactSubtitle ||
                  "Reach out anytime for custom orders, bookings, or store directions."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-[#faf6ed] p-5 sm:p-6 rounded-2xl border border-[#ebdcc4] text-center break-words">
                <MapPin size={24} className="text-[#d4a329] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#1f284c]">
                  {data.contactAddressLabel || "Store Address"}
                </h3>
                <p className="text-xs text-gray-600 mt-1 break-words">{data.address || data.location}</p>
              </div>

              <div className="bg-[#faf6ed] p-5 sm:p-6 rounded-2xl border border-[#ebdcc4] text-center break-words">
                <Phone size={24} className="text-[#d4a329] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#1f284c]">
                  {data.contactPhoneLabel || "Customer Helpline"}
                </h3>
                <div className="text-xs text-gray-600 mt-1 space-y-1">
                  {(data.phone || data.whatsappNumber) && (
                    <p>
                      <a
                        href={`tel:${data.phone || data.whatsappNumber}`}
                        className="hover:text-[#1f284c] font-medium"
                      >
                        {data.phone || data.whatsappNumber}
                      </a>
                    </p>
                  )}
                  {data.email && (
                    <p>
                      <a href={`mailto:${data.email}`} className="hover:text-[#1f284c] break-all">
                        {data.email}
                      </a>
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-[#faf6ed] p-5 sm:p-6 rounded-2xl border border-[#ebdcc4] text-center">
                <Clock size={24} className="text-[#d4a329] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#1f284c]">
                  {data.contactHoursLabel || "Business Hours"}
                </h3>
                <p className="text-xs text-gray-600 mt-1">{data.workingHours}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
              {data.phone && (
                <a
                  href={`tel:${data.phone}`}
                  className="w-full sm:w-auto justify-center bg-[#1f284c] hover:bg-[#2b3765] text-white px-6 py-2.5 rounded-full text-xs font-bold inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  <Phone size={14} /> {data.contactCallLabel || "Call Us"}
                </a>
              )}
              {buildWhatsAppHref(
                data.whatsappNumber || data.phone,
                "your offerings and availability",
                data.storeName
              ) && (
                <a
                  href={buildWhatsAppHref(
                    data.whatsappNumber || data.phone,
                    "your offerings and availability",
                    data.storeName
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto justify-center bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full text-xs font-bold inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle size={14} /> {data.contactWhatsappLabel || "Message on WhatsApp"}
                </a>
              )}
            </div>
          </div>
        )}

        {/* ================= VIEW: HOME (DEFAULT) ================= */}
        {activePage === "home" && (
          <>
            {/* HERO SECTION */}
            <section className="relative w-full py-7 sm:py-12 md:py-16 px-4 md:px-10 bg-gradient-to-b from-[#f9f4ea] to-[#ece4d9]/50 border-b border-gray-200">
              <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-center">
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl aspect-[16/10] sm:aspect-[4/3] border-2 sm:border-4 border-white">
                  <img
                    src={data.bannerUrl}
                    alt={data.storeName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="bg-white/95 rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-10 shadow-lg border border-gray-100 flex flex-col justify-center space-y-3 sm:space-y-4">
                  <div className="inline-block px-3 py-1 bg-amber-50 text-[#d4a329] text-[10px] font-bold rounded-full uppercase tracking-wider self-start">
                    {data.heroBadge || data.category || "CRAFTED WITH EXCELLENCE"}
                  </div>

                  <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold font-serif text-[#1f284c] leading-tight">
                    {data.heroHeadline || data.storeName}
                  </h1>

                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                    {data.heroSubtitle || data.description}
                  </p>

                  <div className="pt-1 sm:pt-2 flex flex-wrap gap-2.5 sm:gap-4 text-[11px] sm:text-xs text-gray-600 font-medium">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-[#d4a329] shrink-0" />
                      <span>{data.location || data.address}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-[#d4a329] shrink-0" />
                      <span>{data.workingHours}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => navigateTo("products")}
                      className="w-full sm:w-auto text-center bg-[#1f284c] hover:bg-[#2b3765] text-white font-bold text-xs px-6 py-2.5 rounded-full transition-all shadow-sm cursor-pointer"
                    >
                      {data.heroBtnText || "Explore Our Catalogue"}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* FEATURED OFFERINGS */}
            <section className="py-9 sm:py-14 px-4 md:px-10 max-w-[1240px] mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-10 gap-2.5 sm:gap-4">
                <div>
                  <span className="text-[11px] sm:text-xs font-bold text-[#d4a329] uppercase tracking-wider">
                    {data.servicesEyebrow || "FEATURED COLLECTION"}
                  </span>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-[#1f284c] mt-1">
                    {data.servicesSectionTitle || "Signature Offerings"}
                  </h2>
                </div>
                <button
                  onClick={() => navigateTo("products")}
                  className="text-xs font-bold text-[#1f284c] hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
                >
                  {data.featuredCtaText || "View All"} <ArrowRight size={13} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {bakesList.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div className="h-40 sm:h-44 overflow-hidden relative bg-gray-100">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {Array.isArray(item.tags) && item.tags.length > 0 && (
                        <span className="absolute top-2.5 left-2.5 bg-[#1f284c]/85 text-white text-[10px] px-2 py-0.5 rounded-full font-medium">
                          {item.tags[0]}
                        </span>
                      )}
                    </div>
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif font-bold text-sm text-[#1f284c]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                          {item.desc}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-sm font-extrabold text-[#d4a329]">
                          {item.price}
                        </span>
                        <button
                          onClick={() => navigateTo("products")}
                          className="text-xs font-bold text-[#1f284c] group-hover:underline cursor-pointer"
                        >
                          {data.itemCtaText || "Order / Enquire"}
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
      <footer className="bg-[#1f284c] text-white py-8 sm:py-10 px-4 md:px-10 mt-auto">
        <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-serif font-bold text-base text-amber-200">
              {data.storeName}
            </h4>
            <p className="text-xs text-gray-300 mt-1 break-words">
              {data.address || data.location}
            </p>
          </div>

          <div className="text-xs text-gray-300 text-center space-y-1">
            {data.phone && (
              <p>
                <a href={`tel:${data.phone}`} className="hover:text-white transition-colors">
                  Direct: {data.phone}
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
            <p className="text-xs text-gray-400">
              &copy; {new Date().getFullYear()} {data.storeName}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
