import { Coins, ShieldCheck, UsersRound } from "lucide-react";

export const VALUES = [
  { id: "affordability", icon: Coins, title: "Affordability", description: "Priced for every household." },
  { id: "inclusivity", icon: UsersRound, title: "Inclusivity", description: "Low-income communities first." },
  { id: "reliability", icon: ShieldCheck, title: "Reliability", description: "A connection you can count on." },
];

export function ValueCard({ value }) {
  const Icon = value.icon;
  return (
    <article className="flex min-h-[150px] flex-col items-center justify-center rounded-xl border border-signal/10 bg-white px-5 py-6 text-center">
      <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-fog text-signal">
        <Icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
      </span>
      <h3 className="font-heading text-lg font-bold tracking-[-0.02em] text-signal sm:text-xl">{value.title}</h3>
      <p className="mt-1 max-w-[28ch] text-sm leading-relaxed text-ink-soft">{value.description}</p>
    </article>
  );
}

export default function WhatWeStandFor({ values = VALUES }) {
  return (
    <section aria-labelledby="about-values-heading" className="bg-paper py-14 sm:py-16 lg:py-20">
      <div className="container-lattice">
        <h2 id="about-values-heading" className="font-heading mx-auto max-w-[16ch] text-center text-balance text-3xl font-bold leading-tight tracking-[-0.03em] text-signal sm:text-4xl">
          What we stand for
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {values.map((value) => <ValueCard key={value.id} value={value} />)}
        </div>
        <div className="mx-auto mt-8 max-w-4xl">
          <span aria-hidden="true" className="block text-center font-heading text-3xl font-bold leading-none text-loop">&ldquo;</span>
          <blockquote className="mt-2 text-center font-heading text-xl font-semibold leading-snug tracking-[-0.025em] text-signal sm:text-2xl">
            We&apos;re not here to sell you a connection. We&apos;re here to make sure yours works &mdash; for everything you rely on it for.
          </blockquote>
        </div>
      </div>
    </section>
  );
}
