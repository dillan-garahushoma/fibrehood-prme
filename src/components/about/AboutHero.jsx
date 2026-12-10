import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const WORDS = ["Potential", "Possibility", "Opportunity"];

export default function AboutHero() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced !== false) return undefined;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % WORDS.length), 3600);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <section className="overflow-hidden bg-signal-deep text-paper" aria-labelledby="about-hero-title">
      <div className="container-lattice grid items-center gap-12 py-16 sm:py-20 lg:min-h-[38rem] lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:py-24">
        <div className="max-w-2xl">
          <h1 id="about-hero-title" className="font-heading max-w-[13ch] text-balance text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-paper sm:text-5xl lg:text-6xl">
            We exist to unlock opportunities and potential
          </h1>
          <p className="mt-7 font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-loop sm:text-3xl">
            <span className="sr-only">Potential Lives Everywhere</span>
            <span aria-hidden="true">
              <span className="inline-grid whitespace-nowrap align-baseline">
                {WORDS.map((word) => <span key={word} className="invisible col-start-1 row-start-1">{word}</span>)}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={WORDS[index]} className="col-start-1 row-start-1"
                    initial={reduced ? false : { opacity: 0, y: 8, filter: "blur(3px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={reduced ? undefined : { opacity: 0, y: -6, filter: "blur(2px)" }}
                    transition={{ duration: reduced ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] }}>
                    {WORDS[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="mt-1 block">Lives Everywhere</span>
            </span>
          </p>
          <p className="mt-5 max-w-[34ch] text-base font-medium leading-relaxed text-paper/90 sm:text-lg">
            Affordable fibre for low-income communities.
          </p>
        </div>
        <div className="relative aspect-[1.08/1] w-full overflow-hidden rounded-xl border border-paper/10 shadow-[0_28px_64px_-38px_rgba(0,0,0,0.8)] lg:aspect-[1.15/1]">
          <img src="/images/about-hero.png" alt="Fibrehood team members sharing a laptop with people in their community"
            width="1600" height="1200" fetchPriority="high" className="h-full w-full object-cover object-center" />
        </div>
      </div>
    </section>
  );
}
