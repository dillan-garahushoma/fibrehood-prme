export default function AboutStory() {
  return (
    <section aria-labelledby="about-story-heading" className="bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-lattice grid items-center gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:gap-16">
        <div className="relative aspect-[1.2/0.9] overflow-hidden rounded-xl bg-fog">
          <img src="/images/community-coverage.jpg" alt="A neighbourhood connected by Fibrehood's local fibre network"
            width="1600" height="900" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="max-w-2xl">
          <h2 id="about-story-heading" className="font-heading text-balance text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-signal sm:text-4xl lg:text-[2.75rem]">
            Potential is everywhere. Access isn&apos;t.
          </h2>
          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-ink-soft sm:text-lg">
            In low-income communities, potential and talent are abundant, but affordable internet isn&apos;t. We&apos;re here to open up the possibilities.
          </p>
        </div>
      </div>
    </section>
  );
}
