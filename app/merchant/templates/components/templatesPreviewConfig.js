/**
 * Templates Preview Configuration
 * Dynamic configuration for all Merchant Mini Website template previews.
 * Allows effortless extension for new templates while keeping components 100% reusable.
 */

export const TEMPLATES_PREVIEW_CONFIG = {
  template1: {
    id: "template1",
    templateNumber: 1,
    title: "Stationery & Gifts",
    subtitle: "Single Page · Bright & Simple",
    badge: "NEW TEMPLATE",
    badgeColor: "bg-[#ea580c]",
    storeName: "Mahalakshmi Chembers",
    domain: "mahalakshmi.ajubaju.com",
    theme: {
      navBg: "bg-[#115e59]", // deep rich teal matching screenshot
      navText: "text-white",
      navTitle: "Mahalakshmi Chembers",
      navLinks: ["Home", "Products", "About Us"],
      heroHeadline: "Mahalakshmi Chembers",
      heroHeadlineColor: "text-[#c26207]",
      heroDescription:
        "Stationery, art supplies and gifts for students, offices and artists. Trusted in Kolhapur since 2012.",
      heroBtnText: "Learn About Our Products",
      heroBtnBg: "bg-[#d95b00] hover:bg-[#b84e00]",
      heroIllustration: "stationery-main",
      bannerTitle: "Where Every Page Tells a Story",
      bannerSubtitle:
        "Since 2012 we have supplied students, artists and offices with trusted stationery.",
      bannerBg: "bg-[#e8f5f7]",
      bannerTextColor: "text-[#0f766e]",
    },
    bestFor: [
      "Stationery shops",
      "Gift stores",
      "Book & craft stores",
      "Art supply stores",
      "School suppliers",
    ],
    includedFeatures: [
      "Single page with all sections",
      "Products and offers sections",
      "Contact form and map",
      "WhatsApp and Call buttons",
      "Desktop and mobile layout",
    ],
    products: [
      {
        id: "p1",
        name: "Pencil Cup Set",
        price: "₹149",
        icon: "pencil-cup",
        cardBg: "bg-[#f0fdfa]",
      },
      {
        id: "p2",
        name: "Premium Notebook",
        price: "₹120",
        icon: "notebook",
        cardBg: "bg-[#fffbeb]",
      },
      {
        id: "p3",
        name: "Watercolour Palette",
        price: "₹399",
        icon: "palette",
        cardBg: "bg-[#f0f9ff]",
      },
    ],
    placeholders: ["bg-[#fefce8]", "bg-[#fdf2f8]", "bg-[#f0fdf4]"],
  },

  template2: {
    id: "template2",
    templateNumber: 2,
    title: "Photography & Studio",
    subtitle: "2 Pages · Elegant & Creative",
    badge: "POPULAR",
    badgeColor: "bg-[#0f766e]",
    storeName: "Aura Studio",
    domain: "aurastudio.ajubaju.com",
    theme: {
      navBg: "bg-white border-b border-gray-100",
      navText: "text-[#1c2d27]",
      navTitle: "Aura Studio",
      navLinks: ["Home", "Services", "About Us"],
      heroHeadline: "Capturing Life's Radiance",
      heroHeadlineItalic: "Radiance",
      heroHeadlineColor: "text-[#1c2d27]",
      heroDescription:
        "High-end photography for weddings, portraits, and commercial studio shoots with over a decade of mastery.",
      heroBtnText: "Explore Our Portfolios",
      heroBtnBg: "bg-[#1c2d27] hover:bg-[#2b443b]",
      heroIllustration: "camera-main",
      bannerTitle: "Memories Preserved in Pure Light",
      bannerSubtitle:
        "Studio sessions, destination weddings, and corporate portraiture tailored to your story.",
      bannerBg: "bg-[#f8fafc]",
      bannerTextColor: "text-[#1c2d27]",
    },
    bestFor: [
      "Photographers",
      "Studios",
      "Event & makeup artists",
      "Videographers",
      "Fashion creators",
    ],
    includedFeatures: [
      "Multi-page portfolio showcase",
      "Gallery & full-screen view",
      "Direct booking inquiry form",
      "WhatsApp and Call buttons",
      "Desktop and mobile layout",
    ],
    products: [
      {
        id: "p1",
        name: "Portrait Studio Session",
        price: "₹2,499",
        icon: "camera-lens",
        cardBg: "bg-[#f8fafc]",
      },
      {
        id: "p2",
        name: "Wedding Teaser Shoot",
        price: "₹7,999",
        icon: "wedding-ring",
        cardBg: "bg-[#fdf2f8]",
      },
      {
        id: "p3",
        name: "Fashion Lookbook Series",
        price: "₹4,499",
        icon: "studio-light",
        cardBg: "bg-[#f5f3ff]",
      },
    ],
    placeholders: ["bg-[#f8fafc]", "bg-[#f1f5f9]", "bg-[#f3f4f6]"],
  },

  template3: {
    id: "template3",
    templateNumber: 3,
    title: "Real Estate",
    subtitle: "3 Pages · Bold & Premium",
    badge: "PREMIUM",
    badgeColor: "bg-[#832729]",
    storeName: "Aura Estates",
    domain: "auraestates.ajubaju.com",
    theme: {
      navBg: "bg-white border-b border-gray-100",
      navText: "text-[#832729]",
      navTitle: "Aura Estates",
      navLinks: ["Home", "Properties", "About Us"],
      heroHeadline: "Find Your Perfect Home in Aura.",
      heroHeadlineItalic: "in Aura.",
      heroHeadlineColor: "text-gray-900",
      heroDescription:
        "Prime residential properties, commercial suites, and luxury villas with verified documentation and guidance.",
      heroBtnText: "Browse Available Listings",
      heroBtnBg: "bg-[#a33b24] hover:bg-[#832729]",
      heroIllustration: "house-main",
      bannerTitle: "Architectural Elegance & Unmatched Value",
      bannerSubtitle:
        "Discover apartments, independent bungalows, and retail spaces across prime locations.",
      bannerBg: "bg-[#fff7ed]",
      bannerTextColor: "text-[#9a3412]",
    },
    bestFor: [
      "Property dealers",
      "Builders",
      "Rental agents",
      "Real estate brokers",
      "Commercial leasing",
    ],
    includedFeatures: [
      "Property listings with filters",
      "Virtual tour & map view",
      "Schedule site visit form",
      "WhatsApp and Call buttons",
      "Desktop and mobile layout",
    ],
    products: [
      {
        id: "p1",
        name: "2 BHK Luxury Apartment",
        price: "₹45,00,000",
        icon: "apartment",
        cardBg: "bg-[#fff7ed]",
      },
      {
        id: "p2",
        name: "Commercial Office Suite",
        price: "₹25,000/mo",
        icon: "building",
        cardBg: "bg-[#f8fafc]",
      },
      {
        id: "p3",
        name: "Prime Gated Plot",
        price: "₹18,50,000",
        icon: "plot",
        cardBg: "bg-[#f0fdf4]",
      },
    ],
    placeholders: ["bg-[#fff7ed]", "bg-[#f8fafc]", "bg-[#f0fdf4]"],
  },

  template4: {
    id: "template4",
    templateNumber: 4,
    title: "Home Services",
    subtitle: "4 Pages · Clean & Trusted",
    badge: "VERIFIED",
    badgeColor: "bg-[#3730a3]",
    storeName: "Clean Home Services",
    domain: "cleanhome.ajubaju.com",
    theme: {
      navBg: "bg-white border-b border-gray-100",
      navText: "text-[#1e1b4b]",
      navTitle: "Clean Home",
      navLinks: ["Home", "Listings", "About Us"],
      heroHeadline: "Your home, perfectly maintained.",
      heroHeadlineItalic: "maintained.",
      heroHeadlineColor: "text-gray-900",
      heroDescription:
        "Reliable plumbing, electrical repair, deep home cleaning, and painting by certified local technicians.",
      heroBtnText: "Book a Service Now",
      heroBtnBg: "bg-[#3730a3] hover:bg-[#312e81]",
      heroIllustration: "cleaning-main",
      bannerTitle: "Trusted Local Pros at Your Doorstep",
      bannerSubtitle:
        "Quick response time, upfront pricing, and guaranteed workmanship for every repair.",
      bannerBg: "bg-[#eef2ff]",
      bannerTextColor: "text-[#3730a3]",
    },
    bestFor: [
      "Plumbers & electricians",
      "Cleaning & repair",
      "Painters & AC service",
      "Carpentry services",
      "Appliance technicians",
    ],
    includedFeatures: [
      "Instant service booking",
      "Rate card & price calculator",
      "Emergency quick-call button",
      "WhatsApp and Call buttons",
      "Desktop and mobile layout",
    ],
    products: [
      {
        id: "p1",
        name: "Deep Home Cleaning",
        price: "₹1,499",
        icon: "cleaning-spray",
        cardBg: "bg-[#eef2ff]",
      },
      {
        id: "p2",
        name: "AC Service & Repair",
        price: "₹699",
        icon: "ac-repair",
        cardBg: "bg-[#ecfeff]",
      },
      {
        id: "p3",
        name: "Full Electrical Inspection",
        price: "₹499",
        icon: "tools",
        cardBg: "bg-[#fefce8]",
      },
    ],
    placeholders: ["bg-[#eef2ff]", "bg-[#ecfeff]", "bg-[#fefce8]"],
  },

  template5: {
    id: "template5",
    templateNumber: 5,
    title: "Cafe & Restaurant",
    subtitle: "5 Pages · Warm & Classic",
    badge: "WARM & COZY",
    badgeColor: "bg-[#a16207]",
    storeName: "Sand & Saga Cafe",
    domain: "sandandsaga.ajubaju.com",
    theme: {
      navBg: "bg-[#a16207]",
      navText: "text-white",
      navTitle: "Sand & Saga Cafe",
      navLinks: ["Home", "Menu", "About Us"],
      heroHeadline: "Sand & Saga Cafe",
      heroHeadlineColor: "text-[#78350f]",
      heroDescription:
        "Artisanal brews, freshly baked treats, and handcrafted brunch in a cozy, relaxed ambience.",
      heroBtnText: "Explore Our Menu",
      heroBtnBg: "bg-[#c2410c] hover:bg-[#9a3412]",
      heroIllustration: "coffee-main",
      bannerTitle: "Brewed With Passion, Served With Warmth",
      bannerSubtitle:
        "Locally sourced single-origin beans roasted weekly and plated with gourmet perfection.",
      bannerBg: "bg-[#fef3c7]",
      bannerTextColor: "text-[#78350f]",
    },
    bestFor: [
      "Cafes",
      "Restaurants & dhabas",
      "Cloud kitchens & juice bars",
      "Bistros",
      "Food trucks",
    ],
    includedFeatures: [
      "Digital food & drinks menu",
      "Online table reservation",
      "Chef specials & dietary tags",
      "WhatsApp and Call buttons",
      "Desktop and mobile layout",
    ],
    products: [
      {
        id: "p1",
        name: "Single Origin Pour Over",
        price: "₹220",
        icon: "coffee-cup",
        cardBg: "bg-[#fef3c7]",
      },
      {
        id: "p2",
        name: "Avocado Sourdough Toast",
        price: "₹310",
        icon: "toast",
        cardBg: "bg-[#f0fdf4]",
      },
      {
        id: "p3",
        name: "Caramel Brownie Shake",
        price: "₹260",
        icon: "shake",
        cardBg: "bg-[#fffbeb]",
      },
    ],
    placeholders: ["bg-[#fef3c7]", "bg-[#f0fdf4]", "bg-[#fffbeb]"],
  },

  template6: {
    id: "template6",
    templateNumber: 6,
    title: "Bakery & Full Website",
    subtitle: "6 Pages · Rich & Complete",
    badge: "MOST POPULAR",
    badgeColor: "bg-[#16a34a]",
    storeName: "Sand & Saga Bakery",
    domain: "sandandsaga.ajubaju.com",
    theme: {
      navBg: "bg-[#1e293b]",
      navText: "text-white",
      navTitle: "Sand & Saga Bakery",
      navLinks: ["Home", "Catalogue", "Custom Cakes", "About Us"],
      heroHeadline: "Sand & Saga Bakery",
      heroHeadlineColor: "text-gray-900",
      heroDescription:
        "Handmade artisan breads, celebration cakes, and daily fresh pastries baked from scratch every morning.",
      heroBtnText: "Order Fresh Bakes",
      heroBtnBg: "bg-[#991b1b] hover:bg-[#7f1d1d]",
      heroIllustration: "bakery-main",
      bannerTitle: "From Oven to Table, Everyday Freshness",
      bannerSubtitle:
        "Pure butter, organic flours, and traditional sourdough fermentation with zero preservatives.",
      bannerBg: "bg-[#fffbeb]",
      bannerTextColor: "text-[#92400e]",
    },
    bestFor: [
      "Bakeries & sweet shops",
      "Catering businesses",
      "Stores with a full catalogue",
      "Patisseries",
      "Confectioners",
    ],
    includedFeatures: [
      "Full multi-page store catalogue",
      "Custom cake order inquiry",
      "Bulk order discounts section",
      "WhatsApp and Call buttons",
      "Desktop and mobile layout",
    ],
    products: [
      {
        id: "p1",
        name: "Artisan Sourdough Loaf",
        price: "₹180",
        icon: "bread",
        cardBg: "bg-[#fef3c7]",
      },
      {
        id: "p2",
        name: "Belgian Chocolate Truffle",
        price: "₹750",
        icon: "cake",
        cardBg: "bg-[#fff7ed]",
      },
      {
        id: "p3",
        name: "Butter Croissant Box (4pc)",
        price: "₹340",
        icon: "croissant",
        cardBg: "bg-[#fffbeb]",
      },
    ],
    placeholders: ["bg-[#fef3c7]", "bg-[#fff7ed]", "bg-[#fffbeb]"],
  },
};

/**
 * Safely retrieves configuration for a template ID.
 * Defaults to template1 if not found.
 */
export function getTemplatePreviewData(id) {
  if (!id) return TEMPLATES_PREVIEW_CONFIG.template1;
  const normalizedId = String(id).toLowerCase().trim();
  return TEMPLATES_PREVIEW_CONFIG[normalizedId] || TEMPLATES_PREVIEW_CONFIG.template1;
}

