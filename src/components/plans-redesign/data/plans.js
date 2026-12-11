import { SITE } from '@/data/site';
import { ACTIVATION_FEES, PLANS as CANONICAL_PLANS } from '@/data/plans';

export const ACTIVATION = {
  home: ACTIVATION_FEES.home,
  businessFrom: ACTIVATION_FEES.microBusiness,
  businessTo: ACTIVATION_FEES.mediumBusiness,
  enterprise: ACTIVATION_FEES.enterprise,
};

export const ROUTER_SCOPE = 'every home fibre plan';

// Real Fibrehood WhatsApp number from site config
export const WHATSAPP_NUMBER = SITE?.whatsapp || '263784416605';

export const MAX_COMPARE = 3;

export const PLAN_ID_MAP = {
  'starter-home-connect': 'starter-home-connect',
  'smart-home-connect': 'smart-home-connect',
  'pro-home-connect': 'pro-home-connect',
  'ultra-home-connect': 'ultra-home-connect',
  'micro-business': 'micro-business',
  'small-business': 'small-business',
  'medium-business': 'medium-business',
};

// The preview is an adapter only; commercial plan data lives in data/plans.js.
export const PLANS = CANONICAL_PLANS
  .filter((plan) => plan.segment === 'home' || plan.segment === 'business')
  .map((plan) => ({
    id: plan.id,
    audience: plan.segment,
    name: plan.name,
    tagline: plan.usageLabel,
    down: plan.download,
    up: plan.upload,
    symmetric: plan.segment === 'business',
    price: plan.price,
    popular: plan.popular,
    tone: plan.displayOrder % 3 === 0 ? 'sky' : 'cream',
    features: plan.features,
  }));
