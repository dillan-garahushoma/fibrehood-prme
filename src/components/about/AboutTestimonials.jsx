import { DEV_TESTIMONIALS } from "@/data/testimonials";

const FEATURED = DEV_TESTIMONIALS.slice(0, 3);

export default function AboutTestimonials() {
  return (
    <section aria-labelledby="about-testimonials-heading" className="bg-paper py-20 sm:py-24">
      <div className="container-lattice">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-signal/70">Customer voices</p>
            <h2 id="about-testimonials-heading" className="mt-3 font-heading text-3xl font-bold leading-tight tracking-tight text-signal sm:text-4xl">
              What a dependable connection can change
            </h2>
          </div>
          <p className="max-w-2xl border-l-2 border-loop pl-5 text-sm leading-relaxed text-ink-soft sm:text-base">
            These are sample testimonials for design review, not verified customer reviews.
          </p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {FEATURED.map((item, index) => (
            <blockquote
              key={item.id}
              className={`flex min-h-64 flex-col justify-between rounded-2xl p-6 shadow-[0_18px_38px_-30px_rgba(7,34,72,0.55)] transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${index === 1 ? "bg-signal text-paper lg:translate-y-6" : "bg-fog text-signal"}`}
            >
              <p className="text-base leading-relaxed">“{item.review}”</p>
              <footer className={`mt-8 border-t pt-4 text-sm font-semibold ${index === 1 ? "border-paper/20 text-paper" : "border-signal/15 text-signal"}`}>
                <cite className="not-italic">{item.name}</cite>
                <span className={`mt-1 block text-xs font-medium ${index === 1 ? "text-paper/70" : "text-ink-soft"}`}>
                  {item.role} · {item.location} · sample
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
