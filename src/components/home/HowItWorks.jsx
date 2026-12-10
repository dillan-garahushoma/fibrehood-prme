import React from "react";
import { Link } from "react-router-dom";
import { MapPin, ClipboardCheck, IdCard, Router, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const STEPS = [
  { icon: MapPin, title: "Check coverage", description: "Confirm availability for your area, building or community." },
  { icon: ClipboardCheck, title: "Choose a plan", description: "Pick the fibre package that best suits your needs." },
  { icon: IdCard, title: "Sign up", description: "Share your details and complete the simple registration steps." },
  { icon: Router, title: "Get connected", description: "Fibrehood schedules installation and activates your service." },
];

export function HowItWorks({ ctaHref = "/coverage", onCheckCoverage, ctaLabel = "Check coverage" }) {
  const reduce = useReducedMotion();
  const Action = onCheckCoverage ? "button" : Link;
  const actionProps = onCheckCoverage
    ? { type: "button", onClick: onCheckCoverage }
    : { to: ctaHref };

  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="container-lattice">
        <header className="mx-auto max-w-3xl text-center">
          <span className="eyebrow justify-center">
            <span className="h-px w-6 bg-loop" />
            How it works
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-signal sm:text-4xl">Get connected in 4 steps</h2>
        </header>

        <div className="relative mt-14">
          <ol className="grid gap-8 lg:grid-cols-4 lg:gap-5">
            {STEPS.map(({ icon: Icon, title, description }, index) => (
              <li key={title} className="relative min-w-0 pt-2 lg:pt-0">
                {index < STEPS.length - 1 && (
                  <span aria-hidden="true" className="pointer-events-none absolute left-full top-1/2 z-0 hidden h-2 w-5 -translate-y-1/2 lg:block">
                    <span className={`absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full ${reduce ? "bg-loop/70" : "bg-line/80"}`} />
                    {!reduce && (
                      <motion.span
                        className="absolute left-0 top-1/2 h-1.5 w-2.5 -translate-y-1/2 rounded-full bg-loop shadow-[0_0_10px_rgba(255,204,0,0.8)]"
                        initial={false}
                        whileInView={{ x: [0, 10], opacity: [0.15, 1, 0.15], scaleX: [0.7, 1.15, 0.7] }}
                        viewport={{ once: false, amount: 0.8 }}
                        transition={{ duration: 1.6, delay: index * 0.28, repeat: Infinity, repeatDelay: 0.15, ease: "linear" }}
                      />
                    )}
                  </span>
                )}
                <span className="absolute left-1/2 top-0 z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-signal text-lg font-bold text-paper shadow-[0_8px_18px_-7px_rgba(7,34,72,0.6)] ring-4 ring-paper">
                  {index + 1}
                </span>
                <div className="relative z-10 flex min-h-60 flex-col items-center justify-center rounded-2xl border border-line/80 bg-fog/55 px-5 pb-6 pt-12 shadow-[0_24px_54px_-24px_rgba(7,34,72,0.36),0_8px_20px_-10px_rgba(7,34,72,0.16)]">
                  <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-paper text-signal shadow-[0_6px_15px_-9px_rgba(7,34,72,0.3)]">
                    <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="text-center font-heading text-lg font-semibold text-signal">{title}</h3>
                  <p className="mt-2 max-w-[28ch] text-center text-sm leading-relaxed text-ink-soft">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-9 text-center">
          <Action
            {...actionProps}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-loop px-7 py-3 text-sm font-semibold text-on-yellow-button shadow-[0_8px_20px_-10px_rgba(7,34,72,0.42)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            {ctaLabel}<ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Action>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
