import React from "react";
import { ArrowRight, Building2, Check } from "lucide-react";
import { PlanCard } from "@/components/plans/PlanCard";
import { plansBySegment } from "@/data/plans";
import { WA_INTENTS } from "@/data/site";

const BENEFITS = ["Business-grade support", "No lock-in", "Scales as you grow"];
const BUSINESS_PLANS = plansBySegment("business");

export default function BusinessFibre() {
  return (
    <section className="bg-fog pt-12 pb-16 sm:pt-14 sm:pb-20">
      <div className="container-lattice">
        <header className="mx-auto max-w-3xl text-center">
          <span className="eyebrow justify-center">
            <span className="h-px w-6 bg-loop" />
            Business fibre
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-signal sm:text-4xl">Fibre for your business</h2>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-ink-soft">
            {BENEFITS.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check aria-hidden="true" className="h-4 w-4 text-signal" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </header>

        <div className="mx-auto mt-9 grid max-w-6xl items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} compact fillOnEnter />
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={WA_INTENTS.connect()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-signal-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loop"
          >
            Talk to our business team <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-line bg-paper px-5 py-4 shadow-[0_14px_34px_-26px_rgba(7,34,72,0.35)] sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="flex items-center gap-3 text-base text-signal sm:text-lg">
            <Building2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span><strong>Large enterprise</strong><span className="text-ink-soft"> · dedicated, multi-site connectivity</span></span>
          </p>
          <a href={WA_INTENTS.enterprise()} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-signal underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal sm:justify-end">
            Talk to our solutions team <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
