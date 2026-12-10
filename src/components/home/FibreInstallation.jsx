import React from "react";
import { Link } from "react-router-dom";
import { Home, Building2, Users, Briefcase, Network, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const AUDIENCES = [
  { icon: Home, title: "Homes" },
  { icon: Building2, title: "Apartments & Estates" },
  { icon: Users, title: "Communities" },
  { icon: Briefcase, title: "Businesses" },
];

export function FibreInstallation({ onExpressInterest, ctaHref = "/partners" }) {
  return (
    <section className="bg-fog py-16 lg:py-24">
      <div className="container-lattice grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
        <div>
          <span className="eyebrow">
            <span className="h-px w-6 bg-loop" />
            Fibre installation
          </span>
          <h2 className="mt-3 max-w-xl font-heading text-3xl font-bold leading-tight tracking-tight text-signal sm:text-4xl">Bring fibre to your community</h2>
          <ul className="mt-7 grid grid-cols-2 gap-2 sm:gap-3">
            {AUDIENCES.map(({ icon: Icon, title }) => (
              <li key={title} className="flex min-h-24 items-center gap-2 rounded-xl border border-line/80 bg-paper px-3 py-3 shadow-[0_12px_28px_-24px_rgba(7,34,72,0.38)] sm:gap-4 sm:px-5 sm:py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-fog text-signal sm:h-12 sm:w-12">
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="font-heading text-sm font-semibold leading-snug text-signal sm:text-base">{title}</h3>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            {onExpressInterest ? (
              <Button variant="accent" size="lg" onClick={onExpressInterest}>
                Express interest <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            ) : (
              <Button asChild variant="accent" size="lg">
                <Link to={ctaHref}>Express interest <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
              </Button>
            )}
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-fog shadow-[0_20px_46px_-30px_rgba(7,34,72,0.35)]">
          <img
            src="/images/collage-fibre-installation.png"
            alt="Fibrehood installation work in local communities"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-xl border border-line/60 bg-paper px-3 py-2 shadow-[0_12px_32px_-18px_rgba(7,34,72,0.28)] sm:bottom-6 sm:left-6 sm:right-6 sm:px-5 sm:py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-loop text-signal">
              <Network className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="whitespace-nowrap text-sm font-semibold leading-snug text-signal">Building a more connected Zimbabwe</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FibreInstallation;
