import { Monitor, Building2, Headphones, ArrowRight, Check } from "lucide-react";

const NAVY = "#072146";
const GOLD = "#FFCC00";

const FEATURES = [
  { icon: Monitor, label: "Dedicated Internet Access" },
  { icon: Building2, label: "Multiple Sites" },
  { icon: Headphones, label: "Priority Support" },
];

export default function EnterpriseConnectivity({
  imageSrc = "/images/enterprise-connectivity.jpg",
  imageAlt = "Modern enterprise corporate campus at dusk",
  onTalkToSolutionsTeam,
  ctaHref = "#solutions-team",
  variant = "standard",
}) {
  const CtaTag = onTalkToSolutionsTeam ? "button" : "a";

  if (variant === "home") {
    const homeFeatures = ["Dedicated internet access", "Multiple sites", "99.9% uptime", "Priority support"];
    return (
      <section className="bg-signal-deep py-14 text-paper sm:py-16">
        <div className="container-lattice">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-loop">Large enterprise</p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-paper sm:text-4xl lg:text-4xl">
                Connectivity built around your organisation
              </h2>
            </div>
            <a
              href={ctaHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-full bg-loop px-6 py-3 text-sm font-bold text-signal transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:px-8"
            >
              Talk to our solutions team <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-4 border-t border-paper/15 pt-6 sm:gap-x-9">
            {homeFeatures.map((feature) => (
              <li key={feature} className="inline-flex items-center gap-2 text-sm font-medium text-paper/90 sm:text-base">
                <Check aria-hidden="true" className="h-5 w-5 shrink-0 text-loop" strokeWidth={2.5} />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  if (variant === "plans") {
    return (
      <section className="bg-signal-deep py-14 text-paper sm:py-16">
        <div className="container-lattice flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-paper sm:text-4xl">Connectivity built around your organisation</h2>
            <p className="mt-2 text-sm font-semibold text-paper/80">Large enterprise</p>
            <p className="mt-3 text-xl font-semibold text-loop">Pricing on application</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3 lg:min-w-[42rem]">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 border-t border-paper/20 pt-4 sm:border-t-0 sm:border-l sm:pl-5 sm:pt-0">
                <Icon className="h-6 w-6 shrink-0 text-loop" strokeWidth={1.75} aria-hidden="true" />
                <span className="text-sm font-semibold text-paper">{label}</span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={onTalkToSolutionsTeam} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-loop px-6 text-sm font-bold text-signal transition-colors hover:bg-loop-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper">
            Talk to our solutions team <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-10">
      <div
        className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-cover bg-center px-8 py-12 sm:px-12 sm:py-16"
        style={{ backgroundImage: `url(${imageSrc})` }}
        role="img"
        aria-label={imageAlt}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to right, ${NAVY} 0%, rgba(7,33,70,0.65) 40%, rgba(7,33,70,0.15) 75%, rgba(7,33,70,0) 100%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-lg">
          <h2 className="mb-4 text-3xl font-extrabold text-white sm:text-4xl">
            Large Enterprise
          </h2>
          <p className="mb-8 text-base font-medium leading-relaxed text-white/90">
            Tailored, high-performance solutions for your organisation.
          </p>

          <div className="mb-9 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex flex-col items-center text-center">
                  <Icon
                    className="mb-2 h-7 w-7"
                    style={{ color: GOLD }}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold leading-snug text-white">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          <CtaTag
            href={onTalkToSolutionsTeam ? undefined : ctaHref}
            onClick={onTalkToSolutionsTeam}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ backgroundColor: GOLD, color: NAVY }}
          >
            Talk to Our Solutions Team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </CtaTag>
        </div>
      </div>
    </section>
  );
}
