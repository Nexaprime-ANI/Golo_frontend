"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Images,
  BookOpen,
  HelpCircle,
  Phone,
  Plus,
  Pencil,
  Trash2,
  UploadCloud,
  Check,
  ExternalLink,
  Search,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  Globe,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import {
  getTemplateBrandingDefaults,
  getTemplateFormDefaults,
  loadTemplateDraft,
  saveTemplateDraft,
} from "../utils/templateBrandingDefaults";

const ADMIN_MODULES = [
  { id: "overview", label: "Overview & Hero", icon: LayoutDashboard },
  { id: "navigation", label: "Navbar & Labels", icon: SlidersHorizontal },
  { id: "products", label: "Products / Catalog", icon: ShoppingBag },
  { id: "gallery", label: "Gallery Images", icon: Images },
  { id: "heritage", label: "Story & About", icon: BookOpen },
  { id: "faqs", label: "FAQ Manager", icon: HelpCircle },
  { id: "contact", label: "Contact & Social", icon: Phone },
];

const BUSINESS_NAV_PRESETS = [
  {
    name: "Retail / Boutique",
    values: {
      navHomeLabel: "Home",
      navProductsLabel: "Shop",
      navAboutLabel: "Our Brand",
      navGalleryLabel: "Lookbook",
      navFaqsLabel: "FAQs",
      navContactLabel: "Visit Us",
      statusBadge: "Shop Now",
      featuredCtaText: "View All Products",
      itemCtaText: "Order / Enquire",
      servicesSectionTitle: "Featured Collection",
      portfolioTitle: "All Products",
    },
  },
  {
    name: "Salon & Clinic",
    values: {
      navHomeLabel: "Home",
      navProductsLabel: "Treatments",
      navAboutLabel: "About Us",
      navGalleryLabel: "Results",
      navFaqsLabel: "FAQs",
      navContactLabel: "Book Visit",
      statusBadge: "Book Appointment",
      featuredCtaText: "All Treatments",
      itemCtaText: "Book Slot",
      servicesSectionTitle: "Signature Services",
      portfolioTitle: "Services & Packages",
    },
  },
  {
    name: "Cafe / Bakery",
    values: {
      navHomeLabel: "Home",
      navProductsLabel: "Menu",
      navAboutLabel: "Our Story",
      navGalleryLabel: "Gallery",
      navFaqsLabel: "FAQs",
      navContactLabel: "Order",
      statusBadge: "Order Online",
      featuredCtaText: "View Full Menu",
      itemCtaText: "Order Now",
      servicesSectionTitle: "Chef's Specials",
      portfolioTitle: "Full Menu",
    },
  },
  {
    name: "Agency / Services",
    values: {
      navHomeLabel: "Home",
      navProductsLabel: "Services",
      navAboutLabel: "Company",
      navGalleryLabel: "Portfolio",
      navFaqsLabel: "FAQs",
      navContactLabel: "Contact",
      statusBadge: "Get Quote",
      featuredCtaText: "View All Services",
      itemCtaText: "Request Quote",
      servicesSectionTitle: "Core Solutions",
      portfolioTitle: "Service Catalogue",
    },
  },
];

function readImageAsPreview(file, callback) {
  if (!file) return;
  const objectUrl = URL.createObjectURL(file);
  callback(objectUrl);

  if (file.size <= 1.5 * 1024 * 1024 && typeof FileReader !== "undefined") {
    const reader = new FileReader();
    reader.onload = (evt) => {
      const dataUrl = evt.target?.result;
      if (dataUrl && typeof dataUrl === "string") {
        callback(dataUrl);
      }
    };
    reader.readAsDataURL(file);
  }
}

/**
 * Template 6 Store Admin Panel
 * Dedicated interactive CMS/Admin Dashboard included exclusively with Template 6.
 * Lets merchants modify Products, Gallery Images, FAQs, Heritage Content, and Contact Info,
 * syncing immediately with the Template 6 Website Preview.
 */
