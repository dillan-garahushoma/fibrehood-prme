import { Infinity as InfinityIcon, Wrench, Zap } from "lucide-react";
import { ACTIVATION_FEES } from "@/data/plans";

const BENEFITS = [
  { icon: InfinityIcon, title: "Unlimited data", description: "Seamless browsing, streaming, gaming and working from home." },
  { icon: Wrench, title: "Free installation", description: "We handle the setup so you can connect hassle-free." },
  { icon: Zap, title: "Activation from US$" + ACTIVATION_FEES.home, description: "One-time fee applied at signup." },
];

export default function MoreThanInternet() {
  return (
    <section
      aria-label="Included with Fibrehood"
      className="relative isolate overflow-hidden bg-fog py-10 sm:py-14"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-loop/70" />
      <div className="container-lattice">
        <ul className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="group relative flex min-h-32 items-center gap-5 rounded-[22px] border border-loop/35 bg-loop/10 px-5 py-6 shadow-[0_22px_48px_-18px_rgba(7,34,72,0.28),0_6px_14px_-8px_rgba(7,34,72,0.16)] transition-[box-shadow,transform] duration-300 motion-reduce:transition-none motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_28px_56px_-18px_rgba(7,34,72,0.34),0_9px_18px_-8px_rgba(7,34,72,0.18)] sm:min-h-44 sm:flex-col sm:items-center sm:justify-center sm:gap-4 sm:px-7 sm:text-center"
            >
              <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-loop text-signal shadow-[0_7px_16px_-7px_rgba(7,34,72,0.32)] transition-transform duration-300 motion-reduce:transition-none motion-safe:group-hover:scale-105 sm:h-16 sm:w-16">
                <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div className="min-w-0 sm:max-w-[19rem]">
                <h2 className="font-heading text-left text-xl font-bold tracking-tight text-signal sm:text-center sm:text-2xl">{title}</h2>
                <p className="mt-1.5 max-w-[28ch] text-sm leading-relaxed text-ink-soft sm:mx-auto sm:text-center">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
