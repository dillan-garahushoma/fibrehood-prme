import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, AlertCircle } from "lucide-react";
import { PLANS } from "@/data/plans";
import { makeReference, submitLead } from "@/lib/leads";

const SIGNUP_PLANS = PLANS.filter((plan) => plan.segment === "home" || plan.segment === "business");
const STEPS = ["Your plan", "Your details", "Your address", "Best way to reach you"];
const INPUT = "mt-2 min-h-12 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink-soft/70 hover:border-signal/45 focus:border-signal focus:ring-2 focus:ring-signal/15 aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus:ring-red-600/15";
const EMPTY = { firstName: "", lastName: "", phone: "", email: "", suburb: "", street: "", consent: false };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Signup() {
  const [params] = useSearchParams();
  const queryPlan = params.get("plan");
  const [step, setStep] = useState(0);
  const [selectedPlanId, setSelectedPlanId] = useState(() => SIGNUP_PLANS.some((plan) => plan.id === queryPlan) ? queryPlan : "not-sure-yet");
  const [preferredContact, setPreferredContact] = useState("WhatsApp");
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const selectedPlan = useMemo(() => SIGNUP_PLANS.find((plan) => plan.id === selectedPlanId), [selectedPlanId]);

  useEffect(() => {
    if (SIGNUP_PLANS.some((plan) => plan.id === queryPlan)) setSelectedPlanId(queryPlan);
  }, [queryPlan]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => { const next = { ...current }; delete next[field]; return next; });
    setError("");
  }

  function validateStep(currentStep = step) {
    const next = {};
    if (currentStep === 1) {
      if (!form.firstName.trim()) next.firstName = "Enter your first name.";
      if (!form.lastName.trim()) next.lastName = "Enter your last name.";
      if (form.phone.replace(/\D/g, "").length < 7) next.phone = "Enter a valid mobile or WhatsApp number.";
      if (form.email.trim() && !EMAIL.test(form.email.trim())) next.email = "Enter a valid email address.";
    }
    if (currentStep === 2) {
      if (!form.suburb.trim()) next.suburb = "Enter your suburb or area.";
      if (!form.street.trim()) next.street = "Enter your street address or building.";
    }
    if (currentStep === 3 && !form.consent) next.consent = "Please agree to being contacted about your sign-up.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function moveNext() {
    if (validateStep()) setStep((current) => Math.min(current + 1, STEPS.length - 1));
  }

  async function submit(event) {
    event.preventDefault();
    for (let index = 1; index < STEPS.length; index += 1) {
      if (!validateStep(index)) {
        setStep(index);
        return;
      }
    }

    setBusy(true);
    setError("");
    const reference = makeReference();
    try {
      await submitLead({
        name: `${form.firstName.trim()} ${form.lastName.trim()}`,
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        address: `${form.street.trim()}, ${form.suburb.trim()}`,
        segment: selectedPlan?.segment || "unsure",
        intent: "register_interest",
        source: "signup",
        reference,
        consent: form.consent,
        selected_plan: selectedPlan?.id || null,
        message: [`Plan: ${selectedPlan?.name || "Not sure yet"}`, `Preferred contact: ${preferredContact}`, `Address: ${form.street.trim()}, ${form.suburb.trim()}`].join(" | "),
        utm: [params.get("utm_source") && `source=${params.get("utm_source")}`, params.get("utm_medium") && `medium=${params.get("utm_medium")}`, params.get("utm_campaign") && `campaign=${params.get("utm_campaign")}`].filter(Boolean).join("&") || undefined,
      });
      setResult({ reference, firstName: form.firstName.trim() });
    } catch (err) {
      setError(err?.message || "We couldn’t send your sign-up. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="bg-loop px-5 pb-10 pt-20 sm:pb-12 sm:pt-24">
        <div className="container-lattice text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-signal">Sign up</p>
          <h1 className="mx-auto mt-3 max-w-3xl font-heading text-4xl font-bold leading-tight tracking-tight text-signal sm:text-5xl lg:text-6xl">Let’s get you connected</h1>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm font-semibold text-signal sm:text-base">
            {["Free installation", "Month-to-month", "No payment needed now"].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-signal text-loop"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>{item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-fog py-8 sm:py-12">
        <div className="container-lattice">
          {result ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-white p-8 text-center shadow-[0_20px_48px_-34px_rgba(7,34,72,0.45)] sm:p-12" role="status">
              <CheckCircle2 className="mx-auto h-10 w-10 text-signal" aria-hidden="true" />
              <h2 className="mt-5 font-heading text-3xl font-bold text-signal">You’re on your way, {result.firstName}.</h2>
              <p className="mt-3 text-ink-soft">We’ll confirm coverage and arrange your free installation.</p>
              <p className="mt-6 text-sm text-ink-soft">Reference: <strong className="text-signal">{result.reference}</strong></p>
              <Link to="/" className="mt-7 inline-flex min-h-11 items-center rounded-full bg-signal px-5 text-sm font-semibold text-paper">Return home</Link>
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] lg:items-start">
              <aside className="order-1 rounded-2xl border border-line bg-white p-5 shadow-[0_16px_38px_-30px_rgba(7,34,72,0.4)] sm:p-7 lg:sticky lg:top-20 lg:order-2" aria-live="polite" aria-label="Selected plan summary">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">Your plan</p>
                <h2 className="mt-3 font-heading text-xl font-bold text-signal">{selectedPlan?.name || "Not sure yet"}</h2>
                {selectedPlan ? (
                  <>
                    <p className="mt-2 text-sm text-ink-soft">Up to {selectedPlan.download} Mbps <span aria-hidden="true">·</span> {selectedPlan.summary}</p>
                    <p className="mt-6 font-heading text-3xl font-bold tabular-nums text-signal">US${selectedPlan.price}<span className="text-base font-medium text-ink-soft"> / month</span></p>
                    <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
                      <SummaryRow label="One-time activation" value={selectedPlan.activation || selectedPlan.installation} />
                      <SummaryRow label="Installation" value="Free" />
                      <SummaryRow label="Contract" value="Month-to-month" />
                    </dl>
                  </>
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">We’ll help you choose a plan after checking your address.</p>
                )}
                <Link to="/plans" className="mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-signal underline underline-offset-4">Change plan<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </aside>

              <form onSubmit={(event) => { if (step < STEPS.length - 1) { event.preventDefault(); moveNext(); } else submit(event); }} noValidate aria-labelledby="signup-step-title" className="order-2 rounded-2xl border border-line bg-white p-5 shadow-[0_20px_48px_-34px_rgba(7,34,72,0.4)] sm:p-8 lg:order-1">
                <div className="flex items-end justify-between gap-3">
                  <h2 id="signup-step-title" className="font-heading text-2xl font-bold leading-tight text-signal sm:text-3xl">{STEPS[step]}</h2>
                  <span className="shrink-0 text-xs font-semibold tabular-nums text-ink-soft">{step + 1} of {STEPS.length}</span>
                </div>
                <ol aria-label="Sign-up steps" className="mt-6 grid grid-cols-4 gap-2">
                  {STEPS.map((name, index) => (
                    <li key={name} aria-current={index === step ? "step" : undefined} className="min-w-0">
                      <div className={`h-1.5 rounded-full ${index <= step ? "bg-signal" : "bg-line"}`} />
                      <span className={`mt-2 block text-[10px] font-semibold leading-tight sm:text-xs ${index <= step ? "text-signal" : "text-ink-soft"}`}>{name}</span>
                    </li>
                  ))}
                </ol>
                {error && <p role="alert" className="mt-5 flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-800"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{error}</p>}

                <div className="mt-7 min-h-44">
                  {step === 0 && (
                    <Field id="plan" label="Choose a plan">
                      <select id="plan" value={selectedPlanId} onChange={(event) => setSelectedPlanId(event.target.value)} className={INPUT}>
                        <option value="not-sure-yet">Not sure yet</option>
                        {SIGNUP_PLANS.map((plan) => <option key={plan.id} value={plan.id}>{plan.name} — US${plan.price}/month</option>)}
                      </select>
                    </Field>
                  )}

                  {step === 1 && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="firstName" label="First name" error={errors.firstName}>
                        <input id="firstName" autoComplete="given-name" value={form.firstName} onChange={(event) => update("firstName", event.target.value)} aria-invalid={Boolean(errors.firstName)} aria-describedby={errors.firstName ? "firstName-error" : undefined} className={INPUT} />
                        {errors.firstName && <Error id="firstName-error">{errors.firstName}</Error>}
                      </Field>
                      <Field id="lastName" label="Last name" error={errors.lastName}>
                        <input id="lastName" autoComplete="family-name" value={form.lastName} onChange={(event) => update("lastName", event.target.value)} aria-invalid={Boolean(errors.lastName)} aria-describedby={errors.lastName ? "lastName-error" : undefined} className={INPUT} />
                        {errors.lastName && <Error id="lastName-error">{errors.lastName}</Error>}
                      </Field>
                      <Field id="phone" label="Mobile / WhatsApp" error={errors.phone}>
                        <input id="phone" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} className={INPUT} />
                        {errors.phone && <Error id="phone-error">{errors.phone}</Error>}
                      </Field>
                      <Field id="email" label="Email address (optional)" error={errors.email}>
                        <input id="email" type="email" autoComplete="email" value={form.email} onChange={(event) => update("email", event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={INPUT} />
                        {errors.email && <Error id="email-error">{errors.email}</Error>}
                      </Field>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="suburb" label="Suburb / area" error={errors.suburb}>
                        <input id="suburb" autoComplete="address-level2" value={form.suburb} onChange={(event) => update("suburb", event.target.value)} aria-invalid={Boolean(errors.suburb)} aria-describedby={errors.suburb ? "suburb-error" : undefined} className={INPUT} />
                        {errors.suburb && <Error id="suburb-error">{errors.suburb}</Error>}
                      </Field>
                      <Field id="street" label="Street address or building" error={errors.street}>
                        <input id="street" autoComplete="street-address" value={form.street} onChange={(event) => update("street", event.target.value)} aria-invalid={Boolean(errors.street)} aria-describedby={errors.street ? "street-error" : undefined} className={INPUT} />
                        {errors.street && <Error id="street-error">{errors.street}</Error>}
                      </Field>
                    </div>
                  )}

                  {step === 3 && (
                    <div>
                      <fieldset>
                        <legend className="text-sm font-medium text-ink">Choose how we should reach you</legend>
                        <div className="mt-3 flex flex-wrap gap-3">
                          {["WhatsApp", "Call", "Email"].map((method) => (
                            <button key={method} type="button" aria-pressed={preferredContact === method} onClick={() => setPreferredContact(method)} className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${preferredContact === method ? "border-signal bg-signal text-paper" : "border-line bg-white text-signal hover:bg-fog"}`}>{method}</button>
                          ))}
                        </div>
                      </fieldset>
                      <label htmlFor="consent" className="mt-7 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-soft">
                        <input id="consent" type="checkbox" checked={form.consent} onChange={(event) => update("consent", event.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "consent-error" : undefined} className="mt-1 h-4 w-4 shrink-0 rounded border-line accent-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal" />
                        <span>I agree that Fibrehood may contact me about my sign-up. See the <Link to="/privacy" className="font-medium text-signal underline underline-offset-2">Privacy Policy</Link>.{errors.consent && <Error id="consent-error">{errors.consent}</Error>}</span>
                      </label>
                    </div>
                  )}
                </div>

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-line pt-5">
                  {step > 0 ? <button type="button" onClick={() => { setErrors({}); setStep((current) => current - 1); }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold text-signal transition-colors hover:bg-fog focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back</button> : <span />}
                  {step < STEPS.length - 1 ? (
                    <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-loop px-6 text-sm font-bold text-signal transition-colors hover:bg-loop-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">Continue<ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
                  ) : (
                    <button type="submit" disabled={busy} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-loop px-6 text-sm font-bold text-signal transition-colors hover:bg-loop-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal disabled:cursor-wait disabled:opacity-60">{busy ? "Sending…" : "Sign up"}<ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
                  )}
                </div>
                {step === 3 && <p className="mt-4 text-right text-sm text-ink-soft">No payment needed now. We’ll confirm coverage and book your free installation.</p>}
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function Field({ id, label, children }) {
  return <div><label htmlFor={id} className="block text-sm font-medium text-ink">{label}</label>{children}</div>;
}

function Error({ id, children }) {
  return <p id={id} className="mt-1.5 text-sm text-red-700">{children}</p>;
}

function SummaryRow({ label, value }) {
  return <div className="flex justify-between gap-4"><dt className="text-ink-soft">{label}</dt><dd className="text-right font-semibold text-signal">{value}</dd></div>;
}
