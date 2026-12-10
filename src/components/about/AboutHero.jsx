import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Image } from "@/components/ui/image";

const NORTH_STAR_WORDS = ["Potential", "Possibility", "Opportunity"];

export default function AboutHero() {
  const [wordIndex, setWordIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const interval = window.setInterval(() => setWordIndex((index) => (index + 1) % NORTH_STAR_WORDS.length), 3600);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <section className="relative isolate overflow-hidden bg-signal-deep text-paper" aria-labelledby="about-hero-title">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src="/images/about-hero.png" alt="" fittingType="fill" className="h-full w-full object-cover object-[62%_center]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,24,51,0.97)_0%,rgba(5,24,51,0.87)_38%,rgba(5,24,51,0.3)_77%,rgba(5,24,51,0.1)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-signal-deep/50 to-transparent" />
      </div>
      <div className="container-lattice relative flex min-h-[68svh] items-center py-28 sm:min-h-[72svh] sm:py-32 lg:min-h-[78svh] lg:py-36">
        <div className="max-w-3xl">
          <h1 id="about-hero-title" className="font-heading text-5xl font-bold leading-[0.98] tracking-[-0.035em] text-paper sm:text-6xl lg:text-7xl">
            <span className="sr-only">Potential Lives Everywhere</span>
            <span aria-hidden="true" className="block">
              <span className="inline-grid align-top">
                <span className="invisible col-start-1 row-start-1">Possibility</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={NORTH_STAR_WORDS[wordIndex]}
                    className="col-start-1 row-start-1 text-loop"
                    initial={reduceMotion ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8, filter: "blur(3px)" }}
                    transition={{ duration: reduceMotion ? 0 : 0.48, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {NORTH_STAR_WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="mt-2 block">Lives Everywhere</span>
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg font-semibold leading-relaxed text-paper sm:text-xl">
            We exist to unlock opportunities and potential.
          </p>
          <p className="mt-2 max-w-lg text-base leading-relaxed text-paper/85 sm:text-lg">
            Connectivity for marginalised communities.
          </p>
        </div>
      </div>
    </section>
  );
}
