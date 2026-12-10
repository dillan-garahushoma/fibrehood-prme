const VALUES = [
  { id: "affordability", title: "Affordability", description: "Priced for every household" },
  { id: "inclusivity", title: "Inclusivity", description: "Low-income communities first" },
  { id: "reliability", title: "Reliability", description: "A connection you can count on" },
];

export default function WhatWeStandFor() {
  return (
    <section aria-labelledby="about-values-heading" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-lattice">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <h2 id="about-values-heading" className="font-heading max-w-[10ch] text-balance text-3xl font-bold leading-tight tracking-[-0.03em] text-signal sm:text-4xl">What we stand for</h2>
          <dl className="divide-y divide-signal/15 border-y border-signal/15">
            {VALUES.map((value) => (
              <div key={value.id} className="grid gap-2 py-5 sm:grid-cols-[0.8fr_1.2fr] sm:items-baseline sm:gap-8 sm:py-6">
                <dt className="font-heading text-xl font-bold tracking-[-0.02em] text-signal sm:text-2xl">{value.title}</dt>
                <dd className="text-base leading-relaxed text-ink-soft">{value.description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <blockquote className="mx-auto mt-16 max-w-4xl text-center font-heading text-2xl font-semibold leading-snug tracking-[-0.025em] text-signal sm:mt-20 sm:text-3xl lg:text-4xl">
          &ldquo;We&apos;re not here to sell you a connection. We&apos;re here to make sure yours works &mdash; for everything you rely on it for.&rdquo;
        </blockquote>
      </div>
    </section>
  );
}
