/**
 * Template Data Mapper
 * Converts raw 6-step Business Form data into the exact native schema
 * required by the website templates without modifying their core data contracts.
 */
import {
  getTemplateBrandingDefaults,
  getTemplateCustomizationDefaults,
} from "./templateBrandingDefaults";

export function mapFormDataToTemplateSchema(formData, templateId = "template1", defaults = {}) {
  if (!formData) return defaults;
  if (formData._templateId && formData._templateId !== templateId) {
    return defaults;
  }

  const templateDefaults = getTemplateBrandingDefaults(templateId);
  const customDefaults = getTemplateCustomizationDefaults(templateId);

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
    : formData.bannerUrl || defaults.bannerUrl || null;

  const businessImages = Array.isArray(formData.businessImages) && formData.businessImages.length > 0
    ? formData.businessImages.filter((img) => img && (img.url || img.src))
    : defaults.businessImages || [];

  const hasCustomBusinessImages = businessImages.some((img) => img?.isCustom);

  const rawGalleryList = Array.isArray(formData.galleryImages)
    ? formData.galleryImages.filter((img) => img && (img.url || img.src))
    : null;
  const isGalleryCustomized = Boolean(
    formData.galleryImagesCustomized ||
      (rawGalleryList &&
        (rawGalleryList.some((img) => img?.isCustom) ||
          (Array.isArray(templateDefaults.galleryImages) &&
            rawGalleryList.length !== templateDefaults.galleryImages.length)))
  );

  const galleryImages = isGalleryCustomized
    ? rawGalleryList || []
    : hasCustomBusinessImages
    ? businessImages
    : rawGalleryList && rawGalleryList.length > 0
    ? rawGalleryList
    : Array.isArray(defaults.galleryImages) && defaults.galleryImages.length > 0
    ? defaults.galleryImages
    : businessImages;

  const rawStoryList = Array.isArray(formData.storyImages)
    ? formData.storyImages.filter((img) => img && (img.url || img.src))
    : null;
  const isStoryCustomized = Boolean(
    formData.storyImagesCustomized ||
      (rawStoryList &&
        (rawStoryList.some((img) => img?.isCustom) ||
          (Array.isArray(templateDefaults.storyImages) &&
            rawStoryList.length !== templateDefaults.storyImages.length)))
  );

  const storyImages = isStoryCustomized
    ? rawStoryList || []
    : hasCustomBusinessImages
    ? businessImages.slice(0, 4)
    : rawStoryList && rawStoryList.length > 0
    ? rawStoryList
    : Array.isArray(defaults.storyImages) && defaults.storyImages.length > 0
    ? defaults.storyImages
    : galleryImages.slice(0, 4);

  const faqs =
    Array.isArray(formData.faqs) && formData.faqs.length > 0
      ? formData.faqs.filter((f) => f && f.question)
      : Array.isArray(defaults.faqs) && defaults.faqs.length > 0
      ? defaults.faqs
      : Array.isArray(templateDefaults.faqs)
      ? templateDefaults.faqs
      : [];

  // 4. Products / Services Mapping
  let products = defaults.products || [];
  if (Array.isArray(formData.products) && formData.products.length > 0) {
    products = formData.products.map((p, idx) => {
      const rawPrice =
        typeof p.rawPrice === "number"
          ? p.rawPrice
          : parseFloat(String(p.price || "").replace(/[^0-9.]/g, "")) || (idx + 1) * 199;

      const formattedPrice = formatPrice(p.price || rawPrice);
      const step2Slot = businessImages[idx];
      const step2ImageUrl = step2Slot?.isCustom ? step2Slot.url : null;

      return {
        id: p.id || `prod-${idx + 1}`,
        name: p.name || p.title || `Item ${idx + 1}`,
        title: p.name || p.title || `Item ${idx + 1}`,
        category:
          p.category ||
          p.serviceCategory ||
          defaults.products?.[idx]?.category ||
          templateDefaults.products?.[idx]?.category ||
          "",
        price: formattedPrice,
        rawPrice,
        numPrice: rawPrice,
        desc: p.description || p.desc || "High-quality offering prepared with care.",
        desc1: p.description || p.desc || "High-quality offering prepared with care.",
        desc2: p.desc2 || p.packageDetail || "",
        img:
          p.imageUrl ||
          p.img ||
          step2ImageUrl ||
          (defaults.products?.[idx]?.img ||
            templateDefaults.products?.[idx]?.imageUrl ||
            defaults.products?.[0]?.img) ||
          "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
        image:
          p.imageUrl ||
          p.img ||
          step2ImageUrl ||
          (defaults.products?.[idx]?.image ||
            templateDefaults.products?.[idx]?.imageUrl ||
            defaults.products?.[0]?.img) ||
          "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
        tags: Array.isArray(p.tags)
          ? p.tags
          : typeof p.tags === "string" && p.tags.trim()
          ? p.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : defaults.products?.[idx]?.tags ||
            templateDefaults.products?.[idx]?.tags || ["Featured"],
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
    ? `ajubaju.co.in/${rawSubdomain}`
    : formData.customDomain || `ajubaju.co.in/${rawSubdomain}`;

  // 8. Template-Specific Customizations (Template-aware with clean per-template fallbacks)
  const isCrossTemplateDraft =
    Boolean(formData._templateId) && formData._templateId !== templateId;
  const custom = isCrossTemplateDraft ? {} : formData.templateCustomization || {};
  const t1CustomDefaults = getTemplateCustomizationDefaults("template1");

  const pickCustomField = (key, templateFallback = "") => {
    const val = custom[key];
    if (
      templateId !== "template1" &&
      typeof val === "string" &&
      t1CustomDefaults[key] &&
      val === t1CustomDefaults[key]
    ) {
      return customDefaults[key] || templateFallback || "";
    }
    return val || customDefaults[key] || templateFallback || "";
  };

  const heroHeadline = pickCustomField(
    "heroHeadline",
    defaults.heroHeadline || storeName
  );
  const heroBtnText = pickCustomField("heroBtnText", defaults.heroBtnText || "Explore");
  const heroBadge = pickCustomField("heroBadge", defaults.heroBadge || "");
  const highlight1Title = pickCustomField("highlight1Title", defaults.highlight1Title);
  const highlight1Desc = pickCustomField("highlight1Desc", defaults.highlight1Desc);
  const highlight2Title = pickCustomField("highlight2Title", defaults.highlight2Title);
  const highlight2Desc = pickCustomField("highlight2Desc", defaults.highlight2Desc);
  const highlight3Title = pickCustomField("highlight3Title", defaults.highlight3Title);
  const highlight3Desc = pickCustomField("highlight3Desc", defaults.highlight3Desc);
  const storyTitle = pickCustomField("storyTitle", defaults.storyTitle);
  const storyImageUrl =
    custom.storyImageUrl ||
    custom.storyImg ||
    (!isCrossTemplateDraft ? formData.storyImageUrl : null) ||
    null;
  const storyImg =
    storyImageUrl ||
    defaults.storyImg ||
    customDefaults.defaultStoryImageUrl ||
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=80";
  const storyText1 = pickCustomField("storyText1", defaults.storyText1 || description);
  const storyText2 = pickCustomField("storyText2", defaults.storyText2 || "");
  const testimonialQuote = pickCustomField("testimonialQuote", defaults.testimonialQuote);
  const testimonialImageUrl =
    custom.testimonialImageUrl ||
    custom.testimonialAvatarUrl ||
    (!isCrossTemplateDraft ? formData.testimonialImageUrl : null) ||
    null;
  const testimonialAvatarUrl =
    testimonialImageUrl ||
    defaults.testimonialAvatarUrl ||
    defaults.testimonialImageUrl ||
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80";

  // Multi-page section labels (Template 2 & Template 3)
  const statusBadge = pickCustomField("statusBadge", defaults.statusBadge || "Studio Open");
  const servicesEyebrow = pickCustomField(
    "servicesEyebrow",
    defaults.servicesEyebrow || "OUR EXPERTISE"
  );
  const servicesSectionTitle = pickCustomField(
    "servicesSectionTitle",
    defaults.servicesSectionTitle || "Curated Photography Services"
  );
  const aboutEyebrow = pickCustomField("aboutEyebrow", defaults.aboutEyebrow || "OUR ESSENCE");
  const aboutStory = pickCustomField("aboutStory", defaults.aboutStory || description);
  const aboutBtnText = pickCustomField(
    "aboutBtnText",
    defaults.aboutBtnText || "View Our Services"
  );
  const portfolioBadge = pickCustomField(
    "portfolioBadge",
    defaults.portfolioBadge || "AURA PORTFOLIO"
  );
  const portfolioTitle = pickCustomField(
    "portfolioTitle",
    defaults.portfolioTitle || "Our Photography Services"
  );
  const portfolioSubtitle = pickCustomField(
    "portfolioSubtitle",
    defaults.portfolioSubtitle ||
      "Browse our packages or search to find the ideal setup for your next session."
  );
  const detailBadge = pickCustomField("detailBadge", defaults.detailBadge || "EXCLUSIVE MANDATE");
  const specialties = pickCustomField("specialties", defaults.specialties || "");
  const contactHeadline = pickCustomField("contactHeadline", defaults.contactHeadline || "");
  const contactSubtitle = pickCustomField("contactSubtitle", defaults.contactSubtitle || "");
  const welcomeHeadline = pickCustomField("welcomeHeadline", defaults.welcomeHeadline || "");
  const heroSubtitle = pickCustomField("heroSubtitle", defaults.heroSubtitle || "");
  const galleryEyebrow = pickCustomField("galleryEyebrow", defaults.galleryEyebrow || "VISUAL SHOWCASE");
  const galleryTitle = pickCustomField("galleryTitle", defaults.galleryTitle || "Our Gallery");
  const gallerySubtitle = pickCustomField("gallerySubtitle", defaults.gallerySubtitle || "");
  const faqEyebrow = pickCustomField("faqEyebrow", defaults.faqEyebrow || "COMMON QUESTIONS");
  const faqTitle = pickCustomField("faqTitle", defaults.faqTitle || "Frequently Asked Questions");
  const faqSubtitle = pickCustomField("faqSubtitle", defaults.faqSubtitle || "");
  const contactEyebrow = pickCustomField("contactEyebrow", defaults.contactEyebrow || "CONNECT WITH US");
  const navHomeLabel = pickCustomField("navHomeLabel", defaults.navHomeLabel || "Home");
  const navProductsLabel = pickCustomField("navProductsLabel", defaults.navProductsLabel || "Catalogue");
  const navAboutLabel = pickCustomField("navAboutLabel", defaults.navAboutLabel || "Our Story");
  const navGalleryLabel = pickCustomField("navGalleryLabel", defaults.navGalleryLabel || "Gallery");
  const navFaqsLabel = pickCustomField("navFaqsLabel", defaults.navFaqsLabel || "FAQs");
  const navContactLabel = pickCustomField("navContactLabel", defaults.navContactLabel || "Contact");
  const featuredCtaText = pickCustomField("featuredCtaText", defaults.featuredCtaText || "View All");
  const itemCtaText = pickCustomField("itemCtaText", defaults.itemCtaText || "Order / Enquire");
  const contactAddressLabel = pickCustomField("contactAddressLabel", defaults.contactAddressLabel || "Store Address");
  const contactPhoneLabel = pickCustomField("contactPhoneLabel", defaults.contactPhoneLabel || "Customer Helpline");
  const contactHoursLabel = pickCustomField("contactHoursLabel", defaults.contactHoursLabel || "Business Hours");
  const contactCallLabel = pickCustomField("contactCallLabel", defaults.contactCallLabel || "Call Us");
  const contactWhatsappLabel = pickCustomField("contactWhatsappLabel", defaults.contactWhatsappLabel || "Message on WhatsApp");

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
    storyImages,
    galleryImages,
    faqs,
    products,
    offers,
    social,
    domain,
    subdomain: rawSubdomain,
    // Template Customizations
    templateCustomization: custom,
    statusBadge,
    heroBadge,
    servicesEyebrow,
    servicesSectionTitle,
    aboutEyebrow,
    aboutStory,
    aboutBtnText,
    portfolioBadge,
    portfolioTitle,
    portfolioSubtitle,
    detailBadge,
    specialties,
    contactHeadline,
    contactSubtitle,
    welcomeHeadline,
    heroSubtitle,
    galleryEyebrow,
    galleryTitle,
    gallerySubtitle,
    faqEyebrow,
    faqTitle,
    faqSubtitle,
    contactEyebrow,
    navHomeLabel,
    navProductsLabel,
    navAboutLabel,
    navGalleryLabel,
    navFaqsLabel,
    navContactLabel,
    featuredCtaText,
    itemCtaText,
    contactAddressLabel,
    contactPhoneLabel,
    contactHoursLabel,
    contactCallLabel,
    contactWhatsappLabel,
    heroHeadline,
    heroBtnText,
    highlight1Title,
    highlight1Desc,
    highlight2Title,
    highlight2Desc,
    highlight3Title,
    highlight3Desc,
    storyTitle,
    storyImageUrl,
    storyImg,
    storyImage: storyImg,
    storyText1,
    storyText2,
    testimonialQuote,
    testimonialImageUrl,
    testimonialAvatarUrl,
    testimonialAuthorImg: testimonialAvatarUrl,
    // Aliases for safety
    storyText: storyText1,
    bannerTitle: storyTitle,
    bannerSubtitle: storyText1,
  };
}

function formatPrice(val) {
  if (val === undefined || val === null || val === "") return "₹0";
  const s = String(val).trim();
  if (s.startsWith("₹") || s.startsWith("$")) return s;
  return `₹${s}`;
}
