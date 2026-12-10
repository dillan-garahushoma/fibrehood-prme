// Fibrehood's canonical commercial plan catalogue. All plan consumers derive
// their prices, speeds and labels from this file.

export const PLANS = [
  // ── Home Fibre ───────────────────────────────────────────────────────
  {
    id: "starter-home-connect",
    name: "Starter Home Connect",
    segment: "home",
    provider: "Fibrehood",
    price: 40,
    currency: "USD",
    cycle: "month",
    download: 5,
    upload: 3,
    type: "Fibre to the Home",
    contract: "Month-to-month",
    installation: "Activation from US$65",
    activation: "from US$65",
    usageLabel: "Light usage",
    summary: "1–3 devices · browsing & email",
    features: [
      "Great for 1–3 devices",
      "Smooth browsing & email",
      "SD video streaming",
    ],
    bestFor: ["Light browsing", "Email & social", "1–3 devices"],
    popular: false,
    dev: false,
    displayOrder: 1
  },
  {
    id: "smart-home-connect",
    name: "Smart Home Connect",
    segment: "home",
    provider: "Fibrehood",
    price: 50,
    currency: "USD",
    cycle: "month",
    download: 15,
    upload: 8,
    type: "Fibre to the Home",
    contract: "Month-to-month",
    installation: "Activation from US$65",
    activation: "from US$65",
    usageLabel: "Family usage",
    summary: "4–6 devices · HD streaming",
    features: [
      "Handles 4–6 devices at once",
      "HD streaming on multiple screens",
      "Comfortable for video calls",
    ],
    bestFor: ["Family streaming", "HD video calls", "4–6 devices"],
    popular: true,
    dev: false,
    displayOrder: 2
  },
  {
    id: "pro-home-connect",
    name: "Pro Home Connect",
    segment: "home",
    provider: "Fibrehood",
    price: 65,
    currency: "USD",
    cycle: "month",
    download: 30,
    upload: 15,
    type: "Fibre to the Home",
    contract: "Month-to-month",
    installation: "Activation from US$65",
    activation: "from US$65",
    usageLabel: "Serious home usage",
    summary: "7–10 devices · 4K, gaming, WFH",
    features: [
      "Supports 7–10 devices",
      "4K streaming without buffering",
      "Solid upload for working from home",
    ],
    bestFor: ["Work from home", "4K streaming", "7–10 devices"],
    popular: false,
    dev: false,
    displayOrder: 3
  },
  {
    id: "ultra-home-connect",
    name: "Ultra Home Connect",
    segment: "home",
    provider: "Fibrehood",
    price: 85,
    currency: "USD",
    cycle: "month",
    download: 100,
    upload: 50,
    type: "Fibre to the Home",
    contract: "Month-to-month",
    installation: "Activation from US$65",
    activation: "from US$65",
    usageLabel: "Heavy / connected home",
    summary: "10+ devices · smart home",
    features: [
      "10+ devices with headroom to spare",
      "Heavy streaming & smart home",
      "Strong upload for content creators",
    ],
    bestFor: ["Smart home", "Heavy streaming", "10+ devices"],
    popular: false,
    dev: false,
    displayOrder: 4
  },
  // ── SME Fibre ────────────────────────────────────────────────────────
  {
    id: "micro-business",
    name: "Micro Business",
    segment: "business",
    provider: "Fibrehood",
    price: 75,
    currency: "USD",
    cycle: "month",
    download: 25,
    upload: 25,
    type: "Symmetric Fibre",
    contract: "Month-to-month",
    installation: "US$100 activation fee",
    activation: "US$100",
    usageLabel: "Focused business use",
    summary: "Up to 5 users",
    features: [
      "Ideal for small offices & point-of-sale",
      "Reliable cloud app performance",
      "Room to scale as your team grows",
    ],
    bestFor: ["Small office", "Cloud apps", "Point-of-sale"],
    popular: false,
    dev: false,
    displayOrder: 5
  },
  {
    id: "small-business",
    name: "Small Business",
    segment: "business",
    provider: "Fibrehood",
    price: 125,
    currency: "USD",
    cycle: "month",
    download: 40,
    upload: 40,
    type: "Symmetric Fibre",
    contract: "Month-to-month",
    installation: "US$150 activation fee",
    activation: "US$150",
    usageLabel: "Growing teams",
    summary: "Up to 10 users",
    features: [
      "VoIP and video conferencing ready",
      "Multiple concurrent cloud workloads",
      "Support for growing teams",
    ],
    bestFor: ["Growing team", "VoIP & video", "Cloud workloads"],
    popular: true,
    dev: false,
    displayOrder: 6
  },
  {
    id: "medium-business",
    name: "Medium Business",
    segment: "business",
    provider: "Fibrehood",
    price: 190,
    currency: "USD",
    cycle: "month",
    download: 50,
    upload: 50,
    type: "Symmetric Fibre",
    contract: "Month-to-month",
    installation: "US$250 activation fee",
    activation: "US$250",
    usageLabel: "Demanding operations",
    summary: "Up to 15 users",
    features: [
      "High-demand teams and hosted infrastructure",
      "Flexible capacity options",
      "Priority business support",
    ],
    bestFor: ["Demanding teams", "Hosted infrastructure", "High uptime"],
    popular: false,
    dev: false,
    displayOrder: 7
  },
  {
    id: "enterprise",
    name: "Large Enterprise",
    segment: "enterprise",
    provider: "Fibrehood",
    price: null,
    priceLabel: "Pricing on application",
    currency: "USD",
    cycle: "month",
    download: null,
    upload: null,
    type: "Tailored Fibre",
    contract: "Tailored agreement",
    installation: "Pricing on application",
    activation: "POA",
    usageLabel: "Tailored connectivity",
    features: [
      "Tailored capacity and network design",
      "Dedicated account support",
      "Built around your operational needs",
    ],
    bestFor: ["Large teams", "Custom infrastructure", "Complex sites"],
    popular: false,
    dev: false,
    displayOrder: 8
  }
];

export const ACTIVATION_FEES = { home: 65, microBusiness: 100, smallBusiness: 150, mediumBusiness: 250, enterprise: "POA" };

export const PLAN_CATEGORIES = [
  { id: "home", label: "Home Fibre", blurb: "Everyday connectivity for households." },
  { id: "business", label: "Business Fibre", blurb: "Symmetric connectivity for growing businesses." }
];

/** Group plans by segment. */
export function plansBySegment(segment) {
  return PLANS.filter((p) => p.segment === segment).sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getPlan(id) {
  return PLANS.find((p) => p.id === id);
}

export function formatSpeed(mbps) {
  return mbps >= 1000 ? "1 Gbps" : `${mbps} Mbps`;
}
