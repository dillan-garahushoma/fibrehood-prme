const NETWORK_PARTNERS = [
  { name: "Partner One", src: "/images/partners/partner-1.png" },
  { name: "Partner Two", src: "/images/partners/partner-2.png" },
  { name: "Partner Three", src: "/images/partners/partner-3.png" },
  { name: "Partner Four", src: "/images/partners/partner-4.png" },
];

function LogoSet({ suffix = "" }) {
  return NETWORK_PARTNERS.map(({ name, src }) => <li key={`${suffix}${name}`} className="flex h-40 w-96 shrink-0 items-center justify-center px-10 sm:px-12">
    <img src={src} alt={suffix ? "" : name} aria-hidden={suffix ? "true" : undefined} loading="lazy" className="max-h-32 max-w-full object-contain" />
  </li>);
}

export function PartnerNetwork() {
  return <section aria-labelledby="network-partners-title" className="overflow-hidden bg-fog py-14 sm:py-16">
    <div className="container-lattice"><h2 id="network-partners-title" className="font-heading text-2xl font-bold tracking-tight text-signal sm:text-3xl">Built with trusted partners</h2></div>
    <div className="partner-marquee group mt-7 border-y border-line py-4" aria-label="Fibrehood network partners">
      <ul className="partner-marquee__track flex w-max items-center" role="list"><LogoSet /><LogoSet suffix="copy-" /></ul>
    </div>
  </section>;
}

export default PartnerNetwork;
