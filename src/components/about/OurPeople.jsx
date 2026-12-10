import { GOLD, Reveal } from "./aboutHooks";

export default function OurPeople() {
  return (
    <section className="px-6 py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-0.5 w-8" style={{ backgroundColor: GOLD }} aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Our People</span>
          </div>
          <h2 className="mb-4 font-heading text-3xl font-bold leading-[1.15] tracking-tighter text-signal sm:text-4xl lg:text-[2.75rem]">
            A team that builds possibilities
          </h2>
          <p className="mb-12 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-500">
            Our people are the driving force behind Fibrehood — engineers, technicians,
            customer champions and business enablers working together to connect
            communities and change lives.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
          <Reveal delay={0.08} className="overflow-hidden rounded-2xl">
            <img src="/images/about/our-people.jpg" alt="Fibrehood team members meeting in the community" loading="lazy" className="h-full min-h-[300px] max-h-[480px] w-full object-cover" />
          </Reveal>

          <div className="flex flex-col justify-center py-3 lg:pl-4">
            <Reveal delay={0.12}>
              <p className="font-heading text-2xl font-bold leading-tight text-signal sm:text-3xl">People behind the connection</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
                From network planning and installation to customer support, real people help make each step clearer.
              </p>
              <div className="mt-8 grid gap-7 border-t border-line pt-7 sm:grid-cols-2 sm:gap-8">
                <div>
                  <p className="font-heading text-4xl font-bold tracking-tight text-signal sm:text-5xl">100+</p>
                  <p className="mt-2 max-w-[20ch] text-sm font-medium leading-relaxed text-ink-soft">years combined fibre network experience</p>
                </div>
                <div className="sm:border-l sm:border-line sm:pl-7">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">Gold Winner</p>
                  <p className="mt-2 text-base font-semibold leading-snug text-signal">Outstanding Tech-Savvy Company</p>
                  <p className="mt-1 text-sm text-ink-soft">Zimbabwe CEO’s Network 2025</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export { OurPeople };
