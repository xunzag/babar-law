import Image from "next/image";
import ArrowLink from "@/components/ArrowLink";
import Reveal from "@/components/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { turkeyPartners } from "@/lib/content";

// Destination spotlight for Turkey, where the firm works with the Viya
// law firm in Istanbul. Routes are described generally; thresholds change, so the
// figures are confirmed in consultation.
const routes = [
  {
    title: "Citizenship by investment",
    body: "Turkish citizenship through the purchase of real estate, currently from USD 400,000, held for at least three years. Spouse and children under 18 can be included.",
  },
  {
    title: "Residence permits",
    body: "Short-term residence through property ownership, and family residence for spouses and children of residents.",
  },
  {
    title: "Business and investment",
    body: "Company formation, business and work routes, and property purchases handled with Viya in Istanbul.",
  },
];

export default function TurkeySpotlight() {
  return (
    <section id="turkey" className="relative overflow-hidden bg-ink scroll-mt-20">
      <div className="absolute inset-0">
        <Image src="/assets/destinations/turkey.jpg" alt="" fill sizes="100vw" className="object-cover object-[center_40%] opacity-35" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,12,18,0.97)_0%,rgba(10,12,18,0.85)_50%,rgba(10,12,18,0.55)_100%)]" />
      </div>
      <div className="relative max-w-[1400px] mx-auto px-[clamp(16px,4vw,40px)] py-[clamp(72px,10vw,130px)] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-x-[clamp(40px,6vw,96px)] gap-y-12 items-center">
        <Reveal>
          <div className="eyebrow mb-5">Destination spotlight</div>
          <h2 className="m-0 font-display font-medium text-white text-[clamp(36px,5vw,68px)] leading-[1] tracking-[-0.04em]">
            Turkey.
            <span className="block text-gold-light">Residence and citizenship through investment.</span>
          </h2>
          <p className="m-0 mt-7 text-cream/70 text-[17px] leading-[1.8] max-w-[520px]">
            A short flight from Pakistan and one of the most direct routes to a second citizenship. Babar Law Associates
            advises on Turkish residence, citizenship and property investment together with the Viya law firm in Istanbul, from the
            first consultation to the title deed.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ArrowLink href="/book" variant="solid">
              Book a consultation
            </ArrowLink>
            <ArrowLink href="/practice-areas/residency-by-investment" variant="outline">
              Residency by investment
            </ArrowLink>
          </div>
          <div className="mt-11 pt-7 border-t border-cream/12 max-w-[520px]">
            <div className="text-[12.5px] text-cream/50 mb-5">Our partners in Istanbul</div>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
              {turkeyPartners.map((p) => (
                <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} (opens in a new tab)`} className="opacity-80 hover:opacity-100 transition-opacity">
                  <Image src={p.logo} alt={p.name} width={p.w} height={p.h} className="h-auto w-[176px]" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
        <Stagger className="grid gap-3" stagger={0.08}>
          {routes.map((r, i) => (
            <StaggerItem key={r.title}>
              <div className="flex gap-6 border border-cream/12 bg-ink/60 backdrop-blur-sm p-[clamp(22px,2.6vw,30px)]">
                <span className="font-display text-gold text-[14px] tabular-nums pt-1">0{i + 1}</span>
                <div>
                  <h3 className="m-0 text-white text-[20px] font-medium tracking-[-0.01em] mb-2">{r.title}</h3>
                  <p className="m-0 text-cream/65 text-[15px] leading-[1.7]">{r.body}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
          <p className="m-0 text-cream/45 text-[12.5px] leading-relaxed">
            Investment thresholds and rules are set by the Turkish government and can change; current requirements are
            confirmed in consultation.
          </p>
        </Stagger>
      </div>
    </section>
  );
}
