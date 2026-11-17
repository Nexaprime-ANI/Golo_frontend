/**
 * Mock Authentication Configuration and Data Store
 *
 * This module provides configurable mock authentication for frontend development
 * without requiring the NestJS backend to be running.
 *
 * Requirements:
 * - USE_MOCK_AUTH flag to toggle mock vs backend authentication.
 * - Bypasses backend login, register, logout, and profile endpoints when active.
 * - Supports both "merchant" and "user" roles with persistent session handling.
 * - Preserves all original backend integration paths when disabled.
 */

// ============================================================================
// CONFIGURATION FLAG
// ============================================================================
// Set to true to bypass backend authentication for frontend development/review.
// Set to false to restore normal backend API authentication.
// Can also be controlled via NEXT_PUBLIC_USE_MOCK_AUTH environment variable.
export const USE_MOCK_AUTH =
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_USE_MOCK_AUTH !== undefined
    ? process.env.NEXT_PUBLIC_USE_MOCK_AUTH === "true" || process.env.NEXT_PUBLIC_USE_MOCK_AUTH === "1"
    : true;

// ============================================================================
// MOCK USERS DATA
// ============================================================================

export const MOCK_MERCHANT_USER = {
  id: "usr_mock_merchant_001",
  _id: "usr_mock_merchant_001",
  name: "Rajesh Kumar",
  email: "merchant@ajubaju.com",
  accountType: "merchant",
  role: "merchant",
  phone: "+91 9876543210",
  contactNumber: "+91 9876543210",
  shopName: "AjuBaju Central Store",
  storeName: "AjuBaju Central Store",
  storeEmail: "merchant@ajubaju.com",
  storeLocation: "123 MG Road, Indiranagar, Bengaluru, Karnataka",
  storeLocationLatitude: 12.9716,
  storeLocationLongitude: 77.5946,
  storeCategory: "Food & Restaurants",
  storeSubCategory: "Bakery & Cafe",
  businessType: "Retail",
  yearsInBusiness: 5,
  businessDescription: "Premium local retail store offering curated everyday essentials and artisanal goods.",
  profilePhoto: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=300&q=80",
  shopPhoto: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
  isVerified: true,
  status: "ACTIVE",
  subscription: {
    planId: "Premium",
    status: "ACTIVE",
    validUntil: "2027-12-31T23:59:59.000Z",
  },
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-11-14T00:00:00.000Z",
};

export const MOCK_MERCHANT_PROFILE = {
  ...MOCK_MERCHANT_USER,
  rating: 4.8,
  totalReviews: 128,
  activeProducts: 45,
  activeOffers: 6,
  walletBalance: 15450,
};

export const MOCK_REGULAR_USER = {
  id: "usr_mock_customer_002",
  _id: "usr_mock_customer_002",
  name: "Alex Morgan",
  email: "user@ajubaju.com",
  accountType: "user",
  role: "user",
  phone: "+91 9812345678",
  profilePhoto: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80",
  isVerified: true,
  status: "ACTIVE",
  createdAt: "2026-02-15T00:00:00.000Z",
  updatedAt: "2026-11-14T00:00:00.000Z",
};

// ============================================================================
// HELPER FUNCTIONS FOR MOCK AUTH
// ============================================================================

/**
 * Generate a dynamic mock user based on email and account type.
 */
export function buildMockUser(email = "", accountType = "user", overrides = {}) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const isMerchant =
    accountType === "merchant" ||
    normalizedEmail.includes("merchant") ||
    normalizedEmail.includes("store");

  const baseUser = isMerchant ? { ...MOCK_MERCHANT_USER } : { ...MOCK_REGULAR_USER };

  // Derive human-readable name from email if not already specified
  let derivedName = baseUser.name;
  if (normalizedEmail && normalizedEmail !== baseUser.email) {
    const usernamePart = normalizedEmail.split("@")[0].replace(/[._-]/g, " ");
    derivedName = usernamePart
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }

  return {
    ...baseUser,
    id: `usr_mock_${isMerchant ? "merchant" : "user"}_${Date.now().toString(36)}`,
    _id: `usr_mock_${isMerchant ? "merchant" : "user"}_${Date.now().toString(36)}`,
    name: overrides.name || derivedName,
    email: normalizedEmail || baseUser.email,
    accountType: isMerchant ? "merchant" : "user",
    role: isMerchant ? "merchant" : "user",
    ...overrides,
  };
}

/**
 * Build mock auth response payload matching backend shape:
 * { success: true, data: { user, accessToken, refreshToken } }
 */
export function getMockAuthResponse(email = "", accountType = "user", overrides = {}) {
  const mockUser = buildMockUser(email, accountType, overrides);
  const timestamp = Date.now();
  const accessToken = `mock_jwt_access_token_${timestamp}`;
  const refreshToken = `mock_jwt_refresh_token_${timestamp}`;

  return {
    success: true,
    message: "Mock authentication successful",
    data: {
      user: mockUser,
      accessToken,
      refreshToken,
    },
  };
}

/**
 * Retrieve active mock user profile from localStorage or fallback to default.
 */
export function getActiveMockProfile() {
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("user");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === "object") {
          return { success: true, data: parsed };
        }
      }
    } catch (err) {
      console.warn("Failed reading mock user from localStorage:", err);
    }
  }
  return { success: true, data: MOCK_MERCHANT_USER };
}

/**
 * Retrieve active mock merchant profile for merchant dashboard/products.
 */
export function getActiveMockMerchantProfile() {
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("user");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === "object") {
          return {
            success: true,
            data: {
              ...MOCK_MERCHANT_PROFILE,
              ...parsed,
            },
          };
        }
      }
    } catch (err) {
      console.warn("Failed reading mock merchant user from localStorage:", err);
    }
  }
  return { success: true, data: MOCK_MERCHANT_PROFILE };
}

/**
 * Update active mock profile in localStorage.
 */
export function updateActiveMockProfile(updates = {}) {
  let current = MOCK_MERCHANT_USER;
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("user");
      if (stored) {
        current = JSON.parse(stored);
      }
    } catch {}

    const merged = { ...current, ...updates, updatedAt: new Date().toISOString() };
    try {
      localStorage.setItem("user", JSON.stringify(merged));
    } catch {}
    return { success: true, data: merged };
  }
  return { success: true, data: { ...current, ...updates } };
}

