import React from "react";

export function PlansHero() {
  return (
    <section className="bg-signal-deep text-paper">
      <div className="container-lattice flex min-h-[18rem] items-center py-14 sm:min-h-[21rem] sm:py-20">
        <div className="max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-loop">Fibre Connect</p>
          <h1 className="mt-4 max-w-4xl font-heading text-4xl font-extrabold leading-[1.04] tracking-tight text-paper sm:text-5xl lg:text-6xl">
            Fibre plans for every home and business
          </h1>
        </div>
      </div>
    </section>
  );
}

export default PlansHero;
