import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, LocateFixed, Loader2, MapPin, MessageCircle, Search } from "lucide-react";
import CoverageMap from "./CoverageMap";
import { CoverageInterestForm } from "./CoverageInterestForm";
import { getTowns, resolveCoverage, searchAddresses, getCurrentPosition, reverseGeocode } from "@/lib/coverageService";
import { statusMeta } from "@/data/coverageStatus";

const ROLLOUTS = ["Southview Park", "Mabvuku–Tafara", "Harare Avenues"];
const HARARE = [-17.8252, 31.0335];
const SHARE_COPY = "Fibrehood is bringing fibre to our area. The more of us register, the sooner they build: fibrehood.co.zw/coverage";
const TOWNS = getTowns();
const MAP_LAYERS = [
  { id: "rollout", label: "FTTH rollout", color: "bg-loop" },
  { id: "network", label: "Network coverage", color: "bg-signal" },
];

function townCenter(town) {
  const places = town?.suburbs || [];
  if (!places.length) return HARARE;
  return [
    places.reduce((total, place) => total + place.lat, 0) / places.length,
    places.reduce((total, place) => total + place.lng, 0) / places.length,
  ];
}

export default function CoverageExperience() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const [registerAddress, setRegisterAddress] = useState("");
  const [flyTarget, setFlyTarget] = useState(null);
  const [marker, setMarker] = useState(null);
  const [result, setResult] = useState(null);
  const [selectedTown, setSelectedTown] = useState("harare");
  const [layerVisibility, setLayerVisibility] = useState({ rollout: true, network: true });
  const [shareOpened, setShareOpened] = useState(false);
  const [locating, setLocating] = useState(false);
  const [showLocationAction, setShowLocationAction] = useState(false);

  const suggestions = address.trim().length >= 2 ? searchAddresses(address) : [];

  const checkValue = (value) => {
    const matches = searchAddresses(value);
    if (!matches.length) {
      setResult(null);
      setMarker(null);
      setRegisterAddress(value);
      setStatus("not-found");
      setFeedback("We couldn’t match that place in the current address list. Register your interest and our team will confirm availability.");
      return;
    }
    const match = matches[0];
    const resolved = resolveCoverage({ ...match, method: "address" });
    setResult(resolved);
    setMarker({ lat: resolved.lat, lng: resolved.lng });
    setRegisterAddress(match.label);
    setAddress(match.label);
    setSelectedTown(match.townId || "harare");
    setFlyTarget({ lat: resolved.lat, lng: resolved.lng, zoom: 14, nonce: Date.now() });
    setStatus("result");
    setFeedback("");
  };

  const checkAddress = (event) => {
    event.preventDefault();
    const value = address.trim();
    if (value.length < 4) {
      setStatus("invalid");
      setFeedback("Enter a street, suburb or complex to check.");
      return;
    }
    checkValue(value);
  };

  const useMyLocation = () => {
    setFeedback("");
    setResult(null);
    setMarker(null);
    setLocating(true);
    getCurrentPosition()
      .then((pos) => {
        const label = reverseGeocode(pos.lat, pos.lng);
        setAddress(label);
        checkValue(label);
      })
      .catch((err) => {
        setFeedback(err.message || "We couldn't determine your location. Enter your address instead.");
      })
      .finally(() => setLocating(false));
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get("q");
    if (query) {
      setAddress(query);
      checkValue(query);
    }
    // Query parameters are handled on page entry only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const viewRollout = (name) => {
    document.getElementById("coverage-map")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    const match = searchAddresses(name)[0];
    if (match) checkValue(match.label);
    else setFeedback(`${name} is a current Fibrehood rollout area. Exact map boundaries are awaiting verified GIS data.`);
  };

  const chooseTown = (townId) => {
    setSelectedTown(townId);
    setResult(null);
    setMarker(null);
    setStatus("idle");
    setFeedback("");
    const town = TOWNS.find((item) => item.id === townId);
    const [lat, lng] = townCenter(town);
    setMarker(null);
    setFlyTarget({ lat, lng, zoom: townId === "harare" ? 10 : 11, nonce: Date.now() });
  };

  const shareUrl = `https://wa.me/?text=${encodeURIComponent(SHARE_COPY)}`;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-signal-deep text-paper">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_22%,rgba(255,204,0,0.12),transparent_32%),linear-gradient(120deg,#061a34,#0b2d58_62%,#072248)]" />
        <div className="container-lattice relative py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-loop">Check your coverage</p>
            <h1 className="mt-4 text-balance font-heading text-4xl font-extrabold leading-[1.04] tracking-tight text-paper sm:text-5xl lg:text-6xl">Is your neighbourhood a Fibrehood?</h1>
            <form onSubmit={checkAddress} className="relative mx-auto mt-7 flex max-w-3xl flex-col gap-2 rounded-[1.6rem] bg-paper p-2 shadow-[0_24px_64px_-26px_rgba(0,0,0,0.58)] sm:flex-row sm:items-center sm:rounded-full">
              <label htmlFor="coverage-address" className="sr-only">Enter your street, suburb, or complex</label>
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                <Search className="h-5 w-5 shrink-0 text-ink-soft" aria-hidden="true" />
                <input id="coverage-address" name="address" autoComplete="street-address" value={address} onChange={(event) => { setAddress(event.target.value); setStatus("idle"); setResult(null); setMarker(null); setFeedback(""); }} onFocus={() => setShowLocationAction(true)} placeholder="Enter your street, suburb, or complex" className="h-12 min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-soft/70" />
              </div>
              <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-loop px-7 text-sm font-bold text-on-yellow-button shadow-[0_8px_18px_-10px_rgba(7,34,72,0.45)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_rgba(7,34,72,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loop active:translate-y-0">
                Check coverage <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            {showLocationAction && (
              <button type="button" onClick={useMyLocation} disabled={locating} aria-busy={locating} className="mx-auto mt-2 flex min-h-10 w-full max-w-3xl items-center gap-2 px-5 text-left text-sm font-semibold text-paper/80 transition-colors hover:text-loop focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper disabled:opacity-70">
                {locating ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <LocateFixed className="h-4 w-4 text-loop" aria-hidden="true" />}
                <span>Use my location</span>
              </button>
            )}
            {suggestions.length > 0 && status !== "result" && <ul className="mx-auto -mt-2 max-w-3xl overflow-hidden rounded-2xl border border-line bg-paper text-left text-sm text-ink shadow-lift">{suggestions.map((item) => <li key={item.id} className="border-b border-line last:border-0"><button type="button" onClick={() => checkValue(item.label)} className="flex min-h-12 w-full items-center gap-3 px-5 text-left transition-colors hover:bg-fog focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-signal"><MapPin className="h-4 w-4 shrink-0 text-signal" aria-hidden="true" />{item.label}</button></li>)}</ul>}
            {result && <motion.div key={result.label} role="status" initial={reduce ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-5 flex max-w-3xl flex-col gap-3 rounded-2xl border border-paper/20 bg-paper/10 p-4 text-left sm:flex-row sm:items-center sm:justify-between sm:px-5"><div><p className="flex items-center gap-2 text-sm font-bold text-paper"><span className="h-2.5 w-2.5 rounded-full bg-loop" />Local record: {statusMeta(result.status).label} · {result.label}</p><p className="mt-1 text-sm leading-relaxed text-paper/85">This is an indicative match from our current locality list. We’ll confirm availability at your exact address.</p></div><a href="#coverage-register" onClick={() => setRegisterAddress(result.label)} className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-loop px-4 text-sm font-bold text-on-yellow-button focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loop">Register interest <ArrowRight className="h-4 w-4" aria-hidden="true" /></a></motion.div>}
            {feedback && <motion.p key={feedback} role="status" initial={reduce ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-5 max-w-2xl text-sm text-paper/90">{feedback} <a href="#coverage-register" onClick={() => setRegisterAddress(address.trim())} className="font-bold text-loop underline underline-offset-4">Register your interest</a></motion.p>}
          </div>
        </div>
      </section>

      <section id="coverage-map" className="scroll-mt-24 bg-paper py-16 sm:py-20">
        <div className="container-lattice">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-signal sm:text-4xl">Where we’re building</h2>
            <p className="mt-2 text-sm text-ink-soft sm:text-base">Availability is confirmed at your address.</p>
          </div>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <label className="block w-full max-w-xs text-sm font-semibold text-ink">Town or city
              <select aria-label="Town or city" value={selectedTown} onChange={(event) => chooseTown(event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4 text-ink outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-signal">
                {TOWNS.map((town) => <option key={town.id} value={town.id}>{town.name}</option>)}
              </select>
            </label>
            <fieldset className="flex flex-wrap gap-2 sm:justify-end">
              <legend className="sr-only">Map layers</legend>
              {MAP_LAYERS.map((layer) => <button key={layer.id} type="button" aria-pressed={layerVisibility[layer.id]} onClick={() => setLayerVisibility((current) => ({ ...current, [layer.id]: !current[layer.id] }))} className={`inline-flex min-h-11 items-center gap-2.5 rounded-xl border px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${layerVisibility[layer.id] ? "border-line bg-paper text-signal" : "border-transparent bg-fog text-ink-soft"}`}><span aria-hidden="true" className={`h-3 w-3 rounded-sm ${layer.color} ${layerVisibility[layer.id] ? "opacity-100" : "opacity-35"}`} />{layer.label}<span className="sr-only">{layerVisibility[layer.id] ? "visible" : "hidden"}</span></button>)}
            </fieldset>
          </div>

          <div className="relative mt-8 min-h-[420px] overflow-hidden rounded-[26px] border border-line bg-[#eaf0f5] shadow-[0_28px_66px_-32px_rgba(7,34,72,0.38)] sm:min-h-[520px] lg:min-h-[640px]">
            <CoverageMap areas={[]} flyTarget={flyTarget} marker={marker} center={HARARE} zoom={10} layerVisibility={layerVisibility} showLayerControls={false} ariaLabel="Fibrehood rollout and network coverage map" className="absolute inset-0">
              <div className="absolute bottom-4 left-4 z-[1000] w-[min(26rem,calc(100%-2rem))] rounded-2xl border border-paper/80 bg-paper/95 p-4 shadow-[0_18px_42px_-20px_rgba(7,34,72,0.44)] sm:bottom-6 sm:left-6 sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-loop text-signal"><MapPin className="h-4 w-4" aria-hidden="true" /></span>
                  <div><h3 className="font-heading text-base font-bold text-signal">In a shaded area?</h3><p className="mt-1 text-sm leading-relaxed text-ink-soft">Register your interest and help bring fibre to your community.</p><a href="#coverage-register" className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-loop px-4 text-sm font-semibold text-on-yellow-button transition-shadow hover:shadow-[0_8px_18px_-10px_rgba(7,34,72,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">Register interest <ArrowRight className="h-4 w-4" aria-hidden="true" /></a></div>
                </div>
              </div>
              <div className="absolute bottom-4 right-4 z-[1000] rounded-full border border-paper/80 bg-paper/90 px-3 py-1.5 text-[11px] font-semibold text-ink-soft shadow-sm sm:bottom-6 sm:right-6">Harare · boundary data pending</div>
            </CoverageMap>
          </div>
          <p className="mt-4 text-sm text-ink-soft">Not in a shaded area? <a href="#coverage-register" className="font-semibold text-signal underline underline-offset-4">Register anyway</a>.</p>
        </div>
      </section>

      <section className="bg-fog py-16 sm:py-20">
        <div className="container-lattice">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Current FTTH rollouts</p><h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-signal sm:text-4xl">Rolling out now</h2></div>
            <p className="max-w-md text-sm leading-relaxed text-ink-soft">These areas are part of Fibrehood’s current build. Check back as verified boundaries are added.</p>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {ROLLOUTS.map((name) => (
              <motion.article key={name} className="overflow-hidden rounded-2xl border border-line bg-paper p-5 shadow-[0_18px_42px_-24px_rgba(7,34,72,0.32)] transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_24px_52px_-22px_rgba(7,34,72,0.4)] sm:p-6">
                <h3 className="font-heading text-2xl font-bold tracking-tight text-signal">{name}</h3>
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
