import { Wifi, Wrench, Gauge, House, Headphones } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";

const BENEFITS = [
  { icon: Wifi, title: "Zero-cost infrastructure" },
  { icon: Wrench, title: "Minimal disruption" },
  { icon: Gauge, title: "Future-ready speeds" },
  { icon: House, title: "Higher property value" },
  { icon: Headphones, title: "Ongoing local support" },
];

export function PartnerPillars() {
  return <section className="bg-paper py-16 sm:py-20">
    <div className="container-lattice">
      <Reveal><h2 className="font-heading text-3xl font-bold tracking-tight text-signal sm:text-4xl">What every partner gets</h2></Reveal>
      <div className="mt-9 grid gap-6 border-y border-line py-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
        {BENEFITS.map(({ icon: Icon, title }, index) => <Reveal key={title} delay={index * 0.04}>
          <div className="flex items-center gap-4 lg:min-h-28 lg:flex-col lg:items-start lg:justify-center lg:px-5 lg:first:pl-0 lg:last:pr-0 lg:border-r lg:border-line lg:last:border-r-0">
            <Icon className="h-6 w-6 shrink-0 text-signal" strokeWidth={1.8} aria-hidden="true" />
            <h3 className="max-w-[16ch] font-heading text-base font-semibold leading-snug text-signal">{title}</h3>
          </div>
        </Reveal>)}
      </div>
    </div>
  </section>;
}

export default PartnerPillars;
