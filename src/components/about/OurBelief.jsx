import { useState } from "react";
import { SectionLabel } from "@/components/common/SectionLabel";
import { Reveal } from "./aboutHooks";

export const BELIEF_ITEMS = [
  "students",
  "entrepreneurs",
  "families",
  "communities",
  "new ideas",
  "a brighter tomorrow",
];

export default function OurBelief() {
  const [activeBelief, setActiveBelief] = useState("education");
  const beliefs = ["Jobs", "Education", "Potential", "Business"];
  return (
    <section className="bg-signal-deep py-16 text-paper lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch lg:gap-12">
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl shadow-[0_26px_54px_-30px_rgba(0,0,0,0.7)] lg:min-h-[500px]">
            <img src="/images/about/our-belief.jpg" alt="A student using a laptop in a Zimbabwean neighbourhood" loading="lazy" className="h-full w-full object-cover" />
          </div>

          <div className="flex flex-col justify-center py-4 lg:py-8">
            <Reveal>
              <SectionLabel tone="light">Our Belief</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                className="mt-5 max-w-xl font-heading text-3xl font-bold leading-[1.08] tracking-tight text-paper sm:text-4xl lg:text-5xl"
              >
                Access is more than a connection.{" "}
                <span className="text-loop">It is possibility</span>
              </h2>
            </Reveal>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/80">
              For {BELIEF_ITEMS.join(", ")}. Infrastructure changes what people can do.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-3" aria-label="What connectivity supports">
              {beliefs.map((belief) => {
                const selected = activeBelief.toLowerCase() === belief.toLowerCase();
                return (
                  <button
                    key={belief}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveBelief(belief.toLowerCase())}
                    className={`min-h-20 rounded-xl border px-5 py-4 text-left text-lg font-semibold transition-[background-color,color,border-color,transform] duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-loop active:translate-y-0 sm:min-h-24 sm:px-6 sm:text-xl ${selected ? "border-loop bg-loop text-signal shadow-[0_14px_28px_-18px_rgba(255,204,0,0.6)]" : "border-paper/20 bg-white/[0.04] text-paper hover:border-paper/45 hover:bg-white/[0.09]"}`}
                  >
                    {belief}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { OurBelief };
