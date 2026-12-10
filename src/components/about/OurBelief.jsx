import { useState } from "react";

const BELIEFS = [
  { id: "jobs", title: "Jobs", description: "Find and do work online" },
  { id: "education", title: "Education", description: "Learn from home" },
  { id: "potential", title: "Potential", description: "Show the world what you can do" },
  { id: "business", title: "Business", description: "Sell beyond your street" },
];

export default function OurBelief() {
  const [active, setActive] = useState("education");
  return (
    <section aria-labelledby="about-belief-heading" className="bg-signal-deep py-16 text-paper sm:py-20 lg:py-24">
      <div className="container-lattice">
        <h2 id="about-belief-heading" className="font-heading mb-10 text-balance text-3xl font-bold leading-tight tracking-[-0.03em] text-paper sm:mb-12 sm:text-4xl lg:text-5xl">Access is possibility</h2>
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <div className="relative min-h-60 overflow-hidden rounded-xl bg-signal sm:min-h-80 lg:min-h-96">
            <img src="/images/about/our-belief.jpg" alt="A student using a laptop to study in their neighbourhood" width="1200" height="900" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4" aria-label="Ways internet access opens possibilities">
            {BELIEFS.map((belief) => {
              const selected = active === belief.id;
              return (
                <button key={belief.id} type="button" aria-pressed={selected} onClick={() => setActive(belief.id)}
                  className={selected
                    ? "flex min-h-28 flex-col justify-center rounded-xl border border-loop bg-loop px-5 py-5 text-left text-signal shadow-[0_16px_34px_-26px_rgba(255,204,0,0.8)] transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-loop active:translate-y-0 sm:min-h-36 sm:px-6"
                    : "flex min-h-28 flex-col justify-center rounded-xl border border-paper/20 bg-white/[0.05] px-5 py-5 text-left text-paper transition duration-200 hover:-translate-y-0.5 hover:border-paper/45 hover:bg-white/[0.1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-loop active:translate-y-0 sm:min-h-36 sm:px-6"}>
                  <span className="font-heading text-xl font-bold leading-tight tracking-tight sm:text-2xl">{belief.title}</span>
                  <span className={selected ? "mt-2 text-sm font-medium leading-relaxed text-signal sm:text-base" : "mt-2 text-sm leading-relaxed text-paper/90 sm:text-base"}>{belief.description}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export { BELIEFS, OurBelief };
