export const IMPACT_STATS = [
  { id: "home-passes", value: 5000, suffix: "+", label: "homes reached" },
  { id: "homes-connected", value: 1000, suffix: "+", label: "homes connected" },
  { id: "scope", value: 25000, suffix: "+", label: "homes in our current build" },
];

function ImpactStat({ stat }) {
  return (
    <div className="py-5 sm:py-0">
      <p className="font-heading whitespace-nowrap text-5xl font-bold tabular-nums tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl"
        aria-label={stat.value.toLocaleString() + stat.suffix + " " + stat.label}>
        {stat.value.toLocaleString()}{stat.suffix}
      </p>
      <p className="mt-3 max-w-[20ch] text-sm font-medium leading-snug text-paper/90 sm:text-base">{stat.label}</p>
    </div>
  );
}

export default function OurImpact({ stats = IMPACT_STATS }) {
  return (
    <section aria-labelledby="about-impact-heading" className="overflow-hidden bg-signal-deep text-paper">
      <div className="container-lattice py-12 sm:py-16 lg:py-20">
        <h2 id="about-impact-heading" className="font-heading mb-9 text-2xl font-bold text-loop sm:mb-12 sm:text-3xl">Our impact</h2>
        <div className="grid gap-5 border-y border-paper/20 py-5 sm:grid-cols-3 sm:gap-6 sm:py-7">
          {stats.map((stat) => <ImpactStat key={stat.id} stat={stat} />)}
        </div>
      </div>
    </section>
  );
}
