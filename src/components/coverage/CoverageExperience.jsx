import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, LocateFixed, MapPin, MessageCircle, Search, Signal, Wifi } from "lucide-react";
import CoverageMap from "./CoverageMap";
import { CoverageInterestForm } from "./CoverageInterestForm";
import { getCurrentPosition, reverseGeocode, resolveCoverage, searchAddresses } from "@/lib/coverageService";

const ROLLOUTS = ["Southview Park", "Mabvuku–Tafara", "Harare Avenues"];
const HARARE = [-17.8252, 31.0335];
const SHARE_COPY = "Fibrehood is bringing fibre to our area. The more of us register, the sooner they build: fibrehood.co.zw/coverage";

export default function CoverageExperience() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const [registerAddress, setRegisterAddress] = useState("");
  const [marker, setMarker] = useState(null);
  const [flyTarget, setFlyTarget] = useState(null);
  const [activeRollout, setActiveRollout] = useState("");
  const [shareOpened, setShareOpened] = useState(false);

  const suggestions = useMemo(() => searchAddresses(address), [address]);

  const checkAddress = (event) => {
    event.preventDefault();
    const value = address.trim();
    if (value.length < 4) {
      setStatus("invalid");
      setFeedback("Enter a street, suburb or complex to check.");
      return;
    }
    setStatus("checking");
    setFeedback("Checking the address against Fibrehood coverage data…");
    setRegisterAddress(value);
    window.setTimeout(() => {
      const match = searchAddresses(value)[0];
      if (!match) {
        setStatus("data-pending");
        setFeedback("Verified rollout boundaries are being prepared. Register your interest and the team can follow up.");
        return;
      }
      const result = resolveCoverage({ ...match, method: "address" });
      setMarker({ lat: result.lat, lng: result.lng });
      setStatus("data-pending");
      setFeedback("We’re still confirming serviceability at this address. Register your interest and the team can follow up.");
    }, reduce ? 0 : 420);
  };

  const useMyLocation = async () => {
    setStatus("checking");
    setFeedback("Finding your location…");
    try {
      const position = await getCurrentPosition();
      const label = reverseGeocode(position.lat, position.lng);
      setAddress(label);
      setRegisterAddress(label);
      setMarker({ lat: position.lat, lng: position.lng });
      setStatus("data-pending");
      setFeedback("Verified rollout boundaries are being prepared. Register your interest and the team can follow up.");
    } catch (error) {
      setStatus("invalid");
      setFeedback(error?.message || "We couldn’t determine your location. Enter your address instead.");
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get("q");
    if (query) {
      setAddress(query);
      setRegisterAddress(query);
      setStatus("data-pending");
      setFeedback("Verified rollout boundaries are being prepared. Register your interest and the team can follow up.");
    }
    if (params.get("useLocation") === "1") useMyLocation();
    // Query parameters are handled on page entry only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const viewRollout = (name) => {
    setActiveRollout(name);
    setFlyTarget({ lat: HARARE[0], lng: HARARE[1], zoom: 11, nonce: Date.now() });
    document.getElementById("coverage-map")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setFeedback(`${name} is in Harare. Exact rollout boundaries are pending verified GIS data.`);
  };

  const shareUrl = `https://wa.me/?text=${encodeURIComponent(SHARE_COPY)}`;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-signal-deep text-paper">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_22%,rgba(255,204,0,0.12),transparent_32%),linear-gradient(120deg,#061a34,#0b2d58_62%,#072248)]" />
        <div className="container-lattice relative py-24 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-loop">Check your coverage</p>
            <h1 className="mt-5 text-balance font-heading text-4xl font-extrabold leading-[1.04] tracking-tight text-paper sm:text-5xl lg:text-6xl">Is your neighbourhood a Fibrehood?</h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-paper/80 sm:text-lg">Enter your street address to check Fibrehood coverage.</p>
            <form onSubmit={checkAddress} className="mx-auto mt-9 flex max-w-3xl flex-col gap-2 rounded-[1.6rem] bg-paper p-2 shadow-[0_24px_64px_-26px_rgba(0,0,0,0.58)] sm:flex-row sm:items-center sm:rounded-full">
              <label htmlFor="coverage-address" className="sr-only">Enter your street address</label>
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                <Search className="h-5 w-5 shrink-0 text-ink-soft" aria-hidden="true" />
                <input id="coverage-address" name="address" autoComplete="street-address" value={address} onChange={(event) => { setAddress(event.target.value); setStatus("idle"); setFeedback(""); }} placeholder="Enter your street address" className="h-12 min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-soft/70" />
              </div>
              <button type="submit" disabled={status === "checking"} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-loop px-7 text-sm font-bold text-on-yellow-button shadow-[0_8px_18px_-10px_rgba(7,34,72,0.45)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_rgba(7,34,72,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loop active:translate-y-0 disabled:cursor-wait disabled:opacity-60">
                {status === "checking" ? "Checking…" : <>Check coverage <ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
              </button>
            </form>
            <div className="mt-4 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-5">
              <button type="button" onClick={useMyLocation} disabled={status === "checking"} className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-paper/85 transition-colors hover:text-loop focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loop disabled:opacity-60">
                <LocateFixed className="h-4 w-4 text-loop" aria-hidden="true" /> Use my location
              </button>
              <a href="#coverage-map" className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-paper/85 transition-colors hover:text-loop focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loop">Where we’re building <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
            </div>
            {feedback && <motion.p key={feedback} role="status" initial={reduce ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-5 max-w-2xl text-sm text-paper/90">{feedback}</motion.p>}
            {suggestions.length > 0 && status === "idle" && <ul className="mx-auto mt-2 max-w-3xl rounded-2xl border border-line bg-paper p-2 text-left text-sm text-ink shadow-lift">{suggestions.map((item) => <li key={item.id}><button type="button" onClick={() => { setAddress(item.label); setRegisterAddress(item.label); }} className="w-full rounded-xl px-4 py-3 text-left hover:bg-fog focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal">{item.label}</button></li>)}</ul>}
          </div>
        </div>
      </section>

      <section id="coverage-map" className="scroll-mt-24 bg-paper py-16 sm:py-20">
        <div className="container-lattice">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Harare · current build areas</p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-signal sm:text-4xl">Where we’re building</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">Explore the rollout areas. Exact boundaries are shown when verified map data is available.</p>
            </div>
            <label className="block w-full max-w-xs text-sm font-semibold text-ink">Town or city
              <select aria-label="Town or city" value="Harare" onChange={() => setFlyTarget({ lat: HARARE[0], lng: HARARE[1], zoom: 11, nonce: Date.now() })} className="mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4 text-ink shadow-[0_6px_16px_-12px_rgba(7,34,72,0.3)] outline-none focus-visible:ring-2 focus-visible:ring-signal">
                <option value="Harare">Harare</option>
              </select>
            </label>
          </div>

          <div className="relative mt-8 min-h-[420px] overflow-hidden rounded-[26px] border border-line bg-[#eaf0f5] shadow-[0_28px_66px_-32px_rgba(7,34,72,0.38)] sm:min-h-[520px] lg:min-h-[640px]">
            <CoverageMap areas={[]} flyTarget={flyTarget} marker={marker} center={HARARE} zoom={10} ariaLabel="Fibrehood rollout and network coverage map" className="absolute inset-0">
              <div className="absolute bottom-4 left-4 z-[1000] w-[min(26rem,calc(100%-2rem))] rounded-2xl border border-paper/80 bg-paper/95 p-4 shadow-[0_18px_42px_-20px_rgba(7,34,72,0.44)] sm:bottom-6 sm:left-6 sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-loop text-signal"><MapPin className="h-4 w-4" aria-hidden="true" /></span>
                  <div><h3 className="font-heading text-base font-bold text-signal">In a shaded area?</h3><p className="mt-1 text-sm leading-relaxed text-ink-soft">Register your interest and help bring fibre to your community.</p><a href="#coverage-register" className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-loop px-4 text-sm font-semibold text-on-yellow-button transition-shadow hover:shadow-[0_8px_18px_-10px_rgba(7,34,72,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">Register interest <ArrowRight className="h-4 w-4" aria-hidden="true" /></a></div>
                </div>
              </div>
              <div className="absolute bottom-4 right-4 z-[1000] rounded-full border border-paper/80 bg-paper/90 px-3 py-1.5 text-[11px] font-semibold text-ink-soft shadow-sm sm:bottom-6 sm:right-6">Harare · boundary data pending</div>
            </CoverageMap>
          </div>
          {activeRollout && <p role="status" className="mt-3 text-sm text-ink-soft">{activeRollout} · Harare. Exact rollout boundary is pending.</p>}
        </div>
      </section>

      <section className="bg-fog py-16 sm:py-20">
        <div className="container-lattice">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Current FTTH rollouts</p><h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-signal sm:text-4xl">Rolling out now</h2></div>
            <p className="max-w-md text-sm leading-relaxed text-ink-soft">These areas are part of Fibrehood’s current build. Check back as verified boundaries are added.</p>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {ROLLOUTS.map((name, index) => (
              <motion.article key={name} onMouseEnter={() => setActiveRollout(name)} onMouseLeave={() => setActiveRollout("")} onFocus={() => setActiveRollout(name)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveRollout(""); }} className="group relative overflow-hidden rounded-[20px] border border-line bg-paper p-5 shadow-[0_18px_42px_-24px_rgba(7,34,72,0.32)] transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_24px_52px_-22px_rgba(7,34,72,0.4)] focus-within:ring-2 focus-within:ring-loop sm:p-6">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-loop" />
                <div className="flex items-center justify-between gap-4"><span className="inline-flex items-center gap-2 rounded-full bg-loop/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-signal"><span className="h-2 w-2 rounded-full bg-loop" /> Current rollout</span><span className="font-mono text-xs tabular-nums text-ink-soft">0{index + 1}</span></div>
                <h3 className="mt-5 font-heading text-2xl font-bold tracking-tight text-signal">{name}</h3>
                <p className="mt-1 text-sm text-ink-soft">Harare</p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <button type="button" onClick={() => viewRollout(name)} className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-signal transition-colors hover:bg-fog focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal active:scale-[0.98]"><MapPin className="h-4 w-4" aria-hidden="true" />View on map</button>
                  <a href="#coverage-register" onClick={() => setRegisterAddress(name + ", Harare")} className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-signal transition-colors hover:bg-fog focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal active:scale-[0.98]"><ArrowRight className="h-4 w-4" aria-hidden="true" />Register interest</a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-signal-deep py-16 text-paper sm:py-20">
        <div className="container-lattice grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-loop">Express interest</p>
            <h2 className="mt-3 max-w-xl font-heading text-3xl font-bold tracking-tight text-paper sm:text-4xl">Bring Fibrehood to your community</h2>
            <ol className="mt-8 space-y-5">
              {["Register your area", "Share with your community", "We build when there’s enough interest"].map((step, index) => <li key={step} className="flex items-center gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper text-lg font-bold text-signal shadow-[0_8px_20px_-12px_rgba(0,0,0,0.6)]">{index + 1}</span><span className="font-semibold text-paper">{step}</span></li>)}
            </ol>
            <div className="mt-8 flex max-w-xl items-start gap-3 rounded-2xl border border-paper/20 bg-paper/10 p-4 text-sm leading-relaxed text-paper">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-loop" aria-hidden="true" />
              <p>{SHARE_COPY}</p>
            </div>
            <a href={shareUrl} target="_blank" rel="noreferrer" onClick={() => setShareOpened(true)} className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-loop px-6 text-sm font-bold text-on-yellow-button shadow-[0_12px_26px_-14px_rgba(255,204,0,0.48)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-13px_rgba(255,204,0,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loop active:translate-y-0"><MessageCircle className="h-4 w-4" aria-hidden="true" />Forward to your WhatsApp group <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            {shareOpened && <p role="status" className="mt-3 text-sm text-paper/75">Your WhatsApp message is ready to share.</p>}
            <Link to="/partners" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-paper underline decoration-paper/40 underline-offset-4 transition-colors hover:text-loop hover:decoration-loop focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loop">Manage a complex or estate? Partner with us <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div id="coverage-register" className="scroll-mt-28">
            <CoverageInterestForm initialAddress={registerAddress || address} />
          </div>
        </div>
      </section>
    </>
  );
}
