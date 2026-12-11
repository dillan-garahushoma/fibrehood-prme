import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { submitLead } from "@/lib/leads";

const INPUT = "min-h-12 w-full rounded-xl border border-white/25 bg-white/10 px-3.5 text-sm text-white outline-none placeholder:text-white/70 transition-colors focus:border-loop focus:ring-2 focus:ring-loop/35";

export function PartnerCTA() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true); setError("");
    try {
      await submitLead({ name: values.name, email: values.email, phone: values.phone, address: values.location, partner_type: values.type, organisation: values.organisation, homes_units: values.units, source: "contact", intent: "contact", consent: true, message: "Partnership enquiry" });
      setSent(true);
    } catch { setError("We couldn’t send your enquiry. Please try again or email sales@fibrehood.co.zw."); }
    finally { setBusy(false); }
  }

  return <section id="partner-enquiry" className="scroll-mt-20 bg-signal py-16 text-paper sm:py-20">
    <div className="container-lattice grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
      <div>
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Let’s connect your community</h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-paper/85">Tell us a little about your community or project and our partnerships team will be in touch.</p>
        <p className="mt-7 text-sm text-paper/75">You can also email us at</p>
        <a className="mt-1 inline-flex items-center gap-1 font-semibold text-loop underline underline-offset-4" href="mailto:sales@fibrehood.co.zw">sales@fibrehood.co.zw<ArrowRight className="h-4 w-4" /></a>
      </div>
      <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 sm:p-7">
        {sent ? <div role="status" className="min-h-72 rounded-2xl border border-white/20 bg-white/10 p-7"><CheckCircle2 className="h-8 w-8 text-loop" /><h3 className="mt-4 font-heading text-xl font-semibold">Thanks. We’ll be in touch.</h3><p className="mt-2 text-sm leading-relaxed text-paper/80">Your enquiry has been sent to our partnerships team.</p></div> : <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">I represent<select name="type" required className={`${INPUT} mt-1.5`} defaultValue=""><option value="" disabled>Select one</option><option>Association</option><option>Developer</option><option>Property manager</option></select></label>
          <label className="text-sm font-medium">Full name<input name="name" autoComplete="name" required className={`${INPUT} mt-1.5`} /></label>
          <label className="text-sm font-medium">Organisation<input name="organisation" required className={`${INPUT} mt-1.5`} /></label>
          <label className="text-sm font-medium">Location<input name="location" required className={`${INPUT} mt-1.5`} /></label>
          <label className="text-sm font-medium">Number of homes or units<input name="units" inputMode="numeric" required className={`${INPUT} mt-1.5`} /></label>
          <label className="text-sm font-medium">Mobile / WhatsApp<input name="phone" type="tel" autoComplete="tel" required className={`${INPUT} mt-1.5`} /></label>
          <label className="text-sm font-medium sm:col-span-2">Email<input name="email" type="email" autoComplete="email" required className={`${INPUT} mt-1.5`} /></label>
          <div className="sm:col-span-2">{error && <p role="alert" className="mb-3 text-sm text-paper">{error}</p>}<button type="submit" disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-loop px-6 text-sm font-bold text-signal transition-colors hover:bg-loop-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper disabled:cursor-wait disabled:opacity-60">{busy ? "Sending…" : "Send enquiry"}<ArrowRight className="h-4 w-4" aria-hidden="true" /></button></div>
        </form>}
      </div>
    </div>
  </section>;
}

export default PartnerCTA;
