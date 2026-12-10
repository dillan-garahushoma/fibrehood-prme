import { BriefcaseBusiness, GraduationCap, Star, Store } from "lucide-react";

export const BELIEFS = [
  { id: "jobs", title: "Jobs", description: "Find and do work online", icon: BriefcaseBusiness },
  { id: "education", title: "Education", description: "Learn from home", icon: GraduationCap },
  { id: "potential", title: "Potential", description: "Show the world what you can do", icon: Star },
  { id: "business", title: "Business", description: "Sell beyond your street", icon: Store },
];
export const BELIEF_ITEMS = BELIEFS;

export default function OurBelief() {
  return (
    <section aria-labelledby="about-belief-heading" className="bg-signal-deep py-14 text-paper sm:py-16 lg:py-24">
      <div className="container-lattice">
        <h2 id="about-belief-heading" className="font-heading mx-auto max-w-[20ch] text-center text-balance text-3xl font-bold leading-tight tracking-[-0.03em] text-paper sm:text-4xl lg:text-5xl">
          Access is possibility
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" aria-label="Ways internet access opens possibilities">
          {BELIEFS.map((belief) => {
            const Icon = belief.icon;
            return (
              <article key={belief.id} className="flex min-h-[180px] flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.055] px-3 py-5 text-center sm:px-4">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-loop text-signal">
                  <Icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
                </span>
                <h3 className="font-heading text-base font-bold leading-tight text-paper sm:text-lg">{belief.title}</h3>
                <p className="mt-1 max-w-[25ch] text-xs leading-relaxed text-paper/90 sm:text-sm">{belief.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export { OurBelief };
