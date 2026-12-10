import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, Building2, CheckCircle2, Home, LoaderCircle, MapPin, X } from "lucide-react";
import { makeReference, submitLead } from "@/lib/leads";

const FIELD = "h-12 w-full rounded-xl border border-line bg-paper px-4 text-sm text-ink outline-none placeholder:text-ink-soft/70 transition-[border-color,box-shadow,background-color] hover:border-signal/45 focus:border-signal focus:bg-white focus:ring-2 focus:ring-signal/20 aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus:ring-red-600/15";
const AUDIENCES = [
  { value: "home", label: "Home", Icon: Home },
  { value: "business", label: "Business", Icon: BriefcaseBusiness },
  { value: "complex", label: "Complex / estate", Icon: Building2 },
];

export function CoverageInterestForm({ initialAddress = "" }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [engaged, setEngaged] = useState(false);
  const [slotHeight, setSlotHeight] = useState(0);
  const reduceMotion = useReducedMotion();
  const slotRef = useRef(null);
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const successRef = useRef(null);
  const returnFocusRef = useRef(null);
  const ignoreFocusRef = useRef(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", area: initialAddress, type: "home", consent: false });
  useEffect(() => { if (initialAddress) setForm((current) => ({ ...current, area: initialAddress })); }, [initialAddress]);
  useEffect(() => { if (status === "success") successRef.current?.focus(); }, [status]);
  useEffect(() => {
    if (!engaged) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [engaged]);

  function engage(event) {
    if (engaged || ignoreFocusRef.current) return;
    returnFocusRef.current = event.target;
    setSlotHeight(slotRef.current?.getBoundingClientRect().height || 0);
    setEngaged(true);
  }

  function closeFocusLayer() {
    ignoreFocusRef.current = true;
    setEngaged(false);
    requestAnimationFrame(() => {
      returnFocusRef.current?.focus?.({ preventScroll: true });
      ignoreFocusRef.current = false;
    });
  }

  function handleDialogKeyDown(event) {
    if (event.key === "Escape" && engaged) {
      event.preventDefault();
      closeFocusLayer();
      return;
    }
    if (event.key !== "Tab" || !engaged) return;
    const focusable = [...(dialogRef.current?.querySelectorAll("button:not([disabled]), input:not([disabled]), a[href]") || [])].filter((element) => element.getClientRects().length > 0);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "" }));
    setError("");
    if (status === "error") setStatus("idle");
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!form.phone.trim()) next.phone = "Enter a mobile or WhatsApp number.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.area.trim()) next.area = "Enter your suburb or area.";
    if (!form.consent) next.consent = "Please agree to being contacted about your coverage request.";
    return next;
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    const nextErrors = validate();
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitLead({
        name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim(), address: [form.street?.trim(), form.area.trim()].filter(Boolean).join(", "),
        segment: form.type === "business" ? "business" : form.type === "complex" ? "complex" : "home",
        intent: "register_interest", reference: makeReference(), source: "coverage", consent: true,
        message: `Coverage interest: ${form.type}`
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err?.message || "We couldn’t send your request. Please try again.");
    }
  }

  const field = (id, label, props = {}) => {
    const { wrapperClass = "", ...inputProps } = props;
    return (
      <label htmlFor={id} className={`block text-sm font-medium text-ink ${wrapperClass}`}>
        {label}
        <input id={id} name={id} value={form[id] ?? ""} onChange={update} aria-invalid={Boolean(fieldErrors[id])} aria-describedby={fieldErrors[id] ? `${id}-error` : undefined} {...inputProps} className={`${FIELD} mt-1.5`} />
        {fieldErrors[id] && <span id={`${id}-error`} className="mt-1.5 block text-xs font-medium text-red-700">{fieldErrors[id]}</span>}
      </label>
    );
  };

  const success = status === "success";

  return (
    <div ref={slotRef} style={engaged && slotHeight ? { minHeight: slotHeight } : undefined} className="relative w-full">
      <AnimatePresence>
        {engaged && <motion.div id="coverage-form-backdrop" key="coverage-form-backdrop" aria-hidden="true" onClick={closeFocusLayer} initial={{ opacity: 0, backdropFilter: "blur(0px)" }} animate={{ opacity: 1, backdropFilter: "blur(5px)" }} exit={{ opacity: 0, backdropFilter: "blur(0px)" }} transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-0 z-[1200] bg-signal/30" />}
      </AnimatePresence>

      <motion.div ref={dialogRef} role={engaged ? "dialog" : undefined} aria-modal={engaged ? "true" : undefined} aria-labelledby="coverage-interest-title" onFocusCapture={engage} onKeyDown={handleDialogKeyDown} onClick={(event) => { if (engaged && event.target === event.currentTarget) closeFocusLayer(); }} className={engaged ? "fixed inset-0 z-[1201] grid place-items-center overflow-y-auto p-4 sm:p-8" : "relative w-full"}>
        <div className="relative z-10 w-full max-w-[42rem]">
          {engaged && <button type="button" onClick={closeFocusLayer} aria-label="Close interest form" className="absolute right-3 top-3 z-20 inline-flex h-10 items-center gap-2 rounded-full bg-paper px-3 text-xs font-semibold text-signal shadow-[0_8px_24px_-14px_rgba(2,16,38,0.72)] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:right-4 sm:top-4"><X className="h-4 w-4" aria-hidden="true" />Close</button>}
          {success ? (
            <div ref={successRef} tabIndex={-1} role="status" className="rounded-2xl bg-fog p-7 shadow-[0_30px_64px_-30px_rgba(2,16,38,0.68)] outline-none focus-visible:ring-2 focus-visible:ring-loop sm:p-9">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-loop/25 text-signal"><CheckCircle2 className="h-6 w-6" aria-hidden="true" /></span>
              <h3 id="coverage-interest-title" className="mt-5 font-heading text-2xl font-bold tracking-tight text-signal">Interest registered</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">Thanks. The Fibrehood team has received your request.</p>
            </div>
          ) : (
            <motion.form ref={formRef} layout noValidate onSubmit={submit} initial={false} transition={{ layout: { duration: reduceMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] } }} className={`max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-2xl bg-fog p-5 shadow-[0_30px_64px_-30px_rgba(2,16,38,0.68)] sm:max-h-[calc(100dvh-4rem)] sm:p-8`}>
              <div className="flex items-start justify-between gap-5 pr-24 sm:pr-20">
                <div>
                  <h3 id="coverage-interest-title" className="font-heading text-2xl font-bold tracking-tight text-signal">Register interest</h3>
                  <p className="mt-1 max-w-md text-sm leading-relaxed text-ink-soft">Tell us where you need fibre. We’ll pass your interest to the team.</p>
                </div>
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-signal" aria-hidden="true" />
              </div>

              <fieldset className="mt-5">
                <legend className="text-sm font-medium text-ink">I’m registering for a</legend>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {AUDIENCES.map(({ value, label, Icon }) => {
                    const selected = form.type === value;
                    return <button key={value} type="button" aria-pressed={selected} onClick={() => { setForm((current) => ({ ...current, type: value })); setError(""); if (status === "error") setStatus("idle"); }} className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl px-2 text-xs font-semibold transition-[background-color,color,box-shadow,transform] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal active:scale-[0.98] sm:flex-row sm:gap-2 sm:text-sm ${selected ? "bg-signal text-paper shadow-[0_8px_18px_-12px_rgba(7,34,72,0.8)]" : "bg-paper text-ink-soft hover:bg-white hover:text-signal"}`}><Icon className="h-4 w-4 shrink-0" aria-hidden="true" />{label}</button>;
                  })}
                </div>
              </fieldset>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {field("name", "Full name", { autoComplete: "name", placeholder: "Your name", wrapperClass: "sm:col-span-2" })}
                {field("phone", "Mobile / WhatsApp", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "+263 …", wrapperClass: "sm:col-span-2" })}
                {field("email", "Email address (optional)", { type: "email", autoComplete: "email", placeholder: "name@example.com" })}
                {field("area", "Suburb / area", { autoComplete: "address-level2", placeholder: "e.g. Southview Park" })}
                {field("street", "Street or building (optional)", { autoComplete: "address-line1", placeholder: "e.g. 12 Fife Ave" })}
              </div>

              <label htmlFor="coverage-consent" className="mt-4 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-soft">
                <input id="coverage-consent" type="checkbox" checked={form.consent} onChange={(event) => { setForm((current) => ({ ...current, consent: event.target.checked })); setFieldErrors((current) => ({ ...current, consent: "" })); }} aria-invalid={Boolean(fieldErrors.consent)} aria-describedby={fieldErrors.consent ? "coverage-consent-error" : undefined} className="mt-1 h-4 w-4 shrink-0 accent-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal" />
                <span>Fibrehood may contact me about fibre in my area.{fieldErrors.consent && <span id="coverage-consent-error" className="mt-1 block text-xs font-medium text-red-700">{fieldErrors.consent}</span>}</span>
              </label>
              {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{error}</p>}
              <button type="submit" disabled={status === "sending"} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-loop px-5 text-sm font-semibold text-on-yellow-button shadow-[0_12px_24px_-15px_rgba(2,16,38,0.7)] transition-[transform,box-shadow,background-color] hover:-translate-y-0.5 hover:bg-loop-soft hover:shadow-[0_16px_30px_-15px_rgba(2,16,38,0.8)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-loop active:translate-y-0 disabled:translate-y-0 disabled:cursor-wait disabled:opacity-65">
                {status === "sending" ? <><LoaderCircle className="h-4 w-4 animate-spin" />Sending…</> : <>Register interest <ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
              </button>
            </motion.form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
