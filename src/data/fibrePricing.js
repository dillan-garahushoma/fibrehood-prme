import { PLANS } from "@/data/plans";

const HOME_FEATURES = ["Unlimited data", "Free installation*", "Wi-Fi router included*", "Month-to-month"];

const ACCENT_BY_ID = {
  "starter-home-connect": "gold",
  "smart-home-connect": "gold",
  "pro-home-connect": "green",
  "ultra-home-connect": "blue",
  "micro-business": "navy",
  "small-business": "navy",
  "medium-business": "navy",
};

// Presentation adapter for the legacy carousel. Prices and speeds remain
// canonical in data/plans.js.
export const FIBRE_PRICING = PLANS
  .filter((plan) => plan.segment === "home" || plan.segment === "business")
  .map((plan) => ({
    id: plan.id,
    category: plan.segment === "home" ? "home" : "sme",
    planName: plan.name.replace(" Home Connect", "").replace(" Business", ""),
    planSubtitle: plan.segment === "home" ? "Home Connect" : "Business Fibre",
    speed: plan.download,
    speedUnit: "Mbps",
    price: plan.price,
    currency: "US$",
    billingPeriod: "month",
    badge: plan.popular ? "Most Popular" : null,
    idealFor: plan.bestFor.join(" · "),
    features: plan.segment === "home" ? HOME_FEATURES : plan.features,
    accent: ACCENT_BY_ID[plan.id] || "navy",
    featured: plan.popular,
    ctaText: "Check availability",
    ctaUrl: "/coverage",
  }));

export const PRICING_CATEGORIES = [
  { id: "home", label: "Home Fibre" },
  { id: "sme", label: "Business Fibre" },
];

export function pricingByCategory(category) {
  return FIBRE_PRICING.filter((plan) => plan.category === category);
}

export const ACCENTS = {
  gold: { hex: "#E6B400", soft: "rgba(230,180,0,0.12)", glow: "rgba(230,180,0,0.35)" },
  green: { hex: "#0E9F6E", soft: "rgba(14,159,110,0.10)", glow: "rgba(14,159,110,0.22)" },
  blue: { hex: "#2563EB", soft: "rgba(37,99,235,0.10)", glow: "rgba(37,99,235,0.22)" },
  navy: { hex: "#072248", soft: "rgba(7,34,72,0.08)", glow: "rgba(7,34,72,0.18)" },
};
