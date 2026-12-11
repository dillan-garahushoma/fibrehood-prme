import React from "react";
import { Reveal } from "@/components/common/Reveal";
import { SectionLabel } from "@/components/common/SectionLabel";

export function RouterSection() {
  return (
    <section className="overflow-hidden bg-paper pt-8 pb-16 md:pt-10 md:pb-24">
      <div className="container-lattice">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* Visual column */}
          <Reveal className="relative">
            <div className="mx-auto grid aspect-square w-full max-w-md place-items-center rounded-2xl bg-fog p-8 sm:aspect-[4/3] lg:max-w-none">
              <img src="/images/fibrehood-router.png" alt="Wi-Fi router supplied with a Fibrehood home plan" loading="lazy" className="h-full max-h-80 w-full object-contain" />
            </div>
          </Reveal>

          {/* Copy column */}
          <Reveal delay={0.1}>
            <SectionLabel>Included with your plan</SectionLabel>
            <h2 className="mt-4 max-w-xl font-heading text-3xl font-bold tracking-tighter text-signal sm:text-4xl">
              Your Fibrehood router, ready to connect your home.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft">
              A free-to-use Wi-Fi router comes with every plan. It stays Fibrehood&apos;s property, and it&apos;s yours to use while you&apos;re connected.
            </p>
          </Reveal>

        </div>
      </div>
    </section>
  );
}

export default RouterSection;
