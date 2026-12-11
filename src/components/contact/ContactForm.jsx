import { useEffect, useRef, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { AlertCircle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CONTACT_DETAILS, ENQUIRY_TYPES } from "@/data/contactContent";
import { submitLead } from "@/lib/leads";

const INITIAL = { name: "", phone: "", email: "", area: "", message: "", enquiry: "", consent: false };
const TOPIC_ENQUIRY = { support: "Existing connection support", billing: "Billing", coverage: "Check coverage", signup: "New connection" };
const INPUT = "mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-signal focus:ring-2 focus:ring-signal/15";

function validate(values) {
  const errors = {};
  if (!values.enquiry) errors.enquiry = "Choose what your message is about.";
  if (!values.name.trim()) errors.name = "Enter your full name.";
  if (!values.phone.trim()) errors.phone = "Enter your mobile or WhatsApp number.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (!values.message.trim()) errors.message = "Add a message for our team.";
  if (!values.consent) errors.consent = "Please consent to being contacted.";
  return errors;
}

export default function ContactForm() {
  const [params] = useSearchParams();
  const [data, setData] = useState(() => ({ ...INITIAL, enquiry: TOPIC_ENQUIRY[params.get("topic")] || "" }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const errorRef = useRef(null);

  useEffect(() => {
    const suggestion = TOPIC_ENQUIRY[params.get("topic")];
    if (suggestion) setData((current) => ({ ...current, enquiry: suggestion }));
  }, [params]);

  useEffect(() => {
    if (Object.keys(errors).length || status === "error") errorRef.current?.focus({ preventScroll: true });
  }, [errors, status]);

  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setData((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  async function submit(event) {
    event.preventDefault();
    const nextErrors = validate(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setStatus("sending");
    try {
      await submitLead({ name: data.name.trim(), phone: data.phone.trim(), email: data.email.trim(), address: data.area.trim(), message: `[${data.enquiry}] ${data.message.trim()}`, source: "contact", intent: "contact", consent: data.consent });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return <section id="send-message" aria-labelledby="reach-title" className="scroll-mt-24 bg-paper py-14 sm:py-20">
    <div className="container-lattice grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
      <div>
        <h2 id="reach-title" className="font-heading text-3xl font-bold tracking-tight text-signal sm:text-4xl">Reach the right team</h2>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {CONTACT_DETAILS.map((item) => <a key={item.label} href={item.href} className="group flex min-h-[112px] flex-col justify-between rounded-xl border border-line bg-white p-4 transition hover:border-signal/35 hover:bg-fog/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal">
            <span className="flex items-center justify-between text-sm font-semibold text-signal">{item.label}<ArrowUpRight className="h-4 w-4 text-ink-soft transition group-hover:text-signal" aria-hidden="true" /></span>
            <span className="mt-3 break-words text-sm text-ink-soft">{item.value}</span>
            {item.label === "Customer support" && <span className="mt-1 text-xs text-ink-soft">Mon–Sun, 8am–8pm</span>}
          </a>)}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-white p-5 sm:p-7 lg:p-8">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-signal">Send a message</h2>
        {status === "success" ? <div className="mt-7 rounded-xl bg-fog p-6" role="status"><CheckCircle2 className="h-8 w-8 text-signal" /><h3 className="mt-4 text-lg font-semibold text-signal">Thanks for your message.</h3><p className="mt-2 text-sm text-ink-soft">Your enquiry has reached our team. We’ll be in touch within 24 hours.</p></div> : <>
          {(Object.keys(errors).length > 0 || status === "error") && <div ref={errorRef} role="alert" tabIndex={-1} className="mt-5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800 outline-none">{status === "error" ? "We couldn’t send your message. Please try again or contact us by phone." : <><p className="font-semibold">Please check these fields:</p><ul className="mt-2 list-disc pl-5">{Object.values(errors).map((error) => <li key={error}>{error}</li>)}</ul></>}</div>}
          <form onSubmit={submit} noValidate className="mt-6 space-y-4">
            <Field id="enquiry" label="What’s it about?" required error={errors.enquiry}><select id="enquiry" name="enquiry" value={data.enquiry} onChange={update} className={INPUT} aria-invalid={!!errors.enquiry}><option value="">Select a topic</option>{ENQUIRY_TYPES.map((option) => <option key={option} value={option}>{option === "Check fibre coverage" ? "Check coverage" : option === "Partnership enquiry" ? "Partnership" : option}</option>)}</select></Field>
            <Field id="name" label="Full name" required error={errors.name}><input id="name" name="name" autoComplete="name" value={data.name} onChange={update} className={INPUT} aria-invalid={!!errors.name} /></Field>
            <Field id="phone" label="Mobile / WhatsApp" required error={errors.phone}><input id="phone" name="phone" type="tel" autoComplete="tel" value={data.phone} onChange={update} className={INPUT} aria-invalid={!!errors.phone} /></Field>
            <Field id="email" label="Email address" required error={errors.email}><input id="email" name="email" type="email" autoComplete="email" value={data.email} onChange={update} className={INPUT} aria-invalid={!!errors.email} /></Field>
            <Field id="area" label="Area / suburb"><input id="area" name="area" autoComplete="address-level2" value={data.area} onChange={update} className={INPUT} /></Field>
            <Field id="message" label="Message" required error={errors.message}><textarea id="message" name="message" rows={3} value={data.message} onChange={update} className={`${INPUT} resize-y py-3`} aria-invalid={!!errors.message} /></Field>
            <div><label className="flex items-start gap-3 text-sm text-ink-soft"><input type="checkbox" name="consent" checked={data.consent} onChange={update} className="mt-1 h-4 w-4 rounded border-line text-signal focus:ring-signal" />I consent to Fibrehood contacting me about this message.</label>{errors.consent && <p className="mt-1 pl-7 text-sm text-red-700">{errors.consent}</p>}</div>
            <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-loop px-6 text-sm font-bold text-signal transition hover:bg-loop/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal disabled:opacity-60">{status === "sending" ? "Sending…" : "Send message"}<ArrowUpRight className="h-4 w-4" /></button>
            <p className="text-center text-sm text-ink-soft">We reply within 24 hours.</p>
          </form>
        </>}
      </div>
    </div>
  </section>;
}

function Field({ id, label, required, error, children }) {
  return <div><label htmlFor={id} className="block text-sm font-medium text-ink">{label}{required && <span className="text-red-700"> *</span>}</label>{children}{error && <p className="mt-1 text-sm text-red-700">{error}</p>}</div>;
}
