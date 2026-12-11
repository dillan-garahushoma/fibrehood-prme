import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { PlansHero } from "@/components/plans/PlansHero";
import { PlanCard } from "@/components/plans/PlanCard";
import { EveryPlanIncludes } from "@/components/plans/EveryPlanIncludes";
import { WhatYouGet } from "@/components/plans/WhatYouGet";
import { RouterSection } from "@/components/plans/RouterSection";
import EnterpriseConnectivity from "@/components/plans/EnterpriseConnectivity";
import WhyChooseFibrehood from "@/components/plans/WhyChooseFibrehood";
import { WA_INTENTS } from "@/data/site";
import { PLANS, ACTIVATION_FEES } from "@/data/plans";

const orderPlans = (segment) => PLANS
  .filter((plan) => plan.segment === segment)
  .sort((a, b) => a.displayOrder - b.displayOrder);

export default function Plans() {
  const navigate = useNavigate();
  const startSignup = (planId = "smart-home-connect") => {
    navigate(`/signup?plan=${encodeURIComponent(planId)}`);
  };
  const homePlans = orderPlans("home");
  const businessPlans = orderPlans("business");

  return (
    <>
      <PlansHero />

      <section id="home-fibre" className="bg-paper py-14 sm:py-18">
        <div className="container-lattice">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-signal sm:text-3xl">Home fibre</h2>
          <p className="mt-2 text-sm font-medium text-ink-soft">Unlimited data · Free installation · Router included · No lock-in</p>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homePlans.map((plan) => <PlanCard key={plan.id} plan={plan} catalog onSelectPackage={startSignup} />)}
          </div>
          <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
            <p className="text-sm leading-relaxed text-ink-soft">One-time activation fee from US${ACTIVATION_FEES.home} when you subscribe.</p>
            <a href={WA_INTENTS.connect()} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-signal px-5 text-sm font-semibold text-signal transition-colors hover:bg-signal hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="sme-fibre" className="bg-fog py-14 sm:py-18">
        <span id="business" className="relative -top-24 block" aria-hidden="true" />
        <div className="container-lattice">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-signal sm:text-3xl">Business Fibre</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">Plans for Micro, Small and Medium businesses.</p>
            </div>
            <EveryPlanIncludes items={[
              { label: "Symmetric speeds" },
              { label: "Business-grade support" },
              { label: "No lock-in" },
            ]} />
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {businessPlans.map((plan) => <PlanCard key={plan.id} plan={plan} catalog onSelectPackage={startSignup} />)}
          </div>
        </div>
      </section>

      <EnterpriseConnectivity variant="plans" onTalkToSolutionsTeam={() => window.open(WA_INTENTS.enterprise(), "_blank", "noopener,noreferrer")} />
      <WhyChooseFibrehood />
      <WhatYouGet />
      <RouterSection />

      <section className="bg-fog py-14 sm:py-16">
        <div className="container-lattice">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-signal sm:text-3xl">Contract &amp; billing</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {[
              ["Month-to-month", "No lock-in contracts."],
              ["One-time activation", `Home from US$${ACTIVATION_FEES.home}; business fees shown above.`],
              ["Confirmed at your address", "Availability is checked before you sign up."],
            ].map(([title, copy]) => (
              <article key={title} className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="font-semibold text-signal">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-loop py-14 text-signal sm:py-16">
        <div className="container-lattice flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Found your plan?</h2>
          <div className="flex flex-wrap gap-3">
            <Link to="/coverage" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-signal px-6 text-sm font-bold text-paper transition-colors hover:bg-signal-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper">
              Check coverage <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={WA_INTENTS.connect()} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-signal/40 px-6 text-sm font-bold text-signal transition-colors hover:bg-signal/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
