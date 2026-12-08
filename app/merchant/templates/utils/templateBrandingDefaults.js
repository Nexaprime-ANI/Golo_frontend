/**
 * Real Template Branding & Media Defaults
 * Mirrors the exact real photos and brand styling used inside Template1View..Template6View
 * so Step 2 (Branding & Images) previews the actual template assets.
 */

export const TEMPLATE_BRANDING_DEFAULTS = {
  template1: {
    templateId: "template1",
    bannerUrl:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
    bannerLabel: "Template Hero Banner",
    logoStyle: {
      bg: "#32a1c8",
      ring: "#bae6fd",
      text: "#ffffff",
      initials: "JS",
      label: "Header Emblem",
    },
    businessImages: [
      {
        id: "img-1",
        url: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=600&q=80",
        label: "Product 1 Photo",
        isDefault: true,
      },
      {
        id: "img-2",
        url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
        label: "Product 2 Photo",
        isDefault: true,
      },
      {
        id: "img-3",
        url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
        label: "Product 3 Photo",
        isDefault: true,
      },
      {
        id: "img-4",
        url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80",
        label: "Product 4 Photo",
        isDefault: true,
      },
    ],
    products: [
      {
        id: "prod-1",
        name: "Color Ballpoint Pens",
        description: "Set of 5 smooth ballpoint pens for drawing and everyday writing",
        price: "149",
        imageUrl:
          "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-2",
        name: "Heavy Artist Ribbons",
        description: "Premium artistic ribbons & craft supplies for DIY and gifts",
        price: "120",
        imageUrl:
          "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-3",
        name: "Golden Leaf Pens",
        description: "Traditional luxury pen set with smooth writing nib",
        price: "399",
        imageUrl:
          "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
    ],
    businessInfo: {
      businessName: "Mahalakshmi Chembers",
      category: "Stationery & Gifts",
      businessDescription:
        "Stationery, art supplies and gifts for students, offices and artists. Trusted in Kolhapur since 2012.",
      contactNumber: "+91 98765 43210",
      whatsappNumber: "+91 98765 43210",
      email: "hello@mahalakshmichembers.in",
      workingHours: "Mon - Sat: 10:00 AM - 8:00 PM",
      address: "124 Market Road, Near Bus Stand, Kolhapur",
      location: "Laxmipuri, Kolhapur",
      logoInitials: "MC",
    },
    socialMedia: {
      instagram: "instagram.com/mahalakshmichembers",
      facebook: "facebook.com/mahalakshmichembers",
      youtube: "https://youtube.com/@yourchannel",
      otherLink: "https://www.mahalakshmichembers.in",
      customLinks: [],
    },
    subdomain: "mahalakshmi",
    templateCustomization: {
      heroHeadline: "Jumbo Stationary",
      heroBtnText: "Explore All Our Products",
      highlight1Title: "10,000+ Customers",
      highlight1Desc: "Providing reliable products for your everyday needs.",
      highlight2Title: "Best Quality",
      highlight2Desc: "Find all your stationary needs in one place with best quality.",
      storyTitle: "Where Every Cup Tells a Story",
      storyImageUrl: null,
      defaultStoryImageUrl:
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=80",
      storyText1:
        "Immerse yourself in our collection and discover the joy of creating your best work with Jumbo Stationary. Let us fuel your creativity. Every product we make is crafted with premium quality materials, and a commitment to excellence.",
      storyText2:
        'When you put pen to paper, it gives you peace of mind. Let your ideas flow freely, with a trusted brand behind you, and a world of imagination ahead. Discover why "Jumbo" is a name you can trust, with quality in your hand.',
      testimonialQuote:
        '"Highly recommended stationary store in town. Best quality products, wide selection, and great service. I\'ve found everything I needed for my artwork!"',
      testimonialImageUrl: null,
    },
  },
  template2: {
    templateId: "template2",
    bannerUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    bannerLabel: "Hero Studio Banner",
    logoStyle: {
      bg: "#819973",
      ring: "#d9e4d3",
      text: "#ffffff",
      initials: "AS",
      label: "Header Emblem",
    },
    businessImages: [
      {
        id: "img-1",
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
        label: "Wedding Shoot",
        isDefault: true,
      },
      {
        id: "img-2",
        url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80",
        label: "Birthday Shoot",
        isDefault: true,
      },
      {
        id: "img-3",
        url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
        label: "Outdoor Portrait",
        isDefault: true,
      },
      {
        id: "img-4",
        url: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&q=80",
        label: "Bridal Shoot",
        isDefault: true,
      },
    ],
    products: [
      {
        id: "prod-1",
        name: "Wedding Shoot",
        description: "Full-day cinematic wedding photography with curated album",
        price: "25000",
        imageUrl:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-2",
        name: "Birthday Shoot",
        description: "Vibrant candid and posed photography for birthday celebrations",
        price: "8500",
        imageUrl:
          "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-3",
        name: "Outdoor Portrait",
        description: "Natural-light portrait session with full editorial retouching",
        price: "4999",
        imageUrl:
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-4",
        name: "Bridal Shoot",
        description: "Studio & editorial bridal portraits with lighting & styling support",
        price: "14999",
        imageUrl:
          "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
    ],
    businessInfo: {
      businessName: "Aura Studio",
      category: "Photography & Studio",
      businessDescription:
        "Experience a hand-picked collection where timeless sophistication meets contemporary comfort. Aura Studio is your sanctuary for premium style and breathtaking photography.",
      contactNumber: "+91 98765 43210",
      whatsappNumber: "+91 98765 43210",
      email: "hello@aurastudio.in",
      workingHours: "Mon - Sat: 10:00 AM - 8:00 PM",
      address: "Studio 402, Rajarampuri Main Road, Kolhapur",
      location: "Rajarampuri, Kolhapur",
      logoInitials: "AS",
    },
    socialMedia: {
      instagram: "instagram.com/aurastudio",
      facebook: "facebook.com/aurastudio",
      youtube: "https://youtube.com/@aurastudio",
      otherLink: "https://www.aurastudio.in",
      customLinks: [],
    },
    subdomain: "aurastudio",
    templateCustomization: {
      statusBadge: "Studio Open",
      heroHeadline: "Capturing\nLife's Radiance",
      heroBtnText: "Explore Our Portfolios",
      servicesEyebrow: "OUR EXPERTISE",
      servicesSectionTitle: "Curated Photography Services",
      aboutEyebrow: "OUR ESSENCE",
      storyTitle: "Crafting Timeless Moments Since Inception",
      storyImageUrl: null,
      defaultStoryImageUrl:
        "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=900&q=80",
      storyText1:
        "Experience a hand-picked collection where timeless sophistication meets contemporary comfort. Aura Studio is your sanctuary for premium style and breathtaking photography.",
      highlight1Title: "1,200+",
      highlight1Desc: "Sessions Captured",
      highlight2Title: "15+",
      highlight2Desc: "Studio Awards",
      aboutBtnText: "View Our Services",
      portfolioBadge: "AURA PORTFOLIO",
      portfolioTitle: "Our Photography Services",
      portfolioSubtitle:
        "Browse our packages or search to find the ideal setup for your next session.",
    },
  },
  template3: {
    templateId: "template3",
    bannerUrl:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    bannerLabel: "Hero Property Banner",
    logoStyle: {
      bg: "#a45441",
      ring: "#f3d5ce",
      text: "#ffffff",
      initials: "AE",
      label: "Header Emblem",
    },
    businessImages: [
      {
        id: "img-1",
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        label: "Luxury Villa",
        isDefault: true,
      },
      {
        id: "img-2",
        url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
        label: "City Apartment",
        isDefault: true,
      },
      {
        id: "img-3",
        url: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?auto=format&fit=crop&w=800&q=80",
        label: "Office Space",
        isDefault: true,
      },
      {
        id: "img-4",
        url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80",
        label: "Featured Villa",
        isDefault: true,
      },
    ],
    products: [
      {
        id: "prod-1",
        name: "2 BHK Luxury Apartment",
        description: "Spacious modern apartment with balcony and clubhouse access",
        desc2: "1,350 sq.ft · East Facing · Covered Parking",
        price: "4500000",
        imageUrl:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        isDefault: true,
      },
      {
        id: "prod-2",
        name: "Commercial Office Suite",
        description: "Prime commercial suite ideal for growing teams and offices",
        desc2: "1,800 sq.ft · Grade-A Building · High Footfall",
        price: "6800000",
        imageUrl:
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
        isDefault: true,
      },
      {
        id: "prod-3",
        name: "Prime Gated Plot",
        description: "Verified gated residential plot with clear documentation",
        desc2: "2,400 sq.ft · NA Plot · 40ft Concrete Road",
        price: "1850000",
        imageUrl:
          "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?auto=format&fit=crop&w=800&q=80",
        isDefault: true,
      },
      {
        id: "prod-4",
        name: "4 BHK Signature Villa",
        description: "4 BHK luxury modern villa with landscaped garden and private terrace",
        desc2: "3,600 sq.ft · Private Lawn · RERA Approved",
        price: "12500000",
        imageUrl:
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
    ],
    businessInfo: {
      businessName: "Aura Estates",
      category: "Real Estate & Property",
      businessDescription:
        "Explore our curated collection of luxury villas, modern apartments, and premium estates tailored to your unique lifestyle. Your trusted real estate partner.",
      contactNumber: "+91 98765 01234",
      whatsappNumber: "+91 98765 01234",
      email: "contact@auraestates.in",
      workingHours: "Mon - Sat: 9:30 AM - 7:30 PM",
      address: "742 Tarabai Park, Opposite Residency Club, Kolhapur",
      location: "Tarabai Park, Kolhapur",
      logoInitials: "AE",
    },
    socialMedia: {
      instagram: "instagram.com/auraestates",
      facebook: "facebook.com/auraestates",
      youtube: "https://youtube.com/@auraestates",
      otherLink: "https://www.auraestates.in",
      customLinks: [],
    },
    subdomain: "auraestates",
    templateCustomization: {
      statusBadge: "Enquire",
      heroBadge: "Trusted Real Estate Partner",
      heroHeadline: "Find Your Perfect Home\nwith Aura Estates.",
      heroBtnText: "Explore Properties",
      storyTitle: "What We Offer",
      storyText1:
        "Tailored real estate solutions whether you are purchasing, leasing, or investing.",
      highlight1Title: "Luxury Residential",
      highlight1Desc:
        "Hand-picked villas, townhouses, and waterfront estates matching premium lifestyles.",
      highlight2Title: "Commercial Spaces",
      highlight2Desc:
        "Grade-A office suites and retail showrooms strategically situated in high-footfall areas.",
      highlight3Title: "Property Management",
      highlight3Desc:
        "End-to-end tenant vetting, maintenance handling, and seamless rental management.",
      portfolioBadge: "PORTFOLIO",
      servicesSectionTitle: "Featured Properties",
      portfolioTitle: "Exclusive Properties",
      portfolioSubtitle: "Explore curated residential and commercial listings.",
      aboutEyebrow: "OUR LEGACY",
      aboutStory:
        "With years of regional market expertise, Aura Estates connects families and enterprises to verified properties featuring transparent documentation and end-to-end advisory support.",
      detailBadge: "EXCLUSIVE MANDATE",
    },
  },
  template4: {
    templateId: "template4",
    bannerUrl:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80",
    bannerLabel: "Hero Services Banner",
    logoStyle: {
      bg: "#f5a623",
      ring: "#fde6be",
      text: "#ffffff",
      initials: "CH",
      label: "Header Emblem",
    },
    businessImages: [
      {
        id: "img-1",
        url: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=600&q=80",
        label: "Plumbing Service",
        isDefault: true,
      },
      {
        id: "img-2",
        url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
        label: "Electrical Service",
        isDefault: true,
      },
      {
        id: "img-3",
        url: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=600&q=80",
        label: "AC Repair",
        isDefault: true,
      },
      {
        id: "img-4",
        url: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=800&q=80",
        label: "Team Photo",
        isDefault: true,
      },
    ],
    products: [
      {
        id: "prod-1",
        name: "Plumbing & Leak Fix",
        category: "Plumbing",
        description: "Certified technician visit for taps, pipes, and bathroom fittings",
        desc2: "45-min arrival · 30-day workmanship warranty",
        price: "499",
        imageUrl:
          "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-2",
        name: "Electrical Inspection",
        category: "Electrical",
        description: "Safe wiring, switchboard repair, and appliance diagnostics",
        desc2: "Licensed electrician · Thermal safety check",
        price: "399",
        imageUrl:
          "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-3",
        name: "AC Service & Repair",
        category: "HVAC",
        description: "Complete split/window AC jet cleaning and cooling tune-up",
        desc2: "Includes filter wash & coil inspection",
        price: "699",
        imageUrl:
          "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-4",
        name: "Full Home Deep Cleaning",
        category: "Cleaning",
        description: "Comprehensive sanitisation and eco-friendly scrubbing for living spaces",
        desc2: "Non-toxic agents · Trained 2-person crew",
        price: "1299",
        imageUrl:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
    ],
    businessInfo: {
      businessName: "Clean Home Services",
      category: "Home Maintenance & Repairs",
      businessDescription:
        "Your home, perfectly maintained. From electrical wiring to precision plumbing and handyman tasks, our certified technicians ensure total peace of mind.",
      contactNumber: "+91 98765 43210",
      whatsappNumber: "+91 98765 43210",
      email: "help@cleanhomeservices.in",
      workingHours: "24/7 Emergency Service Available",
      address: "Plot 42, Service Lane, Rajarampuri, Kolhapur",
      location: "Rajarampuri, Kolhapur",
      logoInitials: "CH",
    },
    socialMedia: {
      instagram: "instagram.com/cleanhome",
      facebook: "facebook.com/cleanhome",
      youtube: "https://youtube.com/@cleanhomeservices",
      otherLink: "https://www.cleanhomeservices.in",
      customLinks: [],
    },
    subdomain: "cleanhome",
    templateCustomization: {
      statusBadge: "Book Now",
      heroBadge: "Verified & Insured Pros",
      heroHeadline: "Your Home,\nPerfectly Maintained.",
      heroBtnText: "Explore All Services",
      servicesEyebrow: "WHAT WE DO",
      servicesSectionTitle: "Our Premium Services",
      portfolioBadge: "HOME SERVICES",
      portfolioTitle: "All Repair & Maintenance Services",
      portfolioSubtitle: "Certified technicians ready for on-demand doorstep service.",
      storyImageUrl: null,
      defaultStoryImageUrl:
        "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=800&q=80",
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
    },
  },
  template5: {
    templateId: "template5",
    bannerUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
    bannerLabel: "Hero Cafe Banner",
    logoStyle: {
      bg: "#d4af37",
      ring: "#f4eac5",
      text: "#ffffff",
      initials: "SS",
      label: "Header Emblem",
    },
    businessImages: [
      {
        id: "img-1",
        url: "https://images.unsplash.com/photo-1461023058943-0708ce151ed2?auto=format&fit=crop&w=500&q=80",
        label: "Gallery Photo 1",
        isDefault: true,
      },
      {
        id: "img-2",
        url: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=500&q=80",
        label: "Gallery Photo 2",
        isDefault: true,
      },
      {
        id: "img-3",
        url: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=500&q=80",
        label: "Gallery Photo 3",
        isDefault: true,
      },
      {
        id: "img-4",
        url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80",
        label: "Gallery Photo 4",
        isDefault: true,
      },
    ],
    products: [
      {
        id: "prod-1",
        name: "Single Origin Pour Over",
        description: "Freshly brewed single-origin arabica pour-over coffee",
        desc2: "250 ml · Medium-light roast notes of bergamot",
        tags: ["Signature", "Organic"],
        price: "220",
        imageUrl:
          "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-2",
        name: "Avocado Sourdough Toast",
        description: "Artisanal sourdough topped with smashed avocado & herbs",
        desc2: "Served warm · Cold-pressed olive oil & dukkah",
        tags: ["Best Seller", "Fresh"],
        price: "310",
        imageUrl:
          "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-3",
        name: "Artisan Espresso Roast",
        description: "Rich espresso shot pulled from house-roasted coffee beans",
        desc2: "Double shot · Almond or oat milk option",
        tags: ["House Blend", "Popular"],
        price: "180",
        imageUrl:
          "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
    ],
    businessInfo: {
      businessName: "Sand & Saga Cafe",
      category: "Restaurant & Cafe",
      businessDescription:
        "Where artisanal coffee roasting meets comforting culinary warmth. Sand & Saga Cafe crafts mindful blends, sourdough pastries, and a warm gathering haven.",
      contactNumber: "+91 98230 45678",
      whatsappNumber: "+91 98230 45678",
      email: "hello@sandandsagacafe.in",
      workingHours: "Daily: 8:00 AM - 11:00 PM",
      address: "Shop 14, Heritage Arcade, Rajarampuri, Kolhapur",
      location: "Rajarampuri, Kolhapur",
      logoInitials: "SS",
    },
    socialMedia: {
      instagram: "instagram.com/sandandsaga",
      facebook: "facebook.com/sandandsaga",
      youtube: "https://youtube.com/@sandandsagacafe",
      otherLink: "https://www.sandandsagacafe.in",
      customLinks: [],
    },
    subdomain: "sandandsagacafe",
    templateCustomization: {
      statusBadge: "Dine In / Takeaway",
      heroBadge: "ARTISAN COFFEE & BISTRO",
      heroHeadline: "Sand & Saga Cafe",
      heroBtnText: "View Full Menu",
      servicesEyebrow: "SEASONAL SELECTIONS",
      servicesSectionTitle: "Menu Highlights",
      portfolioBadge: "FRESH SIPS & EATS",
      portfolioTitle: "Artisanal Menu",
      portfolioSubtitle: "Small-batch brews, warm bakes, and seasonal kitchen plates.",
      welcomeHeadline: "Welcome to Sand & Saga Cafe",
      storyTitle: "Our Culinary Heritage",
      storyImageUrl: null,
      defaultStoryImageUrl:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
      aboutStory:
        "Sand & Saga Cafe began with a simple idea: great coffee and comforting fresh bakes shouldn't be complicated. Every single pour and freshly baked loaf reflects our devotion to quality, warmth, and the community.",
      aboutBtnText: "Explore Our Menu",
      contactHeadline: "Locations & Service Hours",
      contactSubtitle: "We're always brewing fresh cups for our community.",
    },
  },
  template6: {
    templateId: "template6",
    bannerUrl:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
    bannerLabel: "Hero Bakery Banner",
    logoStyle: {
      bg: "#d4a329",
      ring: "#f5e6bf",
      text: "#ffffff",
      initials: "SB",
      label: "Header Emblem",
    },
    businessImages: [
      {
        id: "img-1",
        url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80",
        label: "Gallery Photo 1",
        isDefault: true,
      },
      {
        id: "img-2",
        url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80",
        label: "Gallery Photo 2",
        isDefault: true,
      },
      {
        id: "img-3",
        url: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=700&q=80",
        label: "Gallery Photo 3",
        isDefault: true,
      },
      {
        id: "img-4",
        url: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=700&q=80",
        label: "Gallery Photo 4",
        isDefault: true,
      },
    ],
    products: [
      {
        id: "prod-1",
        name: "Citrus Zest Brioche",
        description: "Golden buttery brioche loaf infused with fresh orange zest and organic vanilla glaze",
        desc2: "450g Loaf · Vegetarian · Baked fresh at 7 AM",
        tags: ["Best Seller", "Citrus"],
        price: "180",
        imageUrl:
          "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-2",
        name: "Belgian Chocolate Truffle",
        description: "Rich layered Belgian chocolate cake with dark ganache glaze",
        desc2: "500g / 1kg · Eggless option available on pre-order",
        tags: ["Chocolate", "Signature"],
        price: "750",
        imageUrl:
          "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
      {
        id: "prod-3",
        name: "Heritage Country Sourdough",
        description: "Naturally leavened crusty sourdough made with stoneground whole wheat",
        desc2: "500g Boule · 36-hour natural fermentation · Vegan",
        tags: ["Sourdough", "Vegan"],
        price: "190",
        imageUrl:
          "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80",
        isDefault: true,
      },
    ],
    businessInfo: {
      businessName: "Sand & Saga Bakery",
      category: "Bakery & Confectionery",
      businessDescription:
        "Handcrafted daily using stone-ground heritage flours and natural sourdough starters. Sand & Saga Bakery brings warmth, nostalgia, and pure craftsmanship to every loaf.",
      contactNumber: "+91 99001 23456",
      whatsappNumber: "+91 99001 23456",
      email: "hello@sandandsagabakery.in",
      workingHours: "Tue - Sun: 7:00 AM - 9:00 PM",
      address: "45 Bakery Hill, Tarabai Park, Kolhapur",
      location: "Tarabai Park, Kolhapur",
      logoInitials: "SB",
    },
    socialMedia: {
      instagram: "instagram.com/sandandsagabakery",
      facebook: "facebook.com/sandandsagabakery",
      youtube: "https://youtube.com/@sandandsagabakery",
      otherLink: "https://www.sandandsagabakery.in",
      customLinks: [],
    },
    subdomain: "sandandsagabakery",
    storyImages: [
      {
        id: "story-1",
        url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80",
        label: "Our Craft 1",
        isDefault: true,
      },
      {
        id: "story-2",
        url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80",
        label: "Our Craft 2",
        isDefault: true,
      },
      {
        id: "story-3",
        url: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=700&q=80",
        label: "Our Craft 3",
        isDefault: true,
      },
      {
        id: "story-4",
        url: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=700&q=80",
        label: "Our Craft 4",
        isDefault: true,
      },
    ],
    galleryImages: [
      {
        id: "gal-1",
        url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80",
        label: "Golden Croissants",
        isDefault: true,
      },
      {
        id: "gal-2",
        url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80",
        label: "Berry Fruit Cake",
        isDefault: true,
      },
      {
        id: "gal-3",
        url: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=700&q=80",
        label: "Meringue Tart",
        isDefault: true,
      },
      {
        id: "gal-4",
        url: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=700&q=80",
        label: "Crispy Butter Biscuits",
        isDefault: true,
      },
      {
        id: "gal-5",
        url: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=700&q=80",
        label: "Glazed Hazelnut Eclairs",
        isDefault: true,
      },
      {
        id: "gal-6",
        url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=80",
        label: "Swirl Cookies",
        isDefault: true,
      },
    ],
    faqs: [
      {
        id: "faq-1",
        question: "What products do you offer?",
        answer:
          "We offer an exquisite variety of artisanal breads, handcrafted croissants, eclairs, seasonal fruit tarts, cookies, and made-from-scratch pastries baked fresh daily.",
      },
      {
        id: "faq-2",
        question: "Are your products baked fresh every day?",
        answer:
          "Yes! Every item is prepared and baked fresh every single morning by our pastry team using 100% natural heritage flours and pure European butter. We never serve day-old bakes.",
      },
      {
        id: "faq-3",
        question: "Do you cater for custom celebration cakes and events?",
        answer:
          "Yes! We design bespoke celebration cakes, dessert tables, and party catering platters with 48 hours advance notice.",
      },
      {
        id: "faq-4",
        question: "Can I place an order for home delivery or pickup?",
        answer:
          "Absolutely. You can order online directly or reach us by phone / WhatsApp for convenient store pickup and fast doorstep delivery.",
      },
    ],
    templateCustomization: {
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
      storyImageUrl: null,
      defaultStoryImageUrl:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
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
    },
  },
};

export const LEGACY_DRAFT_KEY = "mini_website_form_draft_v1";

export function getTemplateDraftStorageKey(templateId = "template1") {
  const safeId = String(templateId || "template1").replace(/[^a-z0-9_-]/gi, "");
  return `mini_website_form_draft_${safeId || "template1"}_v2`;
}

export function loadTemplateDraft(templateId = "template1") {
  if (typeof window === "undefined") return null;
  const activeId = String(templateId || "template1");
  try {
    const raw = localStorage.getItem(getTemplateDraftStorageKey(activeId));
    if (raw) {
      return JSON.parse(raw);
    }
    const legacyRaw = localStorage.getItem(LEGACY_DRAFT_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      const ownerId = legacyParsed?._templateId || "template1";
      if (ownerId === activeId) {
        return legacyParsed;
      }
    }
  } catch (err) {
    console.warn("Failed reading template draft:", err);
  }
  return null;
}

export function saveTemplateDraft(templateId = "template1", data) {
  if (typeof window === "undefined" || !data) return;
  const activeId = String(templateId || "template1");
  try {
    localStorage.setItem(
      getTemplateDraftStorageKey(activeId),
      JSON.stringify({ ...data, _templateId: activeId })
    );
  } catch (err) {
    console.warn("Failed saving template draft:", err);
  }
}

export function getTemplateBrandingDefaults(templateId = "template1") {
  return TEMPLATE_BRANDING_DEFAULTS[templateId] || TEMPLATE_BRANDING_DEFAULTS.template1;
}

export function getTemplateCustomizationDefaults(templateId = "template1") {
  const entry = getTemplateBrandingDefaults(templateId);
  return { ...(entry.templateCustomization || {}) };
}

export function getTemplateFormDefaults(templateId = "template1") {
  const entry = getTemplateBrandingDefaults(templateId);
  const info = entry.businessInfo || TEMPLATE_BRANDING_DEFAULTS.template1.businessInfo;
  const social = entry.socialMedia || TEMPLATE_BRANDING_DEFAULTS.template1.socialMedia;
  const custom = entry.templateCustomization || {};

  return {
    _templateId: templateId,
    businessName: info.businessName || "",
    category: info.category || "Stationery & Gifts",
    businessDescription: info.businessDescription || "",
    contactNumber: info.contactNumber || "+91 98765 43210",
    whatsappNumber: info.whatsappNumber || "+91 98765 43210",
    email: info.email || "",
    workingHours: info.workingHours || "Mon - Sat: 10:00 AM - 8:00 PM",
    address: info.address || "",
    location: info.location || "",
    logoUrl: null,
    logoCleared: false,
    logoInitials: info.logoInitials || entry.logoStyle?.initials || "AB",
    bannerUrl: null,
    bannerCleared: false,
    businessImages: entry.businessImages.map((img) => ({ ...img })),
    ...(Array.isArray(entry.storyImages)
      ? { storyImages: entry.storyImages.map((img) => ({ ...img })) }
      : {}),
    ...(Array.isArray(entry.galleryImages)
      ? { galleryImages: entry.galleryImages.map((img) => ({ ...img })) }
      : {}),
    ...(Array.isArray(entry.faqs)
      ? { faqs: entry.faqs.map((f) => ({ ...f })) }
      : {}),
    otherImages: [],
    socialMedia: {
      instagram: social.instagram || "",
      facebook: social.facebook || "",
      youtube: social.youtube || "",
      otherLink: social.otherLink || "",
      customLinks: [...(social.customLinks || [])],
    },
    products: entry.products.map((p) => ({ ...p })),
    templateCustomization: { ...custom },
    domainType: "subdomain",
    subdomain: entry.subdomain || "store",
    customDomain: "",
  };
}

function isUntouchedDefaultProductList(existingProducts, currentTemplateId) {
  if (!Array.isArray(existingProducts) || existingProducts.length === 0) return true;
  if (!existingProducts.every((p) => p?.isDefault)) return false;

  // Check whether the list matches any OTHER template's untouched defaults
  const otherDefaultNames = new Set();
  Object.entries(TEMPLATE_BRANDING_DEFAULTS).forEach(([id, cfg]) => {
    if (id !== currentTemplateId && Array.isArray(cfg.products)) {
      cfg.products.forEach((p) => {
        if (p?.name) otherDefaultNames.add(p.name);
      });
    }
  });

  const currentDefaultNames = new Set(
    (getTemplateBrandingDefaults(currentTemplateId).products || []).map((p) => p.name)
  );

  return existingProducts.some(
    (p) => p?.name && otherDefaultNames.has(p.name) && !currentDefaultNames.has(p.name)
  );
}

export function resolveBusinessImagesForTemplate(templateId = "template1", existingImages) {
  const defaults = getTemplateBrandingDefaults(templateId).businessImages;
  if (!Array.isArray(existingImages) || existingImages.length === 0) {
    return defaults.map((item) => ({ ...item }));
  }

  // Detect legacy placeholder items (stationery-1..4 with empty url) or untouched defaults from another template
  const hasLegacyPlaceholder = existingImages.some(
    (img) => !img?.url && typeof img?.type === "string" && img.type.startsWith("stationery-")
  );
  const hasAnyCustom = existingImages.some((img) => img?.isCustom || (img?.url && !img?.isDefault));
  const hasRemovedStoryDefault =
    templateId === "template1" &&
    existingImages.some((img) => img?.isDefault && img?.label === "Our Story Photo");

  if ((hasLegacyPlaceholder || hasRemovedStoryDefault) && !hasAnyCustom) {
    return defaults.map((item) => ({ ...item }));
  }

  if (!hasAnyCustom && existingImages.every((img) => img?.isDefault)) {
    return defaults.map((item) => ({ ...item }));
  }

  return existingImages.map((img, idx) => {
    const fallback = defaults[idx];
    if (!img?.url && fallback) {
      return { ...fallback, id: img?.id || fallback.id };
    }
    return {
      ...img,
      label: img?.label || fallback?.label || `Business Photo ${idx + 1}`,
    };
  });
}

export function resolveProductsForTemplate(templateId = "template1", existingProducts) {
  const defaults = getTemplateBrandingDefaults(templateId).products;
  if (!Array.isArray(existingProducts) || existingProducts.length === 0) {
    return defaults.map((item) => ({ ...item }));
  }

  // If the stored products are untouched defaults from another template, switch cleanly to this template's defaults
  if (isUntouchedDefaultProductList(existingProducts, templateId)) {
    return defaults.map((item) => ({ ...item }));
  }

  const hasAnyCustom = existingProducts.some(
    (p) => p?.isCustom || (p?.imageUrl && !p?.isDefault)
  );
  if (!hasAnyCustom && existingProducts.every((p) => p?.isDefault || !p?.imageUrl)) {
    return defaults.map((item, idx) => {
      const prev = existingProducts[idx];
      return {
        ...item,
        name: prev?.name || item.name,
        category: prev?.category || item.category || "",
        description: prev?.description || item.description,
        desc2: prev?.desc2 || item.desc2 || "",
        tags: prev?.tags || item.tags || undefined,
        price: prev?.price ?? item.price,
      };
    });
  }

  return existingProducts.map((p, idx) => {
    const fallback = defaults[idx] || defaults[0];
    return {
      ...p,
      imageUrl: p?.imageUrl || fallback?.imageUrl || null,
    };
  });
}
