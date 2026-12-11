export default function AboutHero() {
  return (
    <section className="overflow-hidden bg-signal-deep text-paper" aria-labelledby="about-hero-title">
      <div className="container-lattice grid items-center gap-12 py-16 sm:py-20 lg:min-h-[38rem] lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:py-24">
        <div className="max-w-2xl">
          <h1 id="about-hero-title" className="font-heading max-w-[15ch] text-balance text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-paper sm:text-5xl lg:text-6xl">
            <span className="sr-only">We exist to unlock opportunities and Potential Lives Everywhere</span>
            <span aria-hidden="true" className="text-paper">
              We exist to unlock opportunities and Potential Lives Everywhere
            </span>
          </h1>
          <p className="mt-5 max-w-[34ch] text-base font-medium leading-relaxed text-paper/90 sm:text-lg">
            Affordable fibre for low-income communities.
          </p>
        </div>
        <div className="relative aspect-[1.08/1] w-full overflow-hidden rounded-xl border border-paper/10 shadow-[0_28px_64px_-38px_rgba(0,0,0,0.8)] lg:aspect-[1.15/1]">
          <img src="/images/about-hero.png" alt="Fibrehood team members sharing a laptop with people in their community"
            width="1600" height="1200" className="h-full w-full object-cover object-center" />
        </div>
      </div>
    </section>
  );
}
