/**
 * Template Data Mapper
 * Converts raw 6-step Business Form data into the exact native schema
 * required by the website templates without modifying their core data contracts.
 */

export function mapFormDataToTemplateSchema(formData, templateId = "template1", defaults = {}) {
  if (!formData) return defaults;

  // 1. Business & Store Identification
  const storeName =
    formData.businessName?.trim() ||
    defaults.storeName ||
    defaults.title ||
    "Store Name";

  const category =
    formData.category?.trim() ||
    defaults.category ||
    defaults.tagline ||
    "General Store";

  const description =
    formData.businessDescription?.trim() ||
    defaults.description ||
    "Welcome to our official digital storefront.";

  // 2. Contact & Hours
  const phone =
    formData.contactNumber?.trim() ||
    formData.phone?.trim() ||
    defaults.phone ||
    defaults.contactNumber ||
    "";

  const whatsappNumber =
    formData.whatsappNumber?.trim() ||
    formData.contactNumber?.trim() ||
    defaults.whatsappNumber ||
    phone;

  const email =
    formData.email?.trim() ||
    defaults.email ||
    "";

  const workingHours =
    formData.workingHours?.trim() ||
    defaults.workingHours ||
    "Mon - Sat: 9:00 AM - 8:00 PM";

  const address =
    formData.address?.trim() ||
    defaults.address ||
    "";

  const location =
    formData.location?.trim() ||
    formData.address?.trim() ||
    defaults.location ||
    defaults.address ||
    "";

  // 3. Branding & Media
  const logoUrl = formData.logoCleared
    ? null
    : formData.logoUrl || defaults.logoUrl || null;

  const logoInitials =
    formData.logoInitials ||
    (storeName
      ? storeName
          .split(" ")
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0].toUpperCase())
          .join("")
      : "ST");

  const bannerUrl = formData.bannerCleared
    ? null
    : formData.bannerUrl ||
      formData.businessImages?.[0]?.url ||
      defaults.bannerUrl ||
      null;

  const businessImages = Array.isArray(formData.businessImages) && formData.businessImages.length > 0
    ? formData.businessImages.filter((img) => img && (img.url || img.src))
    : defaults.businessImages || [];

  // 4. Products / Services Mapping
  let products = defaults.products || [];
  if (Array.isArray(formData.products) && formData.products.length > 0) {
    products = formData.products.map((p, idx) => {
      const rawPrice =
        typeof p.rawPrice === "number"
          ? p.rawPrice
          : parseFloat(String(p.price || "").replace(/[^0-9.]/g, "")) || (idx + 1) * 199;

      const formattedPrice = formatPrice(p.price || rawPrice);

      return {
        id: p.id || `prod-${idx + 1}`,
        name: p.name || p.title || `Item ${idx + 1}`,
        title: p.name || p.title || `Item ${idx + 1}`,
        price: formattedPrice,
        rawPrice,
        numPrice: rawPrice,
        desc: p.description || p.desc || "High-quality offering prepared with care.",
        desc1: p.description || p.desc || "High-quality offering prepared with care.",
        desc2: "Guaranteed satisfaction with dedicated after-sale support.",
        img:
          p.imageUrl ||
          p.img ||
          (defaults.products?.[idx]?.img || defaults.products?.[0]?.img) ||
          "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
        image:
          p.imageUrl ||
          p.img ||
          (defaults.products?.[idx]?.image || defaults.products?.[0]?.img) ||
          "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
        tags: p.tags || ["Featured"],
        iconType: p.iconType || "cup",
      };
    });
  }

  // 5. Offers / Deals Mapping
  let offers = defaults.offers || [];
  if (Array.isArray(formData.offers) && formData.offers.length > 0) {
    offers = formData.offers.map((o, idx) => ({
      id: o.id || `off-${idx + 1}`,
      title: o.title || `Special Offer ${idx + 1}`,
      desc: o.description || o.desc || "Limited time promotional deal.",
      description: o.description || o.desc || "Limited time promotional deal.",
      validity: o.validity || "Valid for a limited time",
      img: o.imageUrl || o.img || (defaults.offers?.[idx]?.img || ""),
      imageUrl: o.imageUrl || o.img || (defaults.offers?.[idx]?.img || ""),
      iconType: o.iconType || "tag",
    }));
  }

  // 6. Social Media
  const social = {
    instagram:
      formData.socialMedia?.instagram ||
      formData.social?.instagram ||
      defaults.social?.instagram ||
      "",
    facebook:
      formData.socialMedia?.facebook ||
      formData.social?.facebook ||
      defaults.social?.facebook ||
      "",
    youtube:
      formData.socialMedia?.youtube ||
      formData.social?.youtube ||
      defaults.social?.youtube ||
      "",
    twitter:
      formData.socialMedia?.twitter ||
      formData.social?.twitter ||
      defaults.social?.twitter ||
      "",
    otherLink:
      formData.socialMedia?.otherLink ||
      formData.social?.otherLink ||
      defaults.social?.otherLink ||
      "",
    customLinks:
      formData.socialMedia?.customLinks ||
      defaults.social?.customLinks ||
      [],
  };

  // 7. Domain & Subdomain
  const isSubdomain = formData.domainType !== "custom";
  const rawSubdomain = (
    formData.subdomain ||
    storeName.replace(/[^a-z0-9]/gi, "").toLowerCase() ||
    "preview"
  ).toLowerCase();

  const domain = isSubdomain
    ? `${rawSubdomain}.ajubaju.com`
    : formData.customDomain || `${rawSubdomain}.ajubaju.com`;

  // 8. Template-Specific Customizations (Phase 1: Single-Page Template)
  const custom = formData.templateCustomization || {};
  const heroBadge = custom.heroBadge || defaults.heroBadge || "FEATURED STORE";
  const heroHeadline =
    custom.heroHeadline ||
    defaults.heroHeadline ||
    `${storeName}${category ? ` – ${category}` : ""}`;
  const heroDescription =
    custom.heroDescription || defaults.heroDescription || description;
  const heroBtnText =
    custom.heroBtnText || defaults.heroBtnText || "Learn About Our Products";
  const storyTitle =
    custom.storyTitle ||
    custom.bannerTitle ||
    defaults.storyTitle ||
    defaults.bannerTitle ||
    "Where Every Page Tells a Story";
  const storyText =
    custom.storyText ||
    custom.bannerSubtitle ||
    defaults.storyText ||
    defaults.bannerSubtitle ||
    description;
  const catalogHeading =
    custom.catalogHeading || defaults.catalogHeading || "FEATURED CATALOG ITEMS";
  const catalogBadge =
    custom.catalogBadge || defaults.catalogBadge || "Online ordering enabled";

  return {
    ...defaults,
    storeName,
    businessName: storeName,
    tagline: category,
    category,
    description,
    phone,
    contactNumber: phone,
    whatsappNumber,
    email,
    workingHours,
    address,
    location,
    logoUrl,
    logoInitials,
    bannerUrl,
    businessImages,
    products,
    offers,
    social,
    domain,
    subdomain: rawSubdomain,
    // Template Customizations for Single-Page Template
    templateCustomization: custom,
    heroBadge,
    heroHeadline,
    heroDescription,
    heroBtnText,
    storyTitle,
    storyText,
    bannerTitle: storyTitle,
    bannerSubtitle: storyText,
    catalogHeading,
    catalogBadge,
  };
}

function formatPrice(val) {
  if (val === undefined || val === null || val === "") return "₹0";
  const s = String(val).trim();
  if (s.startsWith("₹") || s.startsWith("$")) return s;
  return `₹${s}`;
}
