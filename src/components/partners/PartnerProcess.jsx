import { Reveal } from "@/components/common/Reveal";

const STEPS = ["Understand", "Design", "Build", "Connect & support"];

export function PartnerProcess() {
  return <section className="bg-fog py-14 sm:py-16">
    <div className="container-lattice">
      <Reveal>
        <div className="text-center">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink-soft">How we work</p>
          <h2 className="font-heading mx-auto mt-2 max-w-3xl text-center text-3xl font-bold leading-tight tracking-tight text-signal sm:text-4xl">From first conversation to connected</h2>
        </div>
      </Reveal>
      <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((title, index) => <li key={title} className="flex min-h-28 flex-col items-center justify-center rounded-xl border border-line bg-white px-4 py-4 text-center shadow-[0_14px_28px_-24px_rgba(7,34,72,0.45)]">
          <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-signal font-heading text-xs font-bold tabular-nums text-paper">{index + 1}</span>
          <h3 className="mt-2 font-heading text-sm font-semibold leading-tight text-signal sm:text-base">{title}</h3>
        </li>)}
      </ol>
    </div>
  </section>;
}

export default PartnerProcess;
