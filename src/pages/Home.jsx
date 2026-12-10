import React from "react";
import Hero from "@/components/home/Hero";
import MoreThanInternet from "@/components/home/MoreThanInternet";
import FeaturedPricing from "@/components/home/FeaturedPricing";
import BusinessFibre from "@/components/home/BusinessFibre";
import EnterpriseConnectivity from "@/components/plans/EnterpriseConnectivity";
import HowItWorks from "@/components/home/HowItWorks";
import FibreInstallation from "@/components/home/FibreInstallation";
import { WA_INTENTS } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />
      <MoreThanInternet />
      <FeaturedPricing />
      <BusinessFibre />
      <EnterpriseConnectivity variant="home" ctaHref={WA_INTENTS.enterprise()} />
      <HowItWorks />
      <FibreInstallation />
    </>
  );
}
