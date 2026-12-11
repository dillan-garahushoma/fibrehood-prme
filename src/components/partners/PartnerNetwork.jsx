const NETWORK_PARTNERS = [
  { name: "African Fibre Networks", src: "/images/partners/african-fibre-networks.jpg" },
  { name: "Bandwidth & Cloud Services Group", src: "/images/partners/bcs-ea.jpg" },
  { name: "Powertel Communications", src: "/images/partners/powertel.png" },
  { name: "Liquid Home", src: "/images/partners/zolconnect.jpg" },
];

function LogoSet({ suffix = "" }) {
  return NETWORK_PARTNERS.map(({ name, src }) => <li key={`${suffix}${name}`} className="flex h-28 w-64 shrink-0 items-center justify-center px-8 sm:px-10">
    <img src={src} alt={suffix ? "" : name} aria-hidden={suffix ? "true" : undefined} loading="lazy" className="max-h-20 max-w-full object-contain" />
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
