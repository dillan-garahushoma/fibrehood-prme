import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { entranceContainer, entranceItem } from "@/components/common/Reveal";
import { HeroFibreWaves } from "./HeroFibreWaves";
import { PLANS } from "@/data/plans";
import { motion, useReducedMotion } from "framer-motion";

const STARTING_PRICE = Math.min(...PLANS.filter((p) => p.segment === "home").map((p) => p.price));

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[82svh] overflow-hidden bg-[#0B1B33] text-paper sm:min-h-[86svh] lg:min-h-[88vh]">
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/hero-family-3person.jpg"
          alt="Family enjoying fibre internet at home"
          fittingType="fill"
          className="block h-full w-full object-cover object-right lg:object-[center_right] max-lg:scale-[1.03]"
        />
        <HeroFibreWaves />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1B33]/85 via-[#0B1B33]/60 via-45% to-transparent lg:from-[#0B1B33] lg:via-[#0B1B33]/92 lg:via-45% lg:to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B1B33]/70 to-transparent" />
      </div>

      <motion.div
        className="container-lattice relative z-20 flex min-h-[82svh] flex-col justify-start pt-44 pb-14 sm:min-h-[86svh] sm:pt-40 sm:pb-20 lg:min-h-[88vh] lg:grid lg:grid-cols-[50%_50%] lg:items-center lg:pt-20 lg:pb-20"
        variants={entranceContainer}
        initial={reduce ? false : "hidden"}
        animate="show"
      >
<div className="relative z-10 my-0 flex min-h-[calc(82svh-11rem)] flex-1 flex-col sm:min-h-[calc(86svh-10rem)] lg:my-0 lg:block lg:min-h-0">
          <motion.h1
            variants={entranceItem}
            className="max-w-xl font-heading text-[2.35rem] font-extrabold leading-[1.08] tracking-tight text-paper drop-shadow-[0_2px_10px_rgba(7,34,72,0.7)] sm:text-5xl lg:text-[3.6rem]"
          >
            Fast, reliable fibre for your community
          </motion.h1>

          <motion.p variants={entranceItem} className="mt-3 max-w-md text-sm font-medium leading-relaxed text-paper/90 drop-shadow-[0_1px_4px_rgba(7,34,72,0.8)] sm:text-base">
            Affordable plans to suit every household.
          </motion.p>

          <motion.div variants={entranceItem} className="mt-6 sm:mt-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-paper/80 drop-shadow-[0_1px_4px_rgba(7,34,72,0.8)]">
              From
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-heading text-5xl font-black tracking-tight text-loop drop-shadow-[0_2px_14px_rgba(252,204,24,0.4)] sm:text-6xl">
                {"US$" + STARTING_PRICE}
              </span>
              <span className="text-lg font-semibold text-paper/90 drop-shadow-[0_1px_4px_rgba(7,34,72,0.8)]">
                /month
              </span>
            </div>
          </motion.div>

          <motion.div variants={entranceItem} className="mt-auto flex flex-col gap-3 pt-10 sm:flex-row sm:items-center sm:pt-12 lg:mt-8 lg:pt-0">
            <Link
              to="/signup"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-loop px-7 text-sm font-semibold text-on-yellow-button transition-all hover:bg-loop/90 hover:shadow-loop focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loop sm:w-auto"
            >
              Sign Up <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        <div className="pointer-events-none hidden lg:block" aria-hidden="true" />
      </motion.div>
    </section>
  );
}

export default Hero;
