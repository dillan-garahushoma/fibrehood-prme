import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function AboutCTA() {
  return (
    <section aria-labelledby="about-cta-heading" className="bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-lattice text-center">
        <h2 id="about-cta-heading" className="font-heading mx-auto max-w-4xl text-balance text-3xl font-bold leading-tight tracking-[-0.03em] text-signal sm:text-4xl lg:text-5xl">Your neighbourhood. Your connection. Your Fibrehood.</h2>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link to="/coverage" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-loop px-6 py-3 text-sm font-bold text-signal transition-[background-color,transform] hover:bg-loop-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-signal active:translate-y-px sm:px-7">Check coverage <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link to="/plans" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-signal/25 bg-transparent px-6 py-3 text-sm font-semibold text-signal transition-[background-color,border-color,transform] hover:border-signal hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-signal active:translate-y-px sm:px-7">View fibre plans <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
