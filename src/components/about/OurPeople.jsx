import { Award, Star } from "lucide-react";

export default function OurPeople() {
  return (
    <section aria-labelledby="about-people-heading" className="bg-paper py-14 sm:py-16 lg:py-20">
      <div className="container-lattice grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div className="order-2 lg:order-1">
          <h2 id="about-people-heading" className="font-heading mb-6 max-w-none text-balance text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-signal sm:text-4xl">
            A team that builds possibilities
          </h2>
          <div className="grid gap-3">
            <article className="flex min-h-[76px] items-center gap-4 rounded-xl border border-signal/5 bg-white px-4 py-3 sm:px-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-loop/20 text-signal">
                <Star aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </span>
              <div>
                <p className="font-heading text-lg font-bold tracking-[-0.02em] text-signal">100+ years</p>
                <p className="text-sm leading-relaxed text-ink-soft">combined fibre network experience</p>
              </div>
            </article>
            <article className="flex min-h-[76px] items-center gap-4 rounded-xl border border-signal/5 bg-white px-4 py-3 sm:px-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-loop/20 text-signal">
                <Award aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </span>
              <div>
                <p className="font-heading text-lg font-bold tracking-[-0.02em] text-signal">Gold Winner</p>
                <p className="text-sm leading-relaxed text-ink-soft">Outstanding Tech-Savvy Company, Zimbabwe CEO&apos;s Network 2025</p>
              </div>
            </article>
          </div>
        </div>
        <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-xl bg-fog lg:order-2">
          <img src="/images/about/our-people.jpg" alt="Fibrehood team members meeting in the community" width="1600" height="1200" loading="lazy" className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
