import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { SITE, whatsappLink } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/Logo";

const EXPLORE = [
  { label: "Service Plans", to: "/plans" },
  { label: "Coverage", to: "/coverage" },
  { label: "Partner With Us", to: "/partners" },
  { label: "About", to: "/about" },
  { label: "Support", to: "/faq" },
  { label: "Contact", to: "/contact" }
];
const HELP = [
  { label: "FAQ", to: "/faq" },
  { label: "Installation", to: "/faq?cat=installation" },
  { label: "Troubleshooting", to: "/faq?cat=router-wifi" },
  { label: "Billing", to: "/faq?cat=billing" }
];
const LEGAL = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms & Conditions", to: "/terms" }
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-signal-deep text-paper">
      <div className="container-lattice relative">
        <div className="grid gap-10 py-16 md:grid-cols-12 md:gap-8 md:items-start md:py-20">
          <div className="flex flex-col md:col-span-4">
            <Link to="/" aria-label="Fibrehood home" className="inline-flex w-fit">
              <Logo tone="light" showTagline={false} />
            </Link>
            <p className="mt-5 max-w-xs font-heading text-xl font-semibold tracking-tight text-paper">{SITE.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="accent" size="lg" className="h-10 px-4 text-sm hover:scale-[1.02]">
                <a href={whatsappLink("I'd like to get connected to Fibrehood.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </Button>
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-paper/10"
              >
                <Phone className="h-4 w-4" /> Call
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/50">Explore</h3>
            <ul className="mt-4 space-y-3">
              {EXPLORE.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-paper/70 transition-colors hover:text-loop">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/50">Help</h3>
            <ul className="mt-4 space-y-3">
              {HELP.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-paper/70 transition-colors hover:text-loop">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/50">Connect</h3>
            <ul className="mt-4 space-y-3 text-sm text-paper/70">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-loop" />
                <a href={`mailto:${SITE.email}`} className="hover:text-loop">{SITE.email}</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-loop" />
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-loop">{SITE.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-loop" />
                <span>{SITE.region}</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {SITE.social.map((social) => {
                const className = "rounded-full border border-paper/20 px-3 py-1.5 text-xs text-paper/70 transition-colors hover:border-loop hover:text-loop";
                return social.href ? (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={className}
                  >
                    {social.label}
                  </a>
                ) : (
                  <span
                    key={social.label}
                    aria-disabled="true"
                    title="Profile URL to be supplied by Fibrehood"
                    className={className + " cursor-not-allowed"}
                  >
                    {social.label}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-paper/15 py-6 text-xs text-paper/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE.legal.entity}. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            {LEGAL.map((l) => (
              <Link key={l.label} to={l.to} className="transition-colors hover:text-loop">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
