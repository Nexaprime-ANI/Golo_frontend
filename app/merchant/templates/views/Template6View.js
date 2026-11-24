"use client";

import React, { useState, useMemo } from "react";
import {
  Coffee,
  Heart,
  ShoppingBag,
  Award,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  MapPin,
  Clock,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  Search,
  ChevronDown,
  Menu as MenuIcon,
  X as CloseIcon,
  HelpCircle,
} from "lucide-react";
import { useTemplateBusinessData } from "../hooks/useTemplateBusinessData";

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
  tagline: "Artisan Bakery & Confectionery",
  description:
    "Handcrafted daily using stone-ground heritage flours and natural sourdough starters. Sand & Saga Bakery brings warmth, nostalgia, and pure craftsmanship to every loaf.",
  location: "45 Bakery Hill, North District",
  address: "45 Bakery Hill, North District",
  phone: "+91 99001 23456",
  whatsappNumber: "+91 99001 23456",
  email: "hello@sandandsagabakery.com",
  workingHours: "Tue - Sun: 7:00 AM - 9:00 PM",
  bannerUrl:
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
  subdomain: "sandandsagabakery",
  social: {
    instagram: "instagram.com/sandandsagabakery",
    facebook: "facebook.com/sandandsagabakery",
  },
  products: DEFAULT_BAKES.slice(0, 3).map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    desc: p.desc,
    img: p.img,
  })),
};

const SORT_OPTIONS = [
  { label: "Price – High to Low", value: "price-desc" },
  { label: "Price – Low to High", value: "price-asc" },
  { label: "Alphabetically", value: "alpha" },
  { label: "Recently Added", value: "recent" },
];

/**
 * Template 6 View: Bakery & Full Website (6 Pages: Home, Bakes, Heritage, Gallery, FAQs, Contact)
 * Reuses the exact original UI, styling, colors, and layout.
 */
