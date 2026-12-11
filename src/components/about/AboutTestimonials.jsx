import { DEV_TESTIMONIALS } from "@/data/testimonials";

const APPROVED = DEV_TESTIMONIALS
  .filter((item) => item.dev !== true && item.review?.trim() && item.name?.trim())
  .slice(0, 3);

export default function AboutTestimonials() {
  if (!APPROVED.length) return null;

  return (
    <section aria-labelledby="about-testimonials-heading" className="bg-fog py-16 sm:py-20">
      <div className="container-lattice">
        <h2 id="about-testimonials-heading" className="font-heading text-center text-3xl font-bold leading-tight tracking-[-0.03em] text-signal sm:text-4xl">What our customers say</h2>
        <div className="mt-9 grid gap-4 lg:grid-cols-3">
          {APPROVED.map((item) => {
            const details = [item.role, item.location].filter(Boolean).join(" · ");
            const photo = item.photo?.startsWith("/") ? item.photo : null;
            return (
              <blockquote key={item.id} className="flex min-h-64 flex-col justify-between rounded-xl border border-line bg-paper p-6 sm:p-7">
                <p className="text-base leading-relaxed text-signal sm:text-lg">&ldquo;{item.review}&rdquo;</p>
                <footer className="mt-8 flex items-center gap-3 border-t border-line pt-4">
                  {photo && <img src={photo} alt="" loading="lazy" className="h-11 w-11 shrink-0 rounded-full object-cover" />}
                  <div><cite className="not-italic text-sm font-semibold text-signal">{item.name}</cite>{details && <p className="mt-1 text-xs font-medium text-ink-soft">{details}</p>}</div>
                </footer>
              </blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}
