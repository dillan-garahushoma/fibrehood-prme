import React from "react";
import { Reveal } from "@/components/common/Reveal";

const INCLUSIONS = ["Free installation", "One-time activation from US$65", "Wi-Fi router included"];

export function WhatYouGet() {
  return (
    <section className="bg-paper py-14 sm:py-16">
      <div className="container-lattice">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-signal sm:text-4xl">What you get</h2>
        </Reveal>
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {INCLUSIONS.map((item, index) => (
            <Reveal key={item} delay={index * 0.05}>
              <div className="flex min-h-24 items-center gap-4 border-t-2 border-loop px-2 py-5">
                <h3 className="font-heading text-lg font-semibold text-signal">{item}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatYouGet;
