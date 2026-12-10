import { Coins, Users, ShieldCheck } from "lucide-react";
import { Reveal } from "./aboutHooks";

export const VALUES = [
  { id: "affordability", icon: Coins, accent: "navy", title: "Affordability", description: "Quality internet that fits more lives." },
  { id: "inclusivity", icon: Users, accent: "gold", title: "Inclusivity", description: "Everyone connected. No one left behind." },
  { id: "reliability", icon: ShieldCheck, accent: "navy", title: "Reliability", description: "A connection you can count on." },
];

export function ValueCard({ value, delay = 0 }) {
  return (
    <Reveal delay={delay} className="group grid gap-2 border-t border-signal/15 py-5 transition-colors duration-300 hover:border-loop sm:grid-cols-[0.8fr_1.2fr] sm:items-baseline sm:gap-8">
      <h3 className="font-heading text-xl font-bold tracking-tight text-signal sm:text-2xl">
        {value.title}
      </h3>
      <p className="max-w-lg text-sm leading-relaxed text-ink-soft sm:text-base">{value.description}</p>
    </Reveal>
  );
}

export default function WhatWeStandFor({ values = VALUES }) {
  return (
    <section className="bg-paper px-6 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <h2 className="max-w-lg font-heading text-3xl font-bold leading-tight tracking-tight text-signal sm:text-4xl">
            What We Stand For
          </h2>
          <p className="mt-5 max-w-sm text-lg font-semibold leading-relaxed text-signal">Three things we&apos;ll never compromise on</p>
          <p className="mt-2 max-w-sm text-base leading-relaxed text-ink-soft">A fairer, more connected future for everyone.</p>
        </Reveal>

        <div>
          {values.map((value, i) => (
            <ValueCard key={value.id} value={value} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

export { WhatWeStandFor };
