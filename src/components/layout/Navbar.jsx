import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, User, Gauge, MapPin, Info, Headset, Mail, Handshake, ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { NAV_LINKS } from "@/data/site";
import { useNavOverDark } from "@/hooks/useNavOverDark";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";


function ClientPortalLink({ className, onClick }) {
  return (
    <a
      href="https://fibrehood.splynx.app/portal/login"
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-loop",
        className
      )}
    >
      <User className="h-4 w-4" />
      Client Portal
    </a>
  );
}

export const MOBILE_ICONS = {
  "/plans": Gauge,
  "/coverage": MapPin,
  "/about": Info,
  "/partners": Handshake,
  "/faq": Headset,
  "/contact": Mail
};

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const location = useLocation();
  const hasPlansPageLogo = location.pathname === "/plans";
  // Transparent (light logo + white links) while over a dark hero;
  // light glass bar everywhere else so it stays visible.
  const overDark = useNavOverDark(location.pathname);
  const solid = !overDark || open;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const linkTone = (active) =>
    active
      ? (solid ? "text-signal" : "text-paper")
      : (solid ? "text-ink-soft hover:text-signal" : "text-paper/80 hover:text-paper");

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-all duration-300",
          solid ? "glass-nav border-b border-line/70 shadow-signal" : "bg-transparent"
        )}
      >
        <nav className="container-lattice flex h-12 items-center justify-between md:h-14">
          {hasPlansPageLogo ? (
            <span aria-hidden="true" className="block h-11 w-32 shrink-0" />
          ) : (
            <Link to="/" aria-label="Fibrehood home" className="shrink-0 lg:-ml-4">
              <Logo tone={solid ? "ink" : "light"} />
            </Link>
          )}

          <div className="hidden items-center gap-3 md:flex">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn("relative whitespace-nowrap text-xs font-medium transition-colors lg:text-sm", linkTone(active))}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-loop"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <ClientPortalLink className={cn("hidden xl:inline-flex", solid ? "text-ink-soft" : "text-paper/80")} />
            <Button asChild variant="accent" size="sm" className="rounded-full px-3 text-xs hover:scale-[1.03] lg:px-4 lg:text-sm">
              <Link to="/signup">Sign Up <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
            </Button>
          </div>

          <button
            type="button"
            ref={menuButtonRef}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors md:hidden",
              solid ? "text-signal hover:bg-fog" : "text-paper hover:bg-paper/10"
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            id="mobile-navigation"
            className="glass-nav border-b border-line/70 md:hidden"
          >
            <div className="container-lattice flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => {
                const active = location.pathname === link.to;
                const Icon = MOBILE_ICONS[link.to] || ArrowRight;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-fog",
                      active ? "text-signal" : "text-ink-soft"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                );
              })}
              <Link
                to="/signup"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-fog text-ink-soft"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
                Sign Up
              </Link>
              <a
                href="https://fibrehood.splynx.app/portal/login"
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-fog text-ink-soft"
              >
                <User className="h-5 w-5" />
                Client Portal
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
