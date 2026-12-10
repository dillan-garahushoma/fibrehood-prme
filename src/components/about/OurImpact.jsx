import { useReducedMotion } from "framer-motion";
import { GOLD, useInView, useCountUp, Reveal } from "./aboutHooks";

export const IMPACT_STATS = [
  { id: "home-passes", value: 5000, suffix: "+", label: "Homes reached" },
  { id: "homes-connected", value: 1000, suffix: "+", label: "Homes connected" },
  { id: "scope", value: 25000, suffix: "+", label: "Homes in current build" },
];

export function ImpactStatItem({ stat }) {
  const [ref, isInView] = useInView(0.1);
  const reduceMotion = useReducedMotion();
  const count = useCountUp(stat.value, isInView && !reduceMotion);

  return (
    <div
      ref={ref}
      className="px-2 py-6 sm:px-8 sm:py-0"
    >
      <p className="font-heading text-5xl font-bold tracking-[-0.035em] text-loop sm:text-6xl" aria-label={`${stat.value.toLocaleString()}${stat.suffix} ${stat.label}`}>
        {(reduceMotion ? stat.value : count).toLocaleString()}{stat.suffix}
      </p>
      <p className="mt-3 max-w-[14ch] text-sm font-semibold leading-snug text-paper/85 sm:text-base">{stat.label}</p>
    </div>
  );
}

export default function OurImpact({ stats = IMPACT_STATS }) {
  return (
    <section className="bg-signal px-6 py-20 text-paper sm:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="mb-3 text-3xl font-extrabold text-paper sm:text-4xl">
            Our Impact
          </h2>
          <span
            className="mb-10 block h-1 w-12 rounded-full"
            style={{ backgroundColor: GOLD }}
            aria-hidden="true"
          />
        </Reveal>

        <div className="flex flex-col divide-y divide-paper/20 lg:flex-row lg:divide-x lg:divide-y-0">
          {stats.map((stat, i) => (
            <div key={stat.id} className="flex-1">
              <Reveal delay={i * 0.1}>
                <ImpactStatItem stat={stat} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
