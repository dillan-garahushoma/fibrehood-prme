import { Users, Building2, Home } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";

const AUDIENCES = [
  { icon: Users, title: "Residents’ associations", points: ["No cost to the community", "Fibre to every home", "Adds property value"] },
  { icon: Building2, title: "Property developers", points: ["Pre-wired during construction", "Faster sales", "Turnkey management"] },
  { icon: Home, title: "Property managers & body corporates", points: ["Zero cost to the body corporate", "Full building install", "Ongoing local support"] },
];

export function AudienceCards() {
  return <section className="bg-paper py-16 sm:py-20">
    <div className="container-lattice">
      <Reveal><h2 className="font-heading text-3xl font-bold tracking-tight text-signal sm:text-4xl">Built for your community or project</h2></Reveal>
      <div className="mt-9 grid gap-4 lg:grid-cols-3">
        {AUDIENCES.map(({ icon: Icon, title, points }, index) => <Reveal key={title} delay={index * 0.06}>
          <article className="h-full rounded-2xl border border-line bg-white p-6 sm:p-7">
            <Icon className="h-7 w-7 text-signal" strokeWidth={1.8} aria-hidden="true" />
            <h3 className="mt-5 max-w-[18ch] font-heading text-xl font-semibold leading-snug text-signal">{title}</h3>
            <ul className="mt-5 space-y-3">
              {points.map((point) => <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-ink"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-loop" />{point}</li>)}
            </ul>
          </article>
        </Reveal>)}
      </div>
    </div>
  </section>;
}

export default AudienceCards;
