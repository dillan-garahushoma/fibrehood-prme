import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, Check } from "lucide-react";
import { PlanCard } from "@/components/plans/PlanCard";
import { PLANS } from "@/data/plans";

const HOME_PLANS = PLANS.filter((plan) => plan.segment === "home");
const INCLUSIONS = ["Unlimited data", "Free installation", "Router included", "No lock-in"];

export default function FeaturedPricing() {
  return (
    <section className="bg-paper pt-16 pb-12 sm:pt-20 sm:pb-14">
      <div className="container-lattice">
        <header className="mx-auto max-w-3xl text-center">
          <span className="eyebrow justify-center">
            <span className="h-px w-6 bg-loop" />
            Home fibre
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-signal sm:text-4xl">Choose your plan</h2>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-ink-soft">
            {INCLUSIONS.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check aria-hidden="true" className="h-4 w-4 text-signal" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </header>

        <div className="mt-9 grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {HOME_PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} compact fillOnEnter />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/coverage"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-loop px-6 py-3 text-sm font-bold text-on-yellow-button shadow-[0_8px_20px_-10px_rgba(7,34,72,0.45)] transition hover:bg-loop-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            Check coverage at your address <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-9 flex flex-col gap-4 rounded-2xl border border-line bg-paper p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="flex items-center gap-3 text-base text-signal sm:text-lg">
            <BriefcaseBusiness className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span><strong>Business fibre</strong><span className="text-ink-soft"> · symmetric speeds from US$75/month</span></span>
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-1 sm:justify-end">
            <Link to="/plans#business" className="inline-flex min-h-11 items-center gap-2 font-semibold text-signal underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
              View business plans <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/plans" className="inline-flex min-h-11 items-center gap-2 font-semibold text-signal underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
              Compare all plans <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
