// Centralized site configuration for Fibrehood.
export const SITE = {
  name: "Fibrehood",
  tagline: "Potential Lives Everywhere",
  whatsapp: "263784416605",
  phone: "+263 784 416 605",
  email: "support@fibrehood.co.zw",
  region: "Zimbabwe",
  hours: "Mon–Sun, 8am–8pm",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/p/Fibrehood-61557568381061/" },
    // TODO: client to provide X and Instagram profile URLs; keep them hidden until supplied.
    { label: "X", href: null },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/fibrehood" },
    { label: "Instagram", href: null }
  ],
  legal: {
    entity: "Fibrehood",
    jurisdiction: null
  }
};

export const NAV_LINKS = [
  { label: "Service Plans", to: "/plans" },
  { label: "Coverage", to: "/coverage" },
  { label: "About", to: "/about" },
  { label: "Partner With Us", to: "/partners" },
  { label: "Support", to: "/faq" },
  { label: "Contact", to: "/contact" }
];

/** Build a prefilled WhatsApp deep link with a contextual message. */
export function whatsappLink(message = "I'd like to get connected to Fibrehood.") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Common contextual WhatsApp intents. */
export const WA_INTENTS = {
  connect: () => whatsappLink("I'd like to get connected to Fibrehood."),
  plan: (planName) => whatsappLink(`I'm interested in the ${planName} fibre package. Can you help me check availability and get connected?`),
  coverage: (address) => whatsappLink(`I checked my address (${address}) on the Fibrehood site. Can you confirm availability and next steps?`),
  nearCoverage: (address) => whatsappLink(`I'd like to register my interest for fibre at ${address} and be notified when my area goes live.`),
  notCovered: (address) => whatsappLink(`Fibrehood isn't showing coverage at ${address} yet. I'd like to be kept informed about future rollouts here.`),
  support: () => whatsappLink("Hi Fibrehood, I need some support with my connection."),
  partner: () => whatsappLink("Hi Fibrehood, I'd like to explore a partnership — bringing fibre to my estate / development / community."),
  enterprise: () => whatsappLink("Hi Fibrehood, I'd like to speak to your solutions team about enterprise connectivity.")
};
