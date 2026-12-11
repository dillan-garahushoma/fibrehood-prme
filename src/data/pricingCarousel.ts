import { PLANS } from "./plans";
import { IMAGES } from "./images";

export type PricingAccent = "gold" | "green" | "blue";

/** A semantic service-plan shape shared by the Fibrehood pricing-card system. */
export interface PricingCarouselPlan {
  id: string;
  segment: "home" | "sme";
  planName: string;
  speedMbps: number;
  monthlyPrice: number;
  description: string;
  features: readonly string[];
  accent: PricingAccent;
  featured?: boolean;
  activationFee?: number;
  backgroundImage: string;
  ctaUrl: string;
}

const HOME_INCLUSIONS = [
  "Unlimited data",
  "FREE installation*",
  "Wi-Fi router included*",
  "Month-to-month",
] as const;

const carouselPlan = (plan: (typeof PLANS)[number], accent: PricingAccent, backgroundImage: string): PricingCarouselPlan => ({
  id: plan.id,
  segment: plan.segment === "home" ? "home" : "sme",
  planName: plan.name,
  speedMbps: plan.download,
  monthlyPrice: plan.price,
  description: plan.usageLabel,
  features: HOME_INCLUSIONS,
  accent,
  featured: plan.popular,
  activationFee: Number.parseInt(plan.activation.replace(/\D/g, ""), 10),
  backgroundImage,
  ctaUrl: "/coverage",
});

export const HOME_PRICING_CAROUSEL_PLANS: readonly PricingCarouselPlan[] = PLANS
  .filter((plan) => plan.segment === "home")
  .map((plan, index) => carouselPlan(plan, (["gold", "gold", "green", "blue"] as PricingAccent[])[index], [IMAGES.fibreGlass, IMAGES.lightTrails, IMAGES.fibreConstellation, IMAGES.networkOrb][index]));

// Kept separate from the home carousel so the same card system can be used for SME plans.
export const SME_PRICING_PLANS: readonly PricingCarouselPlan[] = PLANS
  .filter((plan) => plan.segment === "business")
  .map((plan, index) => carouselPlan(plan, (["gold", "green", "blue"] as PricingAccent[])[index], [IMAGES.routerNode, IMAGES.fibreConstellation, IMAGES.networkOrb][index]));
