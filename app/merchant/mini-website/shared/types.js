/**
 * @typedef {Object} MerchantFormState
 * @property {string} businessName
 * @property {string} businessCategory
 * @property {string} businessDescription
 * @property {string} contactNumber
 * @property {string} whatsappNumber
 * @property {string} email
 * @property {string} workingHours
 * @property {string} address
 * @property {string} location
 * @property {string} [businessLogo]
 * @property {string} [bannerImage]
 * @property {string[]} [businessImages]
 * @property {Object} [socialLinks]
 * @property {Array<{id: string, name: string, price: string|number, description?: string, image?: string}>} [products]
 * @property {Array<{id: string, title: string, validity: string, description?: string, image?: string}>} [offers]
 * @property {"ajubaju" | "custom"} domainType
 * @property {string} subdomain
 * @property {string} [customDomain]
 */

/**
 * @typedef {Object} PaymentRecord
 * @property {string} orderId
 * @property {string} transactionId
 * @property {string} utrNumber
 * @property {string} amount
 * @property {string} date
 * @property {"UPI Instant" | "Credit / Debit Card" | "Net Banking"} paymentMode
 * @property {"PAYMENT_PENDING" | "PAYMENT_AUTHORIZING" | "PAYMENT_FAILED" | "PAYMENT_SUCCESSFUL"} status
 * @property {string} [failureReason]
 * @property {string} [failureCode]
 */

/**
 * @typedef {Object} BuildJobStatus
 * @property {string} jobId
 * @property {number} progressPercent
 * @property {number} syncedItems
 * @property {number} totalItems
 * @property {"COMPLETED" | "SYNCING" | "QUEUED"} step1Status
 * @property {"COMPLETED" | "SYNCING" | "QUEUED"} step2Status
 * @property {"COMPLETED" | "SYNCING" | "QUEUED"} step3Status
 * @property {"COMPLETED" | "SYNCING" | "QUEUED"} step4Status
 * @property {string} assignedSpecialist
 */

export const STORAGE_KEYS = {
  DRAFT_PREFIX: "mini_website_form_draft_",
  LEGACY_DRAFT: "mini_website_form_draft_v1",
  SELECTED_TEMPLATE: "selected_template",
  SELECTED_TEMPLATE_ID: "selected_template_id",
  STAGE1_PAYMENT: "mini_website_payment_record_v1",
  STAGE2_PAYMENT: "mini_website_final_settlement_record_v1",
  FORM_LOCKED: "mini_website_form_locked",
  DEPLOYMENT_STATUS: "mini_website_deployment_status_v1",
};

export const DEFAULT_MERCHANT_DATA = {
  businessName: "Mahalakshmi Chembers",
  businessCategory: "Stationery & Gifts",
  businessDescription:
    "Stationery, art supplies and gifts for students, offices and artists. Trusted in Kolhapur since 2012.",
  contactNumber: "+91 98765 43210",
  whatsappNumber: "+91 98765 43210",
  email: "hello@mahalakshmichembers.in",
  workingHours: "Mon - Sat: 10:00 AM - 8:00 PM",
  address: "124 Market Road, Near Bus Stand, Kolhapur",
  location: "Laxmipuri, Kolhapur",
  subdomain: "mahalakshmi",
  domainType: "ajubaju",
  templateCustomization: {
    heroHeadline: "Jumbo Stationary",
    heroBtnText: "Explore All Our Products",
    highlight1Title: "10,000+ Customers",
    highlight1Desc: "Providing reliable products for your everyday needs.",
    highlight2Title: "Best Quality",
    highlight2Desc: "Find all your stationary needs in one place with best quality.",
    storyTitle: "Where Every Cup Tells a Story",
    storyText1:
      "Immerse yourself in our collection and discover the joy of creating your best work with Jumbo Stationary. Let us fuel your creativity. Every product we make is crafted with premium quality materials, and a commitment to excellence.",
    storyText2:
      'When you put pen to paper, it gives you peace of mind. Let your ideas flow freely, with a trusted brand behind you, and a world of imagination ahead. Discover why "Jumbo" is a name you can trust, with quality in your hand.',
    testimonialQuote:
      '"Highly recommended stationary store in town. Best quality products, wide selection, and great service. I\'ve found everything I needed for my artwork!"',
  },
  products: [
    { id: "1", name: "Pencil Cup Set", price: 149, description: "Desk pencil cup with 6 colour pencils" },
    { id: "2", name: "Premium Notebook", price: 120, description: "A5 hardbound, 200 ruled pages" },
    { id: "3", name: "Watercolour Palette", price: 399, description: "24-colour set with brush" },
    { id: "4", name: "Book Stack Set", price: 499, description: "Curated classic reading collection" },
    { id: "5", name: "Colour Pencil Pack", price: 180, description: "Assorted shading pencil tin" },
    { id: "6", name: "Sketch Pad A4", price: 220, description: "180 gsm heavyweight cartridge paper" },
  ],
  offers: [
    { id: "1", title: "Festival Sale", validity: "Valid till 15 Nov 2026", description: "Flat 20% off on notebooks and art supplies" },
    { id: "2", title: "Independence Sale", validity: "Valid till 31 Dec 2026", description: "Buy 2 get 1 free on all pens and pencils" },
  ],
};
