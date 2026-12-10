import { Award, Star } from "lucide-react";

export default function OurPeople() {
  return (
    <section aria-labelledby="about-people-heading" className="bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-lattice grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <h2 id="about-people-heading" className="font-heading mb-8 max-w-[13ch] text-balance text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-signal sm:text-4xl lg:text-[2.75rem]">A team that builds possibilities</h2>
          <div className="divide-y divide-signal/15 border-y border-signal/15">
            <div className="flex items-center gap-4 py-5 sm:py-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-loop-soft text-signal"><Star aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} /></span>
              <div><p className="font-heading text-xl font-bold tracking-tight text-signal sm:text-2xl">100+ years</p><p className="mt-1 text-sm leading-relaxed text-ink-soft sm:text-base">combined fibre network experience</p></div>
            </div>
            <div className="flex items-center gap-4 py-5 sm:py-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-loop-soft text-signal"><Award aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} /></span>
              <div><p className="font-heading text-xl font-bold tracking-tight text-signal sm:text-2xl">Gold Winner</p><p className="mt-1 text-sm font-semibold leading-relaxed text-signal sm:text-base">Outstanding Tech-Savvy Company</p><p className="text-sm leading-relaxed text-ink-soft sm:text-base">Zimbabwe CEO&apos;s Network 2025</p></div>
            </div>
          </div>
        </div>
        <div className="relative order-1 aspect-[1.08/0.9] overflow-hidden rounded-xl bg-fog lg:order-2">
          <img src="/images/about/our-people.jpg" alt="Fibrehood team members meeting in the community" width="1600" height="1200" loading="lazy" className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
