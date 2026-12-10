import React from "react";
import { cn } from "@/lib/utils";
import { SITE } from "@/data/site";

/**
 * Uses the supplied Fibrehood wordmark file with the shared site tagline.
 */
export function Logo({ className, tone = "ink", loopClass = "text-loop", showTagline = true, taglineClass }) {
  const tagColor = tone === "light" ? "text-paper/60" : "text-ink-soft";
  const logoSource = tone === "light" ? "/white1.png" : "/images/fibrehood-infinity-wordmark.png";

  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <img src={logoSource} alt="Fibrehood" className="h-7 w-[136px] object-cover object-center" />
      {showTagline && (
        <span
          className={cn(
            "mt-1 font-body text-[0.62em] font-medium tracking-wide",
            tagColor,
            taglineClass
          )}
        >
          {SITE.tagline}
        </span>
      )}
    </span>
  );
}

export default Logo;
