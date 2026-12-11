import React from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { WA_INTENTS } from "@/data/site";

export function PlansConversion() {
  return (
    <section className="bg-loop py-14 text-signal sm:py-16">
      <div className="container-lattice flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Found your plan?</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/coverage" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-signal px-6 text-sm font-bold text-paper">
            Check coverage <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={WA_INTENTS.connect()} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-signal/40 px-6 text-sm font-bold text-signal">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default PlansConversion;
