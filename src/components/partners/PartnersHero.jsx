import { ArrowRight } from "lucide-react";
import { SplitHero } from "@/components/common/SplitHero";

export function PartnersHero() {
  return <SplitHero
    image="/images/partners-hero.png"
    alt="Technicians installing fibre infrastructure for a community"
    eyebrow="Partner with Fibrehood"
    title="Fibre for your community at no cost to you"
    subtitle="For residents' associations, developers and property managers."
  >
    <a href="#partner-enquiry" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-loop px-6 text-sm font-bold text-signal transition hover:bg-loop/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loop">Start a conversation<ArrowRight className="h-4 w-4" /></a>
  </SplitHero>;
}

export default PartnersHero;