export default function Template6View({
  previewMode = "desktop",
  customData = null,
  subPage = "home",
  onNavigate,
}) {
  const data = useTemplateBusinessData("template6", TEMPLATE6_DEFAULTS, customData);
  const isMobile = previewMode === "mobile";
  const [localSubPage, setLocalSubPage] = useState(subPage || "home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Search & Sort states for Bakes catalog
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("price-desc");
  const [isSortOpen, setIsSortOpen] = useState(false);

  // FAQ accordion open index state
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const activePage = subPage || localSubPage;

  const navigateTo = (page) => {
    setLocalSubPage(page);
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(page);
    }
  };

  // Merge form products with bakery catalog
  const bakesList = useMemo(() => {
    if (data.products && data.products.length > 0) {
      return data.products.map((p, idx) => {
        const rawNum =
          typeof p.rawPrice === "number"
            ? p.rawPrice
            : parseFloat(String(p.price || "").replace(/[^0-9.]/g, "")) || (idx + 1) * 160;
        return {
          id: p.id || `bake-${idx}`,
          name: p.name,
          price: p.price,
          numPrice: rawNum,
          desc: p.desc || "Artisanal bakery confection baked fresh with pure butter and stone-ground flour.",
          img: p.img || DEFAULT_BAKES[idx % DEFAULT_BAKES.length].img,
          tags: idx % 2 === 0 ? ["Signature", "Fresh"] : ["Chef's Pick"],
        };
      });
    }
    return DEFAULT_BAKES;
  }, [data.products]);

  // Filter & sort bakes
  const filteredBakes = useMemo(() => {
    let list = bakesList.filter((b) =>
      b.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortBy === "price-desc") {
      list.sort((a, b) => b.numPrice - a.numPrice);
    } else if (sortBy === "price-asc") {
      list.sort((a, b) => a.numPrice - b.numPrice);
    } else if (sortBy === "alpha") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [bakesList, searchTerm, sortBy]);

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.value === sortBy)?.label || "Price – High to Low";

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
              <div className="w-7 h-7 bg-[#d4a329] rounded-lg flex items-center justify-center text-white">
                <Coffee size={15} />
              </div>
            )}
            <span className="font-serif font-bold text-lg text-[#1f284c] tracking-tight ml-1 truncate max-w-[180px]">
              {data.storeName}
            </span>
          </button>

          {!isMobile && (
            <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-gray-500">
              <button
                onClick={() => navigateTo("home")}
                className={`transition-colors cursor-pointer ${
                  activePage === "home" ? "text-[#d4a329] font-bold" : "hover:text-[#d4a329]"
                }`}
              >
                Home
              </button>
              <button
                onClick={() => navigateTo("products")}
                className={`transition-colors cursor-pointer ${
                  activePage === "products" ? "text-[#d4a329] font-bold" : "hover:text-[#d4a329]"
                }`}
              >
                Bakes
              </button>
              <button
                onClick={() => navigateTo("about")}
                className={`transition-colors cursor-pointer ${
                  activePage === "about" ? "text-[#d4a329] font-bold" : "hover:text-[#d4a329]"
                }`}
              >
                Heritage
              </button>
              <button
                onClick={() => navigateTo("gallery")}
                className={`transition-colors cursor-pointer ${
                  activePage === "gallery" ? "text-[#d4a329] font-bold" : "hover:text-[#d4a329]"
                }`}
              >
                Gallery
              </button>
              <button
                onClick={() => navigateTo("faqs")}
                className={`transition-colors cursor-pointer ${
                  activePage === "faqs" ? "text-[#d4a329] font-bold" : "hover:text-[#d4a329]"
                }`}
              >
                FAQs
              </button>
              <button
                onClick={() => navigateTo("contact")}
                className={`transition-colors cursor-pointer ${
                  activePage === "contact" ? "text-[#d4a329] font-bold" : "hover:text-[#d4a329]"
                }`}
              >
                Contact
              </button>
            </nav>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateTo("products")}
              className="text-[11px] font-bold bg-[#1f284c] hover:bg-[#2e3b6d] text-white px-3.5 py-1.5 rounded-full shadow-2xs transition-colors cursor-pointer"
            >
              Order Online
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
              activePage === "home" ? "text-[#d4a329]" : "text-gray-700"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => navigateTo("products")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "products" ? "text-[#d4a329]" : "text-gray-700"
            }`}
          >
            Bakes
          </button>
          <button
            onClick={() => navigateTo("about")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "about" ? "text-[#d4a329]" : "text-gray-700"
            }`}
          >
            Heritage
          </button>
          <button
            onClick={() => navigateTo("gallery")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "gallery" ? "text-[#d4a329]" : "text-gray-700"
            }`}
          >
            Gallery
          </button>
          <button
            onClick={() => navigateTo("faqs")}
            className={`w-full text-left py-2 text-xs font-semibold border-b border-gray-100 ${
              activePage === "faqs" ? "text-[#d4a329]" : "text-gray-700"
            }`}
          >
            FAQs
          </button>
          <button
            onClick={() => navigateTo("contact")}
            className={`w-full text-left py-2 text-xs font-semibold ${
              activePage === "contact" ? "text-[#d4a329]" : "text-gray-700"
            }`}
          >
            Contact
          </button>
        </div>
      )}

      {/* PAGE SWITCHER */}
      <main className="flex-1">
        {/* ================= VIEW: BAKES / PRODUCTS SUBPAGE ================= */}
        {activePage === "products" && (
          <div className="w-full min-h-screen px-4 md:px-12 py-10 max-w-[1280px] mx-auto animate-fadeIn">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#d4a329] uppercase">
                  OVEN-FRESH DELIGHTS
                </span>
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#1f284c] mt-1">
                  Artisanal Bakes & Loaves
                </h1>
              </div>
              <button
                onClick={() => navigateTo("home")}
                className="text-xs font-bold text-[#d4a329] hover:underline hidden sm:inline"
              >
                ← Back to Home
              </button>
            </div>

            {/* SEARCH AND SORT BAR */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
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

              <div className="relative flex items-center gap-2 self-end sm:self-auto">
                <span className="text-[11px] font-bold tracking-wider text-gray-500 uppercase">
                  SORT BY:
                </span>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsSortOpen(!isSortOpen)}
                    className="bg-white border border-[#d8cdbf] rounded-[8px] px-3.5 py-1.5 text-xs font-medium text-gray-800 flex items-center gap-2 hover:border-[#d4a329] transition-colors shadow-sm"
                  >
                    <span>{currentSortLabel}</span>
                    <ChevronDown size={14} className="text-gray-500" />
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
                          className={`w-full text-left px-3.5 py-2 text-xs transition-colors flex items-center justify-between ${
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

            {/* BAKES GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBakes.map((item) => (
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
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-[#d4a329]">
                        {item.price}
                      </span>
                      <button
                        onClick={() => navigateTo("contact")}
                        className="text-xs font-bold text-[#1f284c] group-hover:underline cursor-pointer"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= VIEW: HERITAGE / ABOUT SUBPAGE ================= */}
        {activePage === "about" && (
          <div className="w-full pb-16 animate-fadeIn">
            {/* 1. TOP GALLERY STRIP */}
            <section className="w-full grid grid-cols-2 md:grid-cols-4 gap-0 border-b border-gray-200">
              {GALLERY_IMAGES.slice(0, 4).map((img, idx) => (
                <div key={idx} className="relative aspect-[3/4] overflow-hidden group">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </section>

            {/* 2. WELCOME BANNER (SLATE BLUE) */}
            <section className="w-full bg-[#6c7f9f] text-white py-14 px-6 md:px-14 text-center">
              <div className="max-w-[860px] mx-auto space-y-4">
                <h1 className="text-3xl md:text-5xl font-bold font-serif italic text-[#1f284c] tracking-tight leading-tight">
                  Welcome to {data.storeName}
                </h1>
                <p className="text-xs md:text-sm text-white/95 leading-relaxed font-light">
                  {data.description}
                </p>
              </div>
            </section>

            {/* 3. OUR STORY SECTION */}
            <section className="w-full bg-white py-14 px-6 md:px-14 border-b border-[#e2d8ca]">
              <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <h2 className="text-3xl md:text-4xl font-bold font-serif italic text-[#1f284c] tracking-tight">
                    Where Tradition Meets Modern Bakery
                  </h2>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                    Every loaf of bread and delicate pastry that leaves our ovens represents an unwavering commitment to pure ingredients, gentle sourdough leavening, and hours of artisanal care.
                  </p>
                  <div>
                    <button
                      onClick={() => navigateTo("products")}
                      className="bg-[#d4a329] hover:bg-[#b88c1f] text-white font-bold text-xs px-6 py-2.5 rounded-full transition-colors"
                    >
                      Browse Bakery Catalog
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                  <img
                    src={data.bannerUrl}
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
          <div className="max-w-[1240px] mx-auto px-4 md:px-10 py-10 animate-fadeIn space-y-12">
            <div>
              <span className="text-[10px] font-bold text-[#d4a329] uppercase tracking-wider">
                VISUAL SHOWCASE
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#1f284c] mt-1">
                Our Artisanal Gallery
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY_IMAGES.map((img, idx) => (
                <div
                  key={idx}
                  className="aspect-[4/3] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= VIEW: FAQS SUBPAGE ================= */}
        {activePage === "faqs" && (
          <div className="max-w-[900px] mx-auto px-4 md:px-10 py-12 animate-fadeIn space-y-8">
            <div className="text-center">
              <span className="text-[10px] font-bold text-[#d4a329] uppercase tracking-wider">
                COMMON QUESTIONS
              </span>
              <h1 className="text-3xl font-serif font-bold text-[#1f284c] mt-1">
                Frequently Asked Questions
              </h1>
              <p className="text-xs text-gray-500 mt-2">
                Everything you need to know about our ingredients, ordering, and delivery.
              </p>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs"
                >
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between text-xs font-bold text-[#1f284c] hover:bg-gray-50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={16}
                      className={`text-gray-400 transition-transform ${
                        openFaqIndex === idx ? "rotate-180 text-[#d4a329]" : ""
                      }`}
                    />
                  </button>
                  {openFaqIndex === idx && (
                    <div className="px-5 pb-4 text-xs text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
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
          <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-12 animate-fadeIn space-y-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-[10px] font-bold text-[#d4a329] uppercase tracking-wider">
                CONNECT WITH US
              </span>
              <h1 className="text-3xl font-serif font-bold text-[#1f284c] mt-1">
                Bakery Location & Pre-Orders
              </h1>
              <p className="text-xs text-gray-500 mt-2">
                Fresh loaves are ready for pickup every morning at 7:00 AM.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#faf6ed] p-6 rounded-2xl border border-[#ebdcc4] text-center">
                <MapPin size={24} className="text-[#d4a329] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#1f284c]">Bakery Address</h3>
                <p className="text-xs text-gray-600 mt-1">{data.address || data.location}</p>
              </div>

              <div className="bg-[#faf6ed] p-6 rounded-2xl border border-[#ebdcc4] text-center">
                <Phone size={24} className="text-[#d4a329] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#1f284c]">Pre-Order Helpline</h3>
                <p className="text-xs text-gray-600 mt-1">{data.phone || data.whatsappNumber}</p>
              </div>

              <div className="bg-[#faf6ed] p-6 rounded-2xl border border-[#ebdcc4] text-center">
                <Clock size={24} className="text-[#d4a329] mx-auto mb-2" />
                <h3 className="font-bold text-sm text-[#1f284c]">Baking Schedule</h3>
                <p className="text-xs text-gray-600 mt-1">{data.workingHours}</p>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW: HOME (DEFAULT) ================= */}
        {activePage === "home" && (
          <>
            {/* HERO SECTION */}
            <section className="relative w-full py-12 md:py-16 px-4 md:px-10 bg-gradient-to-b from-[#f9f4ea] to-[#ece4d9]/50 border-b border-gray-200">
              <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3] border-4 border-white">
                  <img
                    src={data.bannerUrl}
                    alt={data.storeName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="bg-white/95 rounded-3xl p-6 md:p-10 shadow-lg border border-gray-100 flex flex-col justify-center space-y-4">
                  <div className="inline-block px-3 py-1 bg-amber-50 text-[#d4a329] text-[10px] font-bold rounded-full uppercase tracking-wider self-start">
                    {data.category || "ARTISAN BAKERY & CONFECTIONERY"}
                  </div>

                  <h1 className="text-3xl md:text-5xl font-bold font-serif text-[#1f284c] leading-tight">
                    {data.storeName}
                  </h1>

                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                    {data.description}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-4 text-xs text-gray-600 font-medium">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-[#d4a329]" />
                      <span>{data.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-[#d4a329]" />
                      <span>{data.workingHours}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => navigateTo("products")}
                      className="bg-[#1f284c] hover:bg-[#2b3765] text-white font-bold text-xs px-6 py-2.5 rounded-full transition-all shadow-sm cursor-pointer"
                    >
                      Explore All Bakes
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* CITRUS SWEETS / SIGNATURE BAKES */}
            <section className="py-14 px-4 md:px-10 max-w-[1240px] mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                <div>
                  <span className="text-xs font-bold text-[#d4a329] uppercase tracking-wider">
                    FRESH FROM THE OVEN
                  </span>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1f284c] mt-1">
                    Signature Bakes & Pastries
                  </h2>
                </div>
                <button
                  onClick={() => navigateTo("products")}
                  className="text-xs font-bold text-[#1f284c] hover:underline flex items-center gap-1"
                >
                  View All Bakes <ArrowRight size={13} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {bakesList.slice(0, 3).map((item) => (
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
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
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
                          Add to Bag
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
      <footer className="bg-[#1f284c] text-white py-10 px-4 md:px-10 mt-auto">
        <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-serif font-bold text-base text-amber-200">
              {data.storeName}
            </h4>
            <p className="text-xs text-gray-300 mt-1">
              {data.address || data.location}
            </p>
          </div>

          <div className="text-xs text-gray-300 text-center">
            {data.phone && <p>Direct: {data.phone}</p>}
            {data.email && <p className="mt-0.5">{data.email}</p>}
          </div>

          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} {data.storeName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
