import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronDown, Wifi, Gauge, Router, Settings, FileText, MapPin, MessageCircle, Phone, Mail, ArrowRight } from "lucide-react";
import { SUPPORT_ARTICLES, searchArticles } from "@/data/support";
import { SITE, WA_INTENTS } from "@/data/site";

const TOPICS = [
  { id: "no-internet", title: "No internet", icon: Wifi },
  { id: "slow-internet", title: "Slow internet", icon: Gauge },
  { id: "router-wifi", title: "Router & Wi-Fi", icon: Router },
  { id: "installation", title: "Installation", icon: Settings },
  { id: "billing", title: "Billing", icon: FileText },
  { id: "general", title: "Coverage", icon: MapPin },
];
const TOP_QUESTIONS = ["connection-dropped", "speeds-slower-than-plan", "change-wifi-password", "view-pay-bill", "how-long-installation", "available-in-my-area"];

export default function FAQ() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [openId, setOpenId] = useState(null);
  const filtered = useMemo(() => {
    let items = query.trim() ? searchArticles(query) : SUPPORT_ARTICLES;
    if (topic) items = items.filter((article) => article.categoryId === topic || article.category === topic);
    if (!query.trim() && !topic && !showAll) items = TOP_QUESTIONS.map((id) => SUPPORT_ARTICLES.find((item) => item.id === id)).filter(Boolean);
    return items;
  }, [query, topic, showAll]);

  return <>
    <section className="bg-signal px-5 pb-14 pt-20 text-paper sm:pb-16 sm:pt-24">
      <div className="container-lattice text-center">
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">How can we help?</h1>
        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            setTopic(null);
            if (query.trim()) setShowAll(true);
            setOpenId(null);
            document.getElementById("support-questions")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="relative mx-auto mt-8 max-w-2xl text-left"
        >
          <label htmlFor="support-search" className="sr-only">Search support answers</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
          <input id="support-search" type="search" value={query} onChange={(event) => { setQuery(event.target.value); setShowAll(true); setTopic(null); }} placeholder="Search for an answer" className="h-14 w-full rounded-xl border border-white bg-white pl-12 pr-28 text-base text-ink outline-none focus:border-loop focus:ring-2 focus:ring-loop" />
          <button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-loop px-4 py-2.5 text-sm font-semibold text-signal transition-colors hover:bg-loop-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">Search</button>
        </form>
      </div>
    </section>

    <section className="bg-paper py-12 sm:py-16">
      <div className="container-lattice">
        <h2 className="font-heading text-2xl font-bold text-signal sm:text-3xl">Browse by topic</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TOPICS.map(({ id, title, icon: Icon }) => <button key={id} type="button" aria-pressed={topic === id} onClick={() => { setQuery(""); setTopic(topic === id ? null : id); setShowAll(true); setOpenId(null); }} className={`flex min-h-24 flex-col items-start justify-between rounded-xl border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${topic === id ? "border-signal bg-fog" : "border-line bg-white hover:border-signal/40"}`}><Icon className="h-5 w-5 text-signal" strokeWidth={1.8} aria-hidden="true" /><span className="text-sm font-semibold text-signal">{title}</span></button>)}
        </div>
      </div>
    </section>

    <section id="support-questions" className="scroll-mt-20 bg-fog py-12 sm:py-16">
      <div className="container-lattice max-w-5xl">
        <div className="flex items-end justify-between gap-4"><h2 className="font-heading text-2xl font-bold text-signal sm:text-3xl">{query.trim() ? "Search results" : topic ? TOPICS.find((item) => item.id === topic)?.title : "Top questions"}</h2>{topic && <button type="button" onClick={() => setTopic(null)} className="text-sm font-semibold text-signal underline underline-offset-4">Clear topic</button>}</div>
        <p className="sr-only" aria-live="polite">{filtered.length} {filtered.length === 1 ? "answer" : "answers"} found</p>
        {filtered.length ? <div className="mt-6 space-y-2">
          {filtered.map((article) => <article key={article.id}>
            <div className="overflow-hidden rounded-xl border border-line bg-paper transition-colors">
              <h3><button type="button" aria-expanded={openId === article.id} aria-controls={`${article.id}-answer`} onClick={() => setOpenId(openId === article.id ? null : article.id)} className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold leading-snug text-signal transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-signal sm:px-6"><span>{article.question || article.title}</span><ChevronDown className={`h-5 w-5 shrink-0 text-signal transition-transform ${openId === article.id ? "rotate-180" : ""}`} aria-hidden="true" /></button></h3>
              {openId === article.id && <div id={`${article.id}-answer`} className="border-t border-line bg-white px-5 py-5 text-sm leading-7 text-ink sm:px-6"><div className="max-w-3xl"><p>{article.answer}</p>{article.steps?.length > 0 && <ol className="mt-4 list-decimal space-y-2 pl-5">{article.steps.map((step, index) => <li key={index}>{step}</li>)}</ol>}</div></div>}
            </div>
          </article>)}
        </div> : <p className="mt-6 rounded-xl border border-line bg-paper p-6 text-sm text-ink-soft">No answers found. Try another search or choose a topic.</p>}
        {!query.trim() && !topic && <button type="button" onClick={() => setShowAll((current) => !current)} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-signal px-5 text-sm font-semibold text-signal hover:bg-white">{showAll ? "Show top questions" : "See all questions"}<ArrowRight className="h-4 w-4" /></button>}
      </div>
    </section>

    <section className="bg-[#F2F5F8] py-7">
      <div className="container-lattice flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-signal">Existing customer? Pay bills and manage your account in the Client Portal.</p><a href="https://fibrehood.splynx.app/portal/login" target="_blank" rel="noreferrer" className="text-sm font-semibold text-signal underline underline-offset-4">Client Portal <ArrowRight className="inline h-4 w-4" /></a></div>
    </section>

    <section className="bg-signal py-14 text-paper sm:py-16">
      <div className="container-lattice">
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Still need help?</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <a href={WA_INTENTS.support()} target="_blank" rel="noreferrer" className="rounded-xl bg-loop p-6 text-signal transition-colors hover:bg-loop-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loop"><MessageCircle className="h-6 w-6" aria-hidden="true" /><h3 className="mt-4 font-heading text-lg font-semibold">WhatsApp us</h3><p className="mt-1 text-sm text-signal/80">Fastest reply</p></a>
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="rounded-xl border border-white/25 p-6 transition hover:bg-white/10"><Phone className="h-6 w-6 text-loop" /><h3 className="mt-4 font-heading text-lg font-semibold">Call {SITE.phone}</h3><p className="mt-1 text-sm text-paper/80">Mon–Sun, 8am–8pm</p></a>
          <Link to="/contact?topic=support" className="rounded-xl border border-white/25 p-6 transition hover:bg-white/10"><Mail className="h-6 w-6 text-loop" /><h3 className="mt-4 font-heading text-lg font-semibold">Send a message</h3><p className="mt-1 text-sm text-paper/80">We reply within 24 hours</p></Link>
        </div>
      </div>
    </section>
  </>;
}
