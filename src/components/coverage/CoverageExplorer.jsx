import React, { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import CoverageMap from "./CoverageMap";
import { WA_INTENTS } from "@/data/site";
import { CoverageInterestForm } from "./CoverageInterestForm";

export function CoverageExplorer() {
  const [address, setAddress] = useState("");
  const [checkMessage, setCheckMessage] = useState("");

  return (
    <>
      <section id="coverage-map" className="container-lattice scroll-mt-28 py-12 md:py-16">
        <div className="mb-6 max-w-2xl">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-signal sm:text-3xl">Explore coverage</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Search your address to ask the team about availability. Verified rollout boundaries are still being prepared.
          </p>
          <form className="mt-5 flex flex-col gap-2 sm:flex-row" onSubmit={(event) => { event.preventDefault(); setCheckMessage(address.trim() ? "Verified address data is not available yet. Register your interest and the Fibrehood team can follow up." : "Enter your street, suburb or complex to continue."); }}>
            <label className="sr-only" htmlFor="coverage-address">Street, suburb or complex</label>
            <input id="coverage-address" value={address} onChange={(event) => { setAddress(event.target.value); setCheckMessage(""); }} placeholder="Enter your street, suburb or complex" className="h-12 min-w-0 flex-1 rounded-xl border border-line bg-paper px-4 text-sm text-ink outline-none placeholder:text-ink-soft/70 focus:border-signal focus:ring-2 focus:ring-signal/20" />
            <button type="submit" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-signal px-5 text-sm font-semibold text-paper hover:bg-signal-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">Check address</button>
          </form>
          {checkMessage && <p role="status" className="mt-3 text-sm text-ink-soft">{checkMessage}</p>}
        </div>
        <div className="relative h-[340px] overflow-hidden rounded-2xl border border-line bg-fog sm:h-[440px] lg:h-[560px]">
          <CoverageMap areas={[]} className="absolute inset-0" ariaLabel="Fibrehood coverage map">
            <div className="absolute bottom-4 left-4 z-[1000] max-w-xs rounded-xl border border-line bg-paper p-4 shadow-[0_12px_32px_-18px_rgba(7,34,72,0.45)] sm:bottom-6 sm:left-6">
              <p className="font-semibold text-signal">In a shaded area?</p>
              <p className="mt-1 text-sm text-ink-soft">Register your interest and we’ll follow up when your area is checked.</p>
              <a href="#coverage-register" className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-loop px-4 text-sm font-semibold text-on-yellow-button focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">Register interest <ArrowRight className="h-4 w-4" /></a>
            </div>
          </CoverageMap>
        </div>
      </section>

      <section id="coverage-register" className="container-lattice scroll-mt-28 pb-16 md:pb-20">
        <div className="grid gap-8 border-t border-line pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div className="max-w-md">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-signal sm:text-3xl">Want Fibrehood in your area?</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">Tell us where you need fibre and whether it’s for a home, business, or complex. We’ll pass your interest to the team.</p>
            <a href={WA_INTENTS.nearCoverage(address || "my area")} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-paper px-5 text-sm font-semibold text-signal hover:bg-fog focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"><MessageCircle className="h-4 w-4" /> WhatsApp the team</a>
          </div>
          <CoverageInterestForm initialAddress={address} />
        </div>
      </section>
    </>
  );
}

export default CoverageExplorer;
