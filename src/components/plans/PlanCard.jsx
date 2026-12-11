import React, { useRef } from "react";
import { ArrowRight, ArrowLeftRight, MessageCircle, Check, Home, Building2 } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { formatSpeed } from "@/data/plans";
import { cn } from "@/lib/utils";

export function PlanCard({ plan, selected = false, onToggle, onSelectPackage, compact = false, catalog = false, fillOnEnter = false }) {
  const isBiz = plan.segment === "business";
  const isSymmetric = plan.download === plan.upload;
  const reduce = useReducedMotion();
  const fillRef = useRef(null);
  const fillInView = useInView(fillRef, { once: true, amount: 0.25 });
  const fillPopular = Boolean(compact && fillOnEnter && plan.popular && !reduce);

  if (compact) {
    const isHomePlan = plan.segment === "home";
    const heading = isHomePlan ? plan.name.replace(" Home Connect", "") : plan.name;
    return (
      <article ref={fillRef} className={cn(
        "group relative flex h-full min-h-[15rem] flex-col rounded-2xl border px-6 pb-6 pt-7 shadow-[0_18px_38px_-28px_rgba(7,34,72,0.38)] transition-transform duration-300",
        !reduce && "hover:-translate-y-1",
        fillPopular ? "border-line bg-paper text-paper" : plan.popular ? "border-signal bg-signal text-paper" : "border-line bg-paper text-signal"
      )}>
        {fillPopular && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 rounded-2xl bg-signal"
            initial={{ clipPath: "inset(100% 0 0)" }}
            animate={{ clipPath: fillInView ? "inset(0% 0 0)" : "inset(100% 0 0)" }}
            transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          />
        )}
        {plan.popular && (
          <span className="absolute -top-3 left-7 z-20 rounded-full bg-loop px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-signal shadow-[0_5px_14px_-8px_rgba(7,34,72,0.45)]">
            Most popular
          </span>
        )}
        <h3 className="relative z-10 font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-current">{heading}</h3>
        <p className={cn("relative z-10 mt-1 text-sm", plan.popular ? "text-paper/75" : "text-ink-soft")}>
          {isHomePlan ? "Home Connect" : plan.summary}
        </p>
        <div className="relative z-10 mt-5 flex items-baseline gap-2">
          <span className="font-heading text-4xl font-extrabold tracking-tight text-current">
            {plan.currency === "USD" ? "US$" : "$"}{plan.price}
          </span>
          <span className={cn("text-sm", plan.popular ? "text-paper/75" : "text-ink-soft")}>per month</span>
        </div>
        <div className={cn("relative z-10 mt-5 border-t pt-4", plan.popular ? "border-paper/20" : "border-line")}>
          <span className={cn(
            "inline-flex rounded-full px-3 py-1.5 text-xs font-bold",
            plan.popular ? "bg-loop/20 text-loop" : "bg-fog text-signal"
          )}>
            Up to {formatSpeed(plan.download)}
          </span>
          {isHomePlan && (
            <p className={cn("mt-2 text-sm leading-snug", plan.popular ? "text-paper/80" : "text-ink-soft")}>{plan.summary}</p>
          )}
        </div>
      </article>
    );
  }

  if (catalog) {
    const isBiz = plan.segment === "business";
    const displayName = isBiz ? plan.name.replace(" Business", "") : plan.name.replace(" Home Connect", "");
    const devices = plan.summary?.split("·")[0]?.trim();
    return (
      <article className={cn(
        "relative flex h-full min-h-[22rem] flex-col rounded-2xl border p-6 transition-transform duration-200 motion-safe:hover:-translate-y-1",
        isBiz ? "border-signal bg-signal text-paper" : plan.popular ? "border-signal bg-paper text-signal shadow-[0_18px_42px_-28px_rgba(7,34,72,0.38)]" : "border-line bg-paper text-signal"
      )}>
        {plan.popular && <span className="absolute right-5 top-5 rounded-full bg-loop px-3 py-1 text-xs font-bold text-signal">Most Popular</span>}
        <h3 className="max-w-[70%] font-heading text-xl font-bold leading-tight">{displayName}</h3>
        <div className="mt-6 flex items-baseline gap-1">
          <span className="font-heading text-4xl font-extrabold tracking-tight">US${plan.price}</span>
          <span className={cn("text-sm", isBiz ? "text-paper/75" : "text-ink-soft")}>/ month</span>
        </div>
        <div className={cn("mt-5 border-t pt-5", isBiz ? "border-paper/20" : "border-line")}>
          <p className={cn("text-xs font-semibold uppercase tracking-[0.12em]", isBiz ? "text-paper/70" : "text-ink-soft")}>Download speed</p>
          <p className="mt-1 font-heading text-3xl font-bold tabular-nums">{formatSpeed(plan.download)}</p>
          {devices && <p className={cn("mt-4 text-sm font-medium", isBiz ? "text-paper/90" : "text-ink")}>{devices}</p>}
          {isBiz && <p className="mt-4 text-sm font-medium text-paper/90">One-time activation: {plan.activation}</p>}
        </div>
        <button type="button" onClick={() => onSelectPackage?.(plan.id)} className={cn(
          "mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
          isBiz ? "bg-loop text-signal hover:bg-loop-soft focus-visible:outline-paper" : "bg-loop text-signal hover:bg-loop-soft focus-visible:outline-signal"
        )}>
          Choose plan <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </article>
    );
  }

  return (
    <div
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[24px] border bg-white/80 shadow-[0_18px_46px_-24px_rgba(7,34,72,0.3),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-300",
        plan.popular
          ? "border-loop/70 shadow-[0_20px_52px_-24px_rgba(7,34,72,0.32),0_0_24px_-16px_rgba(255,204,0,0.4),inset_0_1px_0_rgba(255,255,255,0.9)]"
          : "border-white/90 hover:border-signal/20 hover:shadow-[0_24px_54px_-24px_rgba(7,34,72,0.34),inset_0_1px_0_rgba(255,255,255,0.9)]",
        selected && "ring-2 ring-loop ring-offset-2 ring-offset-paper",
        !reduce && "hover:-translate-y-1"
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-44 bg-[radial-gradient(ellipse_at_top,rgba(255,204,0,0.28)_0%,rgba(255,204,0,0.12)_46%,transparent_78%)]"
      />
      {/* Most Popular — frosted corner pill matching the homepage carousel badge */}
      {plan.popular && (
        <motion.div
          initial={reduce ? false : { opacity: 0, x: 14, y: -6 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            zIndex: 6,
            overflow: "hidden",
            borderRadius: "0 18px 0 14px",
          }}
        >
          <div
            style={{
              position: "relative",
              padding: "7px 14px 7px 12px",
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.82) 0%, rgba(255,247,210,0.86) 100%)",
              backdropFilter: "blur(10px) saturate(150%)",
              WebkitBackdropFilter: "blur(10px) saturate(150%)",
              color: "#072248",
              fontSize: "0.56rem",
              fontWeight: 800,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              boxShadow: "0 6px 16px rgba(255,204,0,0.28)",
              borderLeft: "1px solid rgba(255,204,0,0.33)",
              borderBottom: "1px solid rgba(255,204,0,0.33)",
            }}
          >
            Most popular
            {!reduce && (
              <motion.div
                aria-hidden="true"
                initial={{ x: "-120%" }}
                animate={{ x: "220%" }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  repeatDelay: 2.2,
                  ease: "easeInOut",
                }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "40%",
                  height: "100%",
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)",
                  pointerEvents: "none",
                }}
              />
            )}
          </div>
        </motion.div>
      )}

      <div className="relative z-10 p-5 pb-4">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
            isBiz ? "bg-signal text-paper" : "bg-fog text-ink-soft"
          )}
        >
          {isBiz ? (
            <Building2 className="h-3.5 w-3.5" />
          ) : (
            <Home className="h-3.5 w-3.5" />
          )}
          {isBiz ? "SME" : "Home"}
        </span>

        <h3 className="mt-3 min-h-[2.75rem] font-heading text-xl font-bold leading-tight tracking-tight text-signal">
          {plan.name}
        </h3>

        {/* Speed — symmetric plans show one number + tag; asymmetric show both */}
        <div className="mt-3 grid min-h-[76px] grid-cols-2 gap-3 rounded-2xl bg-fog/75 p-3">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-soft">Download</span>
            <span className="display-mono mt-1 block whitespace-nowrap text-xl font-bold leading-none text-ink lg:text-lg 2xl:text-xl">{formatSpeed(plan.download)}</span>
          </div>
          <div className="border-l border-line pl-3">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-soft">Upload</span>
            <span className="display-mono mt-1 block whitespace-nowrap text-xl font-bold leading-none text-ink lg:text-lg 2xl:text-xl">{formatSpeed(plan.upload)}</span>
            {isSymmetric && (
              <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium text-signal">
                <ArrowLeftRight aria-hidden="true" className="h-3 w-3" /> Symmetric
              </span>
            )}
          </div>
        </div>

        {/* Price */}
        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-3xl font-bold tracking-tight text-signal">
            {plan.currency === "USD" ? "US$" : "$"}{plan.price}
          </span>
          <span className="text-sm text-ink-soft">/ {plan.cycle}</span>
        </div>
      </div>

      {/* Plan-differentiating features only — section header covers the shared inclusions */}
      {!compact && <div className="relative z-10 flex-1 p-5 pt-4">
        {plan.features?.length > 0 && (
          <ul className="space-y-3">
            {plan.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm leading-snug text-ink-soft"
              >
                <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>}

      {/* CTAs — checkbox compare + single primary action + quiet WhatsApp link */}
      {!compact && <div className="relative z-10 mt-auto p-5 pt-1">
        {onToggle && (
          <label className="mb-3 flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 text-sm text-ink-soft hover:text-signal">
            <input
              type="checkbox"
              checked={selected}
              onChange={() => onToggle(plan.id)}
              className="h-4 w-4 shrink-0 rounded border-line accent-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2"
            />
            {selected ? "Added to comparison" : "Add to comparison"}
          </label>
        )}

        <button
          type="button"
          onClick={() => onSelectPackage?.(plan.id)}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-loop px-4 py-3 text-sm font-bold text-on-yellow-button transition-colors hover:bg-loop-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2"
        >
          Choose this plan
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>

        <a
          href={WA_INTENTS.plan(plan.name)}
          target="_blank"
          rel="noreferrer"
          className="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-1.5 text-xs font-medium text-ink-soft hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2"
        >
          <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
          Talk to us on WhatsApp
        </a>
      </div>}
    </div>
  );
}

export default PlanCard;