export default function Template6AdminPanel({
  previewMode = "desktop",
  draftData = null,
  onUpdateDraft = null,
  onSwitchToWebsite = null,
}) {
  const isMobile = previewMode === "mobile";
  const t6Defaults = getTemplateBrandingDefaults("template6");

  const buildNormalizedDraft = (incoming) => {
    const base = getTemplateFormDefaults("template6");
    if (!incoming || (incoming._templateId && incoming._templateId !== "template6")) {
      return base;
    }
    return {
      ...base,
      ...incoming,
      _templateId: "template6",
      products:
        Array.isArray(incoming.products) && incoming.products.length > 0
          ? incoming.products
          : base.products,
      galleryImages:
        Array.isArray(incoming.galleryImages) && incoming.galleryImages.length > 0
          ? incoming.galleryImages
          : base.galleryImages,
      faqs:
        Array.isArray(incoming.faqs) && incoming.faqs.length > 0
          ? incoming.faqs
          : base.faqs,
      socialMedia: {
        ...base.socialMedia,
        ...(incoming.socialMedia || {}),
      },
      templateCustomization: {
        ...base.templateCustomization,
        ...(incoming.templateCustomization || {}),
      },
    };
  };

  const [draft, setDraft] = useState(() =>
    buildNormalizedDraft(draftData || loadTemplateDraft("template6"))
  );
  const [activeModule, setActiveModule] = useState("overview");
  const [savedNotice, setSavedNotice] = useState(false);

  // Sync external updates from EditDetailsDrawer or draft changes
  useEffect(() => {
    if (draftData) {
      setDraft(buildNormalizedDraft(draftData));
    }
  }, [draftData]);

  const commitDraft = (updater) => {
    setDraft((prev) => {
      const next =
        typeof updater === "function"
          ? updater(prev)
          : { ...prev, ...updater, _templateId: "template6" };
      const normalized = { ...next, _templateId: "template6" };
      saveTemplateDraft("template6", normalized);
      if (onUpdateDraft) {
        onUpdateDraft(normalized);
      }
      setSavedNotice(true);
      return normalized;
    });
  };

  useEffect(() => {
    if (!savedNotice) return;
    const t = setTimeout(() => setSavedNotice(false), 1800);
    return () => clearTimeout(t);
  }, [savedNotice]);

  const custom = draft.templateCustomization || {};
  const updateCustom = (field, value) => {
    commitDraft((prev) => ({
      ...prev,
      templateCustomization: {
        ...(prev.templateCustomization || {}),
        [field]: value,
      },
    }));
  };

  // --- PRODUCTS CRUD STATE ---
  const [prodSearch, setProdSearch] = useState("");
  const [editingProdId, setEditingProdId] = useState(null);
  const [prodName, setProdName] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [prodTags, setProdTags] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodNote, setProdNote] = useState("");
  const [prodImage, setProdImage] = useState("");
  const prodFileRef = useRef(null);

  const resetProdForm = () => {
    setEditingProdId(null);
    setProdName("");
    setProdPrice("");
    setProdTags("");
    setProdDesc("");
    setProdNote("");
    setProdImage("");
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!prodName.trim()) return;
    const parsedTags = prodTags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const list = draft.products || [];
    if (editingProdId) {
      const updated = list.map((p) =>
        p.id === editingProdId
          ? {
              ...p,
              name: prodName.trim(),
              price: prodPrice.trim() || "0",
              tags: parsedTags.length ? parsedTags : undefined,
              description: prodDesc.trim() || "Quality offering crafted and curated for customers.",
              desc2: prodNote.trim(),
              imageUrl: prodImage.trim() || p.imageUrl,
              isDefault: false,
              isCustom: Boolean(prodImage.trim()),
            }
          : p
      );
      commitDraft((prev) => ({ ...prev, products: updated }));
    } else {
      const fallbackImg =
        t6Defaults.products[list.length % t6Defaults.products.length]?.imageUrl;
      const newItem = {
        id: `prod-${Date.now()}`,
        name: prodName.trim(),
        price: prodPrice.trim() || "180",
        tags: parsedTags.length ? parsedTags : ["Featured"],
        description: prodDesc.trim() || "Quality offering crafted and curated for customers.",
        desc2: prodNote.trim(),
        imageUrl: prodImage.trim() || fallbackImg,
        isDefault: !prodImage.trim(),
        isCustom: Boolean(prodImage.trim()),
      };
      commitDraft((prev) => ({ ...prev, products: [...list, newItem] }));
    }
    resetProdForm();
  };

  const handleEditProduct = (item) => {
    setEditingProdId(item.id);
    setProdName(item.name || "");
    setProdPrice(String(item.price || "").replace(/^₹/, ""));
    setProdTags(
      Array.isArray(item.tags) ? item.tags.join(", ") : String(item.tags || "")
    );
    setProdDesc(item.description || item.desc || "");
    setProdNote(item.desc2 || "");
    setProdImage(item.imageUrl || item.img || "");
  };

  const handleDeleteProduct = (id) => {
    commitDraft((prev) => ({
      ...prev,
      products: (prev.products || []).filter((p) => p.id !== id),
    }));
    if (editingProdId === id) resetProdForm();
  };

  // --- GALLERY CRUD STATE ---
  const [newGalleryLabel, setNewGalleryLabel] = useState("");
  const [newGalleryUrl, setNewGalleryUrl] = useState("");
  const galleryFileRef = useRef(null);
  const galleryReplaceInputRef = useRef(null);
  const [replacingGalleryId, setReplacingGalleryId] = useState(null);

  // --- STORY TOP STRIP CRUD STATE ---
  const storyStripAddRef = useRef(null);
  const storyStripReplaceRef = useRef(null);
  const [replacingStoryStripId, setReplacingStoryStripId] = useState(null);

  const handleAddGalleryItem = (e) => {
    e.preventDefault();
    if (!newGalleryUrl.trim()) return;
    const item = {
      id: `gal-${Date.now()}`,
      url: newGalleryUrl.trim(),
      label: newGalleryLabel.trim() || "Showcase Photo",
      isDefault: false,
      isCustom: true,
    };
    commitDraft((prev) => ({
      ...prev,
      galleryImages: [...(prev.galleryImages || []), item],
      galleryImagesCustomized: true,
    }));
    setNewGalleryLabel("");
    setNewGalleryUrl("");
  };

  const handleReplaceGalleryPhoto = (e) => {
    const file = e.target.files?.[0];
    const targetId = replacingGalleryId;
    setReplacingGalleryId(null);
    if (!file || !targetId) return;
    readImageAsPreview(file, (url) => {
      commitDraft((prev) => ({
        ...prev,
        galleryImages: (prev.galleryImages || []).map((g) =>
          g.id === targetId ? { ...g, url, isDefault: false, isCustom: true } : g
        ),
        galleryImagesCustomized: true,
      }));
    });
    e.target.value = "";
  };

  const handleUpdateGalleryLabel = (id, label) => {
    commitDraft((prev) => ({
      ...prev,
      galleryImages: (prev.galleryImages || []).map((g) =>
        g.id === id ? { ...g, label } : g
      ),
      galleryImagesCustomized: true,
    }));
  };

  const handleDeleteGalleryItem = (id) => {
    commitDraft((prev) => ({
      ...prev,
      galleryImages: (prev.galleryImages || []).filter((g) => g.id !== id),
      galleryImagesCustomized: true,
    }));
  };

  const handleResetGallery = () => {
    commitDraft((prev) => ({
      ...prev,
      galleryImages: (t6Defaults.galleryImages || []).map((img) => ({ ...img })),
      galleryImagesCustomized: false,
    }));
  };

  const handleAddStoryStripPhotos = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const existing = draft.storyImages || t6Defaults.storyImages || [];
    const chosen = files.slice(0, Math.max(0, 4 - existing.length));
    chosen.forEach((f, idx) => {
      const nid = `story-${Date.now()}-${idx}`;
      readImageAsPreview(f, (url) => {
        commitDraft((prev) => {
          const cur = prev.storyImages || t6Defaults.storyImages || [];
          const has = cur.some((s) => s.id === nid);
          return {
            ...prev,
            storyImages: has
              ? cur.map((s) => (s.id === nid ? { ...s, url } : s))
              : [...cur, { id: nid, url, label: `Story ${cur.length + 1}`, isCustom: true }],
            storyImagesCustomized: true,
          };
        });
      });
    });
    e.target.value = "";
  };

  const handleReplaceStoryStripPhoto = (e) => {
    const file = e.target.files?.[0];
    const targetId = replacingStoryStripId;
    setReplacingStoryStripId(null);
    if (!file || !targetId) return;
    readImageAsPreview(file, (url) => {
      commitDraft((prev) => ({
        ...prev,
        storyImages: (prev.storyImages || t6Defaults.storyImages || []).map((s) =>
          s.id === targetId ? { ...s, url, isDefault: false, isCustom: true } : s
        ),
        storyImagesCustomized: true,
      }));
    });
    e.target.value = "";
  };

  const handleDeleteStoryStripPhoto = (id) => {
    commitDraft((prev) => ({
      ...prev,
      storyImages: (prev.storyImages || t6Defaults.storyImages || []).filter((s) => s.id !== id),
      storyImagesCustomized: true,
    }));
  };

  const handleResetStoryStrip = () => {
    commitDraft((prev) => ({
      ...prev,
      storyImages: (t6Defaults.storyImages || []).map((img) => ({ ...img })),
      storyImagesCustomized: false,
    }));
  };

  // --- FAQ CRUD STATE ---
  const [newFaqQuestion, setNewFaqQuestion] = useState("");
  const [newFaqAnswer, setNewFaqAnswer] = useState("");

  const handleAddFaq = (e) => {
    e.preventDefault();
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;
    const item = {
      id: `faq-${Date.now()}`,
      question: newFaqQuestion.trim(),
      answer: newFaqAnswer.trim(),
    };
    commitDraft((prev) => ({
      ...prev,
      faqs: [...(prev.faqs || []), item],
    }));
    setNewFaqQuestion("");
    setNewFaqAnswer("");
  };

  const handleUpdateFaq = (id, field, value) => {
    commitDraft((prev) => ({
      ...prev,
      faqs: (prev.faqs || []).map((f) =>
        f.id === id ? { ...f, [field]: value } : f
      ),
    }));
  };

  const handleDeleteFaq = (id) => {
    commitDraft((prev) => ({
      ...prev,
      faqs: (prev.faqs || []).filter((f) => f.id !== id),
    }));
  };

  const handleMoveFaq = (idx, dir) => {
    const list = [...(draft.faqs || [])];
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    const [moved] = list.splice(idx, 1);
    list.splice(target, 0, moved);
    commitDraft((prev) => ({ ...prev, faqs: list }));
  };

  // Media refs for Overview & Heritage
  const logoInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const storyImgInputRef = useRef(null);

  const filteredProducts = (draft.products || []).filter((p) => {
    const q = prodSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      String(p.name || "").toLowerCase().includes(q) ||
      String(p.description || "").toLowerCase().includes(q)
    );
  });

  const storeSlug = (draft.subdomain || "sandandsagabakery").toLowerCase();
  const liveDomain =
    draft.domainType === "custom" && draft.customDomain
      ? draft.customDomain
      : `ajubaju.co.in/${storeSlug}`;

  return (
    <div className="w-full min-h-[640px] bg-[#f4f6fa] text-gray-800 font-sans flex flex-col overflow-x-hidden">
      {/* ADMIN TOP BAR */}
      <header className="bg-[#1f284c] text-white px-3 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-3 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
          <div className="w-8 h-8 rounded-lg bg-[#d4a329] text-[#1f284c] flex items-center justify-center font-extrabold text-xs shrink-0">
            {draft.logoUrl ? (
              <img
                src={draft.logoUrl}
                alt={draft.storeName}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              draft.logoInitials || "SB"
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-bold text-xs sm:text-sm truncate">
                {draft.businessName || "Sand & Saga Bakery"}
              </span>
              <span className="hidden sm:inline-flex bg-[#d4a329]/20 text-[#f7d77d] border border-[#d4a329]/40 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0">
                Store Admin
              </span>
            </div>
            <p className="text-[10px] text-slate-300 truncate">{liveDomain}/admin</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {savedNotice && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 px-2.5 py-1 rounded-full">
              <Check size={12} /> Synced to Website
            </span>
          )}
          {onSwitchToWebsite && (
            <button
              type="button"
              onClick={onSwitchToWebsite}
              className="inline-flex items-center gap-1 sm:gap-1.5 bg-[#d4a329] hover:bg-[#c09120] text-[#1f284c] font-bold text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>View Site</span>
              <ExternalLink size={12} />
            </button>
          )}
        </div>
      </header>

      <div className={`flex-1 flex min-w-0 ${isMobile ? "flex-col" : "flex-col md:flex-row"}`}>
        {/* SIDEBAR / MODULE TABS */}
        <aside
          className={`${
            isMobile
              ? "bg-white border-b border-gray-200 px-3 py-2 flex items-center gap-1.5 overflow-x-auto"
              : "w-full md:w-60 bg-white border-b md:border-b-0 md:border-r border-gray-200 p-2.5 sm:p-3 flex md:flex-col gap-1.5 overflow-x-auto shrink-0"
          }`}
        >
          {ADMIN_MODULES.map((mod) => {
            const Icon = mod.icon;
            const isActive = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveModule(mod.id)}
                className={`shrink-0 flex items-center gap-2 px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#1f284c] text-white shadow-xs"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Icon
                  size={14}
                  className={isActive ? "text-[#d4a329]" : "text-gray-400"}
                />
                <span>{mod.label}</span>
              </button>
            );
          })}
        </aside>

        {/* MAIN ADMIN WORKSPACE */}
        <main className="flex-1 min-w-0 p-3 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto overflow-x-hidden">
          {/* ================= MODULE 1: OVERVIEW & HERO ================= */}
          {activeModule === "overview" && (
            <div className="space-y-5">
              {/* KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModule("products")}
                  className="bg-white p-4 rounded-2xl border border-gray-200/80 text-left hover:border-[#d4a329] transition-colors cursor-pointer"
                >
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Catalog Items
                  </span>
                  <p className="text-2xl font-extrabold text-[#1f284c] mt-1">
                    {(draft.products || []).length}
                  </p>
                  <span className="text-[11px] text-[#d4a329] font-semibold">
                    Manage products →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveModule("gallery")}
                  className="bg-white p-4 rounded-2xl border border-gray-200/80 text-left hover:border-[#d4a329] transition-colors cursor-pointer"
                >
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Gallery Photos
                  </span>
                  <p className="text-2xl font-extrabold text-[#1f284c] mt-1">
                    {(draft.galleryImages || []).length}
                  </p>
                  <span className="text-[11px] text-[#d4a329] font-semibold">
                    Edit showcase →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveModule("faqs")}
                  className="bg-white p-4 rounded-2xl border border-gray-200/80 text-left hover:border-[#d4a329] transition-colors cursor-pointer"
                >
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Active FAQs
                  </span>
                  <p className="text-2xl font-extrabold text-[#1f284c] mt-1">
                    {(draft.faqs || []).length}
                  </p>
                  <span className="text-[11px] text-[#d4a329] font-semibold">
                    Manage Q&amp;As →
                  </span>
                </button>

                <div className="bg-white p-4 rounded-2xl border border-gray-200/80">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Store Status
                  </span>
                  <p className="text-sm font-bold text-emerald-700 mt-1.5 flex items-center gap-1.5">
                    <ShieldCheck size={15} /> Admin Connected
                  </p>
                  <span className="text-[11px] text-gray-500 block mt-0.5 truncate">
                    {liveDomain}
                  </span>
                </div>
              </div>

              {/* Hero & Identity Form */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-5 space-y-4">
                <div className="border-b border-gray-100 pb-3">
                  <h2 className="text-sm font-bold text-[#1f284c]">
                    Store Identity &amp; Hero Settings
                  </h2>
                  <p className="text-xs text-gray-500">
                    Changes made here immediately update your live storefront Hero &amp; Navigation bar.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Store / Business Name
                    </label>
                    <input
                      type="text"
                      value={draft.businessName || ""}
                      onChange={(e) => commitDraft({ businessName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Business Category / Subtitle
                    </label>
                    <input
                      type="text"
                      value={draft.category || ""}
                      onChange={(e) => commitDraft({ category: e.target.value })}
                      placeholder="e.g. Boutique, Salon, Electronics, Bakery..."
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Hero Headline
                    </label>
                    <input
                      type="text"
                      value={custom.heroHeadline ?? draft.businessName ?? ""}
                      onChange={(e) => updateCustom("heroHeadline", e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Hero Eyebrow Pill
                    </label>
                    <input
                      type="text"
                      value={custom.heroBadge || ""}
                      onChange={(e) => updateCustom("heroBadge", e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Hero CTA Text
                      </label>
                      <input
                        type="text"
                        value={custom.heroBtnText || ""}
                        onChange={(e) => updateCustom("heroBtnText", e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Header CTA Pill
                      </label>
                      <input
                        type="text"
                        value={custom.statusBadge || ""}
                        onChange={(e) => updateCustom("statusBadge", e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Storefront Tagline / Description
                  </label>
                  <textarea
                    rows={2}
                    value={draft.businessDescription || ""}
                    onChange={(e) =>
                      commitDraft({ businessDescription: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>

                {/* Branding Images (Logo & Hero Banner) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center gap-3">
                    <img
                      src={draft.logoUrl || t6Defaults.bannerUrl}
                      alt="Logo"
                      className="w-12 h-12 rounded-xl object-cover border border-gray-200 bg-white shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-gray-800">Store Logo</p>
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          type="button"
                          onClick={() => logoInputRef.current?.click()}
                          className="text-[11px] font-bold text-[#1f284c] hover:underline cursor-pointer"
                        >
                          Upload Logo
                        </button>
                        {draft.logoUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              commitDraft({ logoUrl: null, logoCleared: false })
                            }
                            className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                      <input
                        ref={logoInputRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            readImageAsPreview(f, (url) =>
                              commitDraft({ logoUrl: url, logoCleared: false })
                            );
                          }
                        }}
                        className="hidden"
                      />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center gap-3">
                    <img
                      src={draft.bannerUrl || t6Defaults.bannerUrl}
                      alt="Banner"
                      className="w-16 h-12 rounded-xl object-cover border border-gray-200 bg-white shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-gray-800">Hero Banner</p>
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          type="button"
                          onClick={() => bannerInputRef.current?.click()}
                          className="text-[11px] font-bold text-[#1f284c] hover:underline cursor-pointer"
                        >
                          Replace Banner
                        </button>
                        {draft.bannerUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              commitDraft({ bannerUrl: null, bannerCleared: false })
                            }
                            className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                      <input
                        ref={bannerInputRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            readImageAsPreview(f, (url) =>
                              commitDraft({ bannerUrl: url, bannerCleared: false })
                            );
                          }
                        }}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= MODULE 1B: NAVBAR & STOREFRONT LABELS ================= */}
          {activeModule === "navigation" && (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-gray-200/80 p-4 sm:p-5 space-y-4">
                <div className="border-b border-gray-100 pb-3">
                  <h2 className="text-sm font-bold text-[#1f284c]">
                    Customize Header Navbar Menu Names
                  </h2>
                  <p className="text-xs text-gray-500">
                    Rename every navbar link and CTA button to match your business type (Boutique, Salon, Cafe, Electronics, Agency, etc.).
                  </p>
                </div>

                {/* Live Navbar Preview */}
                <div className="rounded-xl border border-gray-200 bg-[#fafbfc] p-3 overflow-x-auto">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Live Header Navbar Preview
                  </div>
                  <div className="flex items-center justify-between gap-4 bg-white border border-gray-100 rounded-lg px-3.5 py-2.5 min-w-[480px]">
                    <span className="font-serif font-bold text-xs text-[#1f284c] truncate max-w-[140px]">
                      {draft.businessName || "Your Store"}
                    </span>
                    <div className="flex items-center gap-4 text-[11px] font-semibold text-gray-600">
                      <span className="text-[#d4a329] font-bold">{custom.navHomeLabel || "Home"}</span>
                      <span>{custom.navProductsLabel || "Catalogue"}</span>
                      <span>{custom.navAboutLabel || "Our Story"}</span>
                      <span>{custom.navGalleryLabel || "Gallery"}</span>
                      <span>{custom.navFaqsLabel || "FAQs"}</span>
                      <span>{custom.navContactLabel || "Contact"}</span>
                    </div>
                    <span className="text-[10px] font-bold bg-[#1f284c] text-white px-2.5 py-1 rounded-full shrink-0">
                      {custom.statusBadge || "Enquire Now"}
                    </span>
                  </div>
                </div>

                {/* Quick Industry Presets */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                    Quick 1-Click Industry Presets
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BUSINESS_NAV_PRESETS.map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() =>
                          commitDraft((prev) => ({
                            ...prev,
                            templateCustomization: {
                              ...(prev.templateCustomization || {}),
                              ...preset.values,
                            },
                          }))
                        }
                        className="px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-[#1f284c] hover:text-white hover:border-[#1f284c] text-xs font-semibold text-gray-700 transition-colors cursor-pointer"
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 6 Editable Navbar Links */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">
                      Nav Tab 1 (Home)
                    </label>
                    <input
                      type="text"
                      value={custom.navHomeLabel ?? "Home"}
                      onChange={(e) => updateCustom("navHomeLabel", e.target.value)}
                      placeholder="Home"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">
                      Nav Tab 2 (Catalog Page)
                    </label>
                    <input
                      type="text"
                      value={custom.navProductsLabel ?? "Catalogue"}
                      onChange={(e) => updateCustom("navProductsLabel", e.target.value)}
                      placeholder="e.g. Shop, Menu, Services"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">
                      Nav Tab 3 (About Page)
                    </label>
                    <input
                      type="text"
                      value={custom.navAboutLabel ?? "Our Story"}
                      onChange={(e) => updateCustom("navAboutLabel", e.target.value)}
                      placeholder="e.g. About Us, Our Craft"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">
                      Nav Tab 4 (Gallery Page)
                    </label>
                    <input
                      type="text"
                      value={custom.navGalleryLabel ?? "Gallery"}
                      onChange={(e) => updateCustom("navGalleryLabel", e.target.value)}
                      placeholder="e.g. Gallery, Lookbook"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">
                      Nav Tab 5 (FAQs Page)
                    </label>
                    <input
                      type="text"
                      value={custom.navFaqsLabel ?? "FAQs"}
                      onChange={(e) => updateCustom("navFaqsLabel", e.target.value)}
                      placeholder="e.g. FAQs, Help"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">
                      Nav Tab 6 (Contact Page)
                    </label>
                    <input
                      type="text"
                      value={custom.navContactLabel ?? "Contact"}
                      onChange={(e) => updateCustom("navContactLabel", e.target.value)}
                      placeholder="e.g. Contact, Visit Us"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                </div>
              </div>

              {/* Section Titles & Button Labels */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-4 sm:p-5 space-y-4">
                <div className="border-b border-gray-100 pb-3">
                  <h2 className="text-sm font-bold text-[#1f284c]">
                    Storefront Buttons &amp; Catalog Headings
                  </h2>
                  <p className="text-xs text-gray-500">
                    Customize card button labels and featured section headings shown across Home and Catalog pages.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Featured Section Eyebrow
                    </label>
                    <input
                      type="text"
                      value={custom.servicesEyebrow || ""}
                      onChange={(e) => updateCustom("servicesEyebrow", e.target.value)}
                      placeholder="e.g. FEATURED COLLECTION"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Featured Section Heading
                    </label>
                    <input
                      type="text"
                      value={custom.servicesSectionTitle || ""}
                      onChange={(e) => updateCustom("servicesSectionTitle", e.target.value)}
                      placeholder="e.g. Signature Offerings"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Featured View-All Link Text
                    </label>
                    <input
                      type="text"
                      value={custom.featuredCtaText ?? "View All"}
                      onChange={(e) => updateCustom("featuredCtaText", e.target.value)}
                      placeholder="e.g. View All Products"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Product Card Button Label
                    </label>
                    <input
                      type="text"
                      value={custom.itemCtaText ?? "Order / Enquire"}
                      onChange={(e) => updateCustom("itemCtaText", e.target.value)}
                      placeholder="e.g. Book Now, Add to Bag, Enquire"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Catalog Page Eyebrow
                    </label>
                    <input
                      type="text"
                      value={custom.portfolioBadge || ""}
                      onChange={(e) => updateCustom("portfolioBadge", e.target.value)}
                      placeholder="e.g. OUR CATALOGUE"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Catalog Page Heading
                    </label>
                    <input
                      type="text"
                      value={custom.portfolioTitle || ""}
                      onChange={(e) => updateCustom("portfolioTitle", e.target.value)}
                      placeholder="e.g. Products & Offerings"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Catalog Page Subtitle
                    </label>
                    <input
                      type="text"
                      value={custom.portfolioSubtitle || ""}
                      onChange={(e) => updateCustom("portfolioSubtitle", e.target.value)}
                      placeholder="Short subtitle displayed under your Catalog page heading"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= MODULE 2: PRODUCTS / CATALOG ================= */}
          {activeModule === "products" && (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-gray-200/80 p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
                  <div>
                    <h2 className="text-sm font-bold text-[#1f284c]">
                      Catalogue &amp; Offerings ({(draft.products || []).length})
                    </h2>
                    <p className="text-xs text-gray-500">
                      Add, edit, or remove products, services, or packages displayed across your storefront.
                    </p>
                  </div>
                  <div className="relative w-full sm:w-56">
                    <Search
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      value={prodSearch}
                      onChange={(e) => setProdSearch(e.target.value)}
                      placeholder="Filter catalogue..."
                      className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                </div>

                {/* Add/Edit Product Form */}
                <form
                  onSubmit={handleSaveProduct}
                  className="bg-[#f8f9fc] p-4 rounded-xl border border-gray-200/80 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1f284c]">
                      {editingProdId ? "Edit Item" : "+ Add New Product / Service"}
                    </span>
                    {editingProdId && (
                      <button
                        type="button"
                        onClick={resetProdForm}
                        className="text-[11px] text-gray-500 hover:underline cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      placeholder="Item / service name *"
                      required
                      className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                    <input
                      type="text"
                      value={prodPrice}
                      onChange={(e) => setProdPrice(e.target.value)}
                      placeholder="Price in ₹ (e.g. 240)"
                      className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                    <input
                      type="text"
                      value={prodTags}
                      onChange={(e) => setProdTags(e.target.value)}
                      placeholder="Tags (e.g. Best Seller, Popular)"
                      className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={prodDesc}
                      onChange={(e) => setProdDesc(e.target.value)}
                      placeholder="Short description"
                      className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                    <input
                      type="text"
                      value={prodNote}
                      onChange={(e) => setProdNote(e.target.value)}
                      placeholder="Variant / Size / Duration note (optional)"
                      className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      type="text"
                      value={prodImage}
                      onChange={(e) => setProdImage(e.target.value)}
                      placeholder="Image URL or upload from device →"
                      className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                    <button
                      type="button"
                      onClick={() => prodFileRef.current?.click()}
                      className="px-3 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <UploadCloud size={14} /> Upload
                    </button>
                    <input
                      ref={prodFileRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) readImageAsPreview(f, setProdImage);
                      }}
                      className="hidden"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#1f284c] hover:bg-[#2c386b] text-white text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Plus size={14} />
                      {editingProdId ? "Save Changes" : "Add Item"}
                    </button>
                  </div>
                </form>

                {/* Product List */}
                <div className="space-y-2.5">
                  {filteredProducts.map((item, idx) => (
                    <div
                      key={item.id || idx}
                      className="p-3 rounded-xl border border-gray-200/80 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={
                            item.imageUrl ||
                            item.img ||
                            t6Defaults.products[idx % t6Defaults.products.length]?.imageUrl
                          }
                          alt={item.name}
                          className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg object-cover border border-gray-100 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                            <p className="font-bold text-xs sm:text-sm text-gray-900 truncate">
                              {item.name}
                            </p>
                            {Array.isArray(item.tags) &&
                              item.tags.slice(0, 2).map((t) => (
                                <span
                                  key={t}
                                  className="text-[10px] bg-amber-50 text-[#a16207] border border-amber-200/80 px-1.5 py-0.5 rounded font-semibold"
                                >
                                  {t}
                                </span>
                              ))}
                          </div>
                          <p className="text-[11px] text-gray-500 truncate mt-0.5">
                            {item.description || item.desc}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pl-14 sm:pl-0">
                        <span className="text-xs font-extrabold text-[#1f284c]">
                          {String(item.price || "").startsWith("₹")
                            ? item.price
                            : `₹${item.price || 0}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleEditProduct(item)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-[#1f284c] hover:bg-gray-100 cursor-pointer"
                          title="Edit item"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(item.id)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Delete item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= MODULE 3: GALLERY IMAGES ================= */}
          {activeModule === "gallery" && (
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 space-y-5">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div>
                  <h2 className="text-sm font-bold text-[#1f284c]">
                    Gallery Manager ({(draft.galleryImages || []).length})
                  </h2>
                  <p className="text-xs text-gray-500">
                    Controls both the Gallery subpage and the Story page top photo strip.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetGallery}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-[#1f284c] cursor-pointer"
                >
                  <RotateCcw size={13} /> Reset Defaults
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Gallery Page Eyebrow
                  </label>
                  <input
                    type="text"
                    value={custom.galleryEyebrow || ""}
                    onChange={(e) => updateCustom("galleryEyebrow", e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Gallery Page Heading
                  </label>
                  <input
                    type="text"
                    value={custom.galleryTitle || ""}
                    onChange={(e) => updateCustom("galleryTitle", e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Gallery Page Subtitle
                  </label>
                  <input
                    type="text"
                    value={custom.gallerySubtitle || ""}
                    onChange={(e) => updateCustom("gallerySubtitle", e.target.value)}
                    placeholder="Short subtitle for your visual showcase page"
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
              </div>

              {/* Add new gallery photo */}
              <form
                onSubmit={handleAddGalleryItem}
                className="bg-[#f8f9fc] p-3.5 rounded-xl border border-gray-200/80 flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="text"
                  value={newGalleryLabel}
                  onChange={(e) => setNewGalleryLabel(e.target.value)}
                  placeholder="Photo caption (e.g. Storefront Showcase)"
                  className="sm:w-48 px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#1f284c]"
                />
                <input
                  type="text"
                  value={newGalleryUrl}
                  onChange={(e) => setNewGalleryUrl(e.target.value)}
                  placeholder="Paste image URL or upload →"
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#1f284c]"
                />
                <button
                  type="button"
                  onClick={() => galleryFileRef.current?.click()}
                  className="px-3 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <UploadCloud size={14} /> Upload
                </button>
                <input
                  ref={galleryFileRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) readImageAsPreview(f, setNewGalleryUrl);
                  }}
                  className="hidden"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#1f284c] text-white text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus size={14} /> Add Photo
                </button>
              </form>

              {/* Gallery grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {(draft.galleryImages || []).map((img, idx) => (
                  <div
                    key={img.id || idx}
                    className="rounded-xl border border-gray-200 overflow-hidden bg-white flex flex-col"
                  >
                    <div
                      onClick={() => {
                        setReplacingGalleryId(img.id);
                        galleryReplaceInputRef.current?.click();
                      }}
                      className="relative aspect-[4/3] bg-gray-100 group cursor-pointer"
                    >
                      <img
                        src={img.url || img.src}
                        alt={img.label || `Gallery ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-[#1f284c] text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                          Replace Photo
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteGalleryItem(img.id);
                        }}
                        className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/95 text-gray-500 hover:text-rose-600 flex items-center justify-center shadow-xs cursor-pointer"
                        title="Remove photo"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                    <div className="p-2">
                      <input
                        type="text"
                        value={img.label || ""}
                        onChange={(e) =>
                          handleUpdateGalleryLabel(img.id, e.target.value)
                        }
                        placeholder="Caption"
                        className="w-full px-2 py-1 text-[11px] font-medium text-gray-800 border border-transparent hover:border-gray-200 focus:border-[#1f284c] rounded focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <input
                ref={galleryReplaceInputRef}
                type="file"
                accept="image/*"
                onChange={handleReplaceGalleryPhoto}
                className="hidden"
              />
            </div>
          )}

          {/* ================= MODULE 4: HERITAGE & STORY ================= */}
          {activeModule === "heritage" && (
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-sm font-bold text-[#1f284c]">
                  Story &amp; About Page Content
                </h2>
                <p className="text-xs text-gray-500">
                  Update your Welcome banner, Story headline, brand narrative, CTA button, and feature photo.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Welcome Banner Headline
                  </label>
                  <input
                    type="text"
                    value={custom.welcomeHeadline || ""}
                    onChange={(e) => updateCustom("welcomeHeadline", e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Story Headline
                  </label>
                  <input
                    type="text"
                    value={custom.storyTitle || ""}
                    onChange={(e) => updateCustom("storyTitle", e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Heritage Narrative
                </label>
                <textarea
                  rows={4}
                  value={custom.aboutStory || ""}
                  onChange={(e) => updateCustom("aboutStory", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c] leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Heritage CTA Button Label
                  </label>
                  <input
                    type="text"
                    value={custom.aboutBtnText || ""}
                    onChange={(e) => updateCustom("aboutBtnText", e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>

                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center gap-3">
                  <img
                    src={
                      custom.storyImageUrl ||
                      custom.defaultStoryImageUrl ||
                      t6Defaults.bannerUrl
                    }
                    alt="Heritage"
                    className="w-16 h-12 rounded-lg object-cover border border-gray-200 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-gray-800">Heritage Photo</p>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        type="button"
                        onClick={() => storyImgInputRef.current?.click()}
                        className="text-[11px] font-bold text-[#1f284c] hover:underline cursor-pointer"
                      >
                        Upload Photo
                      </button>
                      {custom.storyImageUrl && (
                        <button
                          type="button"
                          onClick={() => updateCustom("storyImageUrl", null)}
                          className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                    <input
                      ref={storyImgInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          readImageAsPreview(f, (url) =>
                            updateCustom("storyImageUrl", url)
                          );
                        }
                      }}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Our Story Top 4-Photo Collage Strip */}
              <div className="pt-3 border-t border-gray-100 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-bold text-[#1f284c]">
                      Story Page Top Photo Strip ({(draft.storyImages || t6Defaults.storyImages || []).length}/4)
                    </h3>
                    <p className="text-[11px] text-gray-500">
                      Click any image to replace it directly, or add photos for your Story page banner strip.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetStoryStrip}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-500 hover:text-[#1f284c] cursor-pointer"
                    >
                      <RotateCcw size={12} /> Reset
                    </button>
                    {(draft.storyImages || t6Defaults.storyImages || []).length < 4 && (
                      <button
                        type="button"
                        onClick={() => storyStripAddRef.current?.click()}
                        className="inline-flex items-center gap-1 text-xs font-bold bg-[#1f284c] text-white px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        <Plus size={13} /> Add Photo
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(draft.storyImages || t6Defaults.storyImages || []).map((img, idx) => (
                    <div
                      key={img.id || idx}
                      onClick={() => {
                        setReplacingStoryStripId(img.id);
                        storyStripReplaceRef.current?.click();
                      }}
                      className="relative aspect-[4/3] rounded-xl border border-gray-200 overflow-hidden bg-gray-100 group cursor-pointer"
                    >
                      <img
                        src={img.url || img.src}
                        alt={img.label || `Story ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-[#1f284c] text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                          Replace
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteStoryStripPhoto(img.id);
                        }}
                        className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white/95 text-gray-500 hover:text-rose-600 flex items-center justify-center shadow-xs cursor-pointer"
                        title="Remove story photo"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  ))}
                </div>
                <input
                  ref={storyStripAddRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleAddStoryStripPhotos}
                  className="hidden"
                />
                <input
                  ref={storyStripReplaceRef}
                  type="file"
                  accept="image/*"
                  onChange={handleReplaceStoryStripPhoto}
                  className="hidden"
                />
              </div>
            </div>
          )}

          {/* ================= MODULE 5: FAQ MANAGER ================= */}
          {activeModule === "faqs" && (
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 space-y-5">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-sm font-bold text-[#1f284c]">
                  FAQ Manager ({(draft.faqs || []).length})
                </h2>
                <p className="text-xs text-gray-500">
                  Manage questions and answers displayed on your storefront FAQs page.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    FAQ Page Title
                  </label>
                  <input
                    type="text"
                    value={custom.faqTitle || ""}
                    onChange={(e) => updateCustom("faqTitle", e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    FAQ Page Subtitle
                  </label>
                  <input
                    type="text"
                    value={custom.faqSubtitle || ""}
                    onChange={(e) => updateCustom("faqSubtitle", e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
              </div>

              {/* Add FAQ form */}
              <form
                onSubmit={handleAddFaq}
                className="bg-[#f8f9fc] p-4 rounded-xl border border-gray-200/80 space-y-2.5"
              >
                <span className="text-xs font-bold text-[#1f284c] block">
                  + Add New Question
                </span>
                <input
                  type="text"
                  value={newFaqQuestion}
                  onChange={(e) => setNewFaqQuestion(e.target.value)}
                  placeholder="Question (e.g. What are your delivery or booking timings?)"
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#1f284c]"
                />
                <textarea
                  rows={2}
                  value={newFaqAnswer}
                  onChange={(e) => setNewFaqAnswer(e.target.value)}
                  placeholder="Clear, helpful answer..."
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#1f284c]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#1f284c] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus size={14} /> Add FAQ
                </button>
              </form>

              {/* FAQ list */}
              <div className="space-y-3">
                {(draft.faqs || []).map((faq, idx) => (
                  <div
                    key={faq.id || idx}
                    className="p-3.5 rounded-xl border border-gray-200/80 bg-white space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-[#d4a329] uppercase">
                        FAQ #{idx + 1}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveFaq(idx, -1)}
                          className="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-30 cursor-pointer"
                          title="Move up"
                        >
                          <ArrowUp size={13} />
                        </button>
                        <button
                          type="button"
                          disabled={idx === (draft.faqs || []).length - 1}
                          onClick={() => handleMoveFaq(idx, 1)}
                          className="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-30 cursor-pointer"
                          title="Move down"
                        >
                          <ArrowDown size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteFaq(faq.id)}
                          className="p-1 text-gray-400 hover:text-rose-600 cursor-pointer"
                          title="Delete FAQ"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    <input
                      type="text"
                      value={faq.question || ""}
                      onChange={(e) =>
                        handleUpdateFaq(faq.id, "question", e.target.value)
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-bold text-gray-900 focus:outline-none focus:border-[#1f284c]"
                    />
                    <textarea
                      rows={2}
                      value={faq.answer || ""}
                      onChange={(e) =>
                        handleUpdateFaq(faq.id, "answer", e.target.value)
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= MODULE 6: CONTACT & SOCIAL ================= */}
          {activeModule === "contact" && (
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-sm font-bold text-[#1f284c]">
                  Contact Info, Hours &amp; Social Channels
                </h2>
                <p className="text-xs text-gray-500">
                  All phone, WhatsApp, email, location, and social updates reflect live on Contact &amp; Footer.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Contact Number
                  </label>
                  <input
                    type="text"
                    value={draft.contactNumber || ""}
                    onChange={(e) => commitDraft({ contactNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={draft.whatsappNumber || ""}
                    onChange={(e) => commitDraft({ whatsappNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Support / Order Email
                  </label>
                  <input
                    type="email"
                    value={draft.email || ""}
                    onChange={(e) => commitDraft({ email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Opening / Business Hours
                  </label>
                  <input
                    type="text"
                    value={draft.workingHours || ""}
                    onChange={(e) => commitDraft({ workingHours: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Short Location
                  </label>
                  <input
                    type="text"
                    value={draft.location || ""}
                    onChange={(e) => commitDraft({ location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Business Address
                  </label>
                  <input
                    type="text"
                    value={draft.address || ""}
                    onChange={(e) => commitDraft({ address: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 border-t border-gray-100">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Contact Page Eyebrow
                  </label>
                  <input
                    type="text"
                    value={custom.contactEyebrow || ""}
                    onChange={(e) => updateCustom("contactEyebrow", e.target.value)}
                    placeholder="CONNECT WITH US"
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Contact Page Headline
                  </label>
                  <input
                    type="text"
                    value={custom.contactHeadline || ""}
                    onChange={(e) => updateCustom("contactHeadline", e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Contact Page Subtitle
                  </label>
                  <input
                    type="text"
                    value={custom.contactSubtitle || ""}
                    onChange={(e) => updateCustom("contactSubtitle", e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Address Card Heading
                  </label>
                  <input
                    type="text"
                    value={custom.contactAddressLabel ?? "Store Address"}
                    onChange={(e) => updateCustom("contactAddressLabel", e.target.value)}
                    placeholder="e.g. Store Address, Studio Location"
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Helpline Card Heading
                  </label>
                  <input
                    type="text"
                    value={custom.contactPhoneLabel ?? "Customer Helpline"}
                    onChange={(e) => updateCustom("contactPhoneLabel", e.target.value)}
                    placeholder="e.g. Booking Desk, Support"
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Hours Card Heading
                  </label>
                  <input
                    type="text"
                    value={custom.contactHoursLabel ?? "Business Hours"}
                    onChange={(e) => updateCustom("contactHoursLabel", e.target.value)}
                    placeholder="e.g. Business Hours, Timings"
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Call Button Text
                    </label>
                    <input
                      type="text"
                      value={custom.contactCallLabel ?? "Call Us"}
                      onChange={(e) => updateCustom("contactCallLabel", e.target.value)}
                      placeholder="Call Us"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      WhatsApp Button
                    </label>
                    <input
                      type="text"
                      value={custom.contactWhatsappLabel ?? "Message on WhatsApp"}
                      onChange={(e) => updateCustom("contactWhatsappLabel", e.target.value)}
                      placeholder="Message on WhatsApp"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-gray-100">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Instagram
                  </label>
                  <input
                    type="text"
                    value={draft.socialMedia?.instagram || ""}
                    onChange={(e) =>
                      commitDraft((prev) => ({
                        ...prev,
                        socialMedia: {
                          ...(prev.socialMedia || {}),
                          instagram: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Facebook
                  </label>
                  <input
                    type="text"
                    value={draft.socialMedia?.facebook || ""}
                    onChange={(e) =>
                      commitDraft((prev) => ({
                        ...prev,
                        socialMedia: {
                          ...(prev.socialMedia || {}),
                          facebook: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    YouTube
                  </label>
                  <input
                    type="text"
                    value={draft.socialMedia?.youtube || ""}
                    onChange={(e) =>
                      commitDraft((prev) => ({
                        ...prev,
                        socialMedia: {
                          ...(prev.socialMedia || {}),
                          youtube: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Website / Other Link
                  </label>
                  <input
                    type="text"
                    value={draft.socialMedia?.otherLink || ""}
                    onChange={(e) =>
                      commitDraft((prev) => ({
                        ...prev,
                        socialMedia: {
                          ...(prev.socialMedia || {}),
                          otherLink: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#1f284c]"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-500">
                <Globe size={14} className="text-[#d4a329]" />
                <span>Store URL:</span>
                <code className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded font-semibold">
                  {liveDomain}
                </code>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
