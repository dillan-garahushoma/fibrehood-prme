import { useReducedMotion } from "framer-motion";
import { GOLD, useInView, useCountUp } from "./aboutHooks";

export const IMPACT_STATS = [
  { id: "home-passes", value: 5000, suffix: "+", label: "homes reached" },
  { id: "homes-connected", value: 1000, suffix: "+", label: "homes connected" },
  { id: "scope", value: 25000, suffix: "+", label: "homes in our current build" },
];

function ImpactStat({ stat }) {
  const [ref, inView] = useInView(0.2);
  const reduced = useReducedMotion();
  const count = useCountUp(stat.value, inView && !reduced);
  return (
    <div ref={ref} className="py-5 sm:py-0">
      <p className="font-heading whitespace-nowrap text-5xl font-bold tabular-nums tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl"
        aria-label={stat.value.toLocaleString() + stat.suffix + " " + stat.label}>
        {(reduced ? stat.value : count).toLocaleString()}{stat.suffix}
      </p>
      <p className="mt-3 max-w-[20ch] text-sm font-medium leading-snug text-paper/90 sm:text-base">{stat.label}</p>
    </div>
  );
}

export default function OurImpact({ stats = IMPACT_STATS }) {
  return (
    <section aria-labelledby="about-impact-heading" className="overflow-hidden bg-signal-deep text-paper">
      <div className="container-lattice py-16 sm:py-20 lg:py-24">
        <h2 id="about-impact-heading" className="font-heading mb-9 text-2xl font-bold text-loop sm:mb-12 sm:text-3xl">Our impact</h2>
        <div className="grid gap-5 border-y border-paper/20 py-7 sm:grid-cols-3 sm:gap-8 sm:py-9">
          {stats.map((stat) => <ImpactStat key={stat.id} stat={stat} />)}
        </div>
      </div>
      <div className="relative isolate min-h-64 overflow-hidden sm:min-h-72">
        <img src="/images/about/connectivity-banner.jpg" alt="A student studies on a laptop in their neighbourhood"
          width="1800" height="1000" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-signal-deep/95 via-signal-deep/80 to-signal-deep/35" aria-hidden="true" />
        <div className="container-lattice flex min-h-64 items-center py-12 sm:min-h-72 sm:py-16">
          <p className="max-w-4xl font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-paper sm:text-3xl lg:text-4xl">
            It&apos;s not about megabits.{" "}<span style={{ color: GOLD }}>It&apos;s about what people do with them.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
