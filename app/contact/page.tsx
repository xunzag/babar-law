import Reveal from "@/components/Reveal";
import ContactHero from "@/components/heroes/ContactHero";
import ConsentMap from "@/components/ConsentMap";
import ContactForm from "@/components/ContactForm";
import { WhatsAppIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { callLines, offices, firm } from "@/lib/content";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/site";
import Link from "next/link";
import { booking } from "@/lib/booking";
import { ReviewStrip } from "@/components/ReviewInvite";

export const metadata: Metadata = pageMeta({
  title: "Book a Legal Consultation in Karachi or Online",
  description:
    "Send an enquiry about immigration, Golden Visa, litigation, banking or corporate matters, or speak with Ghulam Shabbir Babar on WhatsApp, by email or by phone. Replies usually within one business day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div>
      <JsonLd data={breadcrumbLd([{ name: "Consultation", path: "/contact" }])} />
      <ContactHero />

      {/* Paid consultations come first: advice is given in a booked consultation */}
      <section className="max-w-[1400px] mx-auto px-[clamp(16px,4vw,40px)] pt-[clamp(50px,8vw,84px)]">
        <Reveal>
          <Link
            href="/book"
            className="group grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] gap-6 items-center bg-gold text-ink p-[clamp(26px,4vw,44px)] transition-transform duration-500 hover:-translate-y-1"
          >
            <div>
              <div className="text-[12px] font-semibold tracking-[0.22em] uppercase mb-3 text-ink/70">Paid consultation · {booking.minutes} minutes</div>
              <div className="font-display font-medium text-[clamp(26px,3.4vw,40px)] leading-[1.08] tracking-[-0.03em]">
                Book a consultation with Mr. Babar
              </div>
              <p className="m-0 mt-3 text-ink/75 text-[15.5px] max-w-[640px]">
                PKR {booking.feePKR.toLocaleString("en-US")} in Pakistan · USD {booking.feeUSD} from abroad · in Karachi, by video or by phone. Choose a time and pay by bank transfer.
              </p>
            </div>
            <span className="justify-self-start md:justify-self-end bg-ink text-cream px-6 py-4 text-[14px] font-medium inline-flex items-center gap-3">
              Choose a time <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </Reveal>
      </section>

      {/* The enquiry form: general questions */}
      <section className="max-w-[1400px] mx-auto px-[clamp(16px,4vw,40px)] py-[clamp(50px,8vw,84px)]">
        <Reveal className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-[clamp(36px,6vw,72px)] items-start">
          <div className="lg:sticky lg:top-28">
            <div className="eyebrow mb-4">
              General enquiry
            </div>
            <h2 className="font-display font-medium text-[clamp(28px,3.6vw,38px)] mb-5 text-white leading-[1.2]">
              Send a query
            </h2>
            <p className="text-cream/60 text-base leading-relaxed font-light mb-9">
              Tell us what your matter is about, and the form adjusts to ask
              for the details most relevant to that area of practice.
            </p>
            <div className="grid gap-5">
              {[
                ["Confidential", "Reviewed personally by Mr. Babar, never outsourced."],
                ["Advice by consultation", "Legal advice is given in a booked, paid consultation."],
                ["Fast response", "Replies within one business day, worldwide."],
              ].map(([title, body]) => (
                <div key={title} className="border-l border-gold/40 pl-5">
                  <div className="text-white text-[15px] mb-1">{title}</div>
                  <div className="text-cream/50 text-sm font-light leading-relaxed">
                    {body}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative border border-gold/25 bg-ink-3 p-[clamp(22px,4vw,44px)]">
            <ContactForm />
          </div>
        </Reveal>
      </section>

      {/* Secondary: direct lines */}
      <section className="bg-ink-2 border-y border-gold/18">
        <div className="max-w-[1400px] mx-auto px-[clamp(16px,4vw,40px)] py-[clamp(50px,8vw,80px)]">
          <Reveal className="mb-9">
            <div className="eyebrow mb-3">
              Office lines
            </div>
            <h2 className="font-display font-medium text-[clamp(24px,3.2vw,32px)] text-white">
              For booked clients and urgent court matters
            </h2>
          </Reveal>

          <Reveal delay={0.05} className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            <a
              href={firm.whatsapp}
              target="_blank"
              rel="noopener"
              className="group lg:col-span-3 relative overflow-hidden bg-gold text-ink p-[clamp(28px,4vw,44px)] flex flex-col justify-between transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="relative flex items-start justify-between gap-6 mb-9">
                <div className="text-[11.5px] tracking-[0.28em] uppercase opacity-70">
                  Fastest reply
                </div>
                <WhatsAppIcon className="w-9 h-9 opacity-80" />
              </div>
              <div className="relative">
                <div className="font-display text-[clamp(26px,3.6vw,36px)] leading-[1.15] mb-3">
                  Message on WhatsApp
                </div>
                <div className="flex items-center gap-3 text-base font-medium">
                  <span>+92 300 2723976</span>
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </div>
              </div>
            </a>

            <a
              href={`mailto:${firm.email}?subject=Consultation%20request%20-%20Babar%20Law%20Associates&body=Please%20describe%20your%20matter%2C%20your%20country%20of%20residence%20and%20the%20outcome%20you%20are%20seeking.`}
              className="group lg:col-span-2 border border-gold/30 bg-ink-4 p-[clamp(28px,4vw,44px)] flex flex-col justify-between transition-colors duration-300 hover:border-gold hover:bg-ink-5"
            >
              <div className="flex items-start justify-between gap-6 mb-9">
                <div className="text-[11.5px] tracking-[0.28em] uppercase text-cream/60">
                  By email
                </div>
                <MailIcon className="w-8 h-8 text-gold" />
              </div>
              <div>
                <div className="font-display text-[clamp(22px,2.8vw,27px)] leading-[1.2] mb-3 text-white">
                  Write with your matter
                </div>
                <div className="flex items-center gap-3 text-[15px] text-gold">
                  <span>{firm.email}</span>
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </div>
              </div>
            </a>
          </Reveal>

          <Reveal
            delay={0.08}
            className="mt-5 border border-gold/20 bg-ink-4 divide-y divide-gold/12 sm:divide-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:divide-x sm:divide-gold/12"
          >
            {callLines.map((c) => (
              <a
                key={c.href}
                href={c.href}
                className="group flex items-center gap-4 px-6.5 py-6 transition-colors duration-300 hover:bg-ink-5"
              >
                <PhoneIcon className="w-5 h-5 text-gold shrink-0" />
                <div className="min-w-0">
                  <div className="text-cream/60 text-[10.5px] tracking-[0.22em] uppercase mb-1.5">
                    {c.label}
                  </div>
                  <div className="text-cream text-[15px] tracking-wide truncate group-hover:text-gold-light transition-colors">
                    {c.number}
                  </div>
                </div>
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Offices */}
      <section className="max-w-[1400px] mx-auto px-[clamp(16px,4vw,40px)] py-[clamp(52px,8vw,84px)]">
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5 mb-5">
          {offices.map((o) => (
            <div key={o.city} className="bg-ink-4 border border-gold/16 p-8.5">
              <div className="flex items-center gap-3 mb-4">
                <PinIcon className="w-5 h-5 text-gold shrink-0" />
                <div className="font-display text-2xl text-white">{o.city}</div>
              </div>
              <p className="m-0 mb-4 text-cream/65 text-[15.5px] leading-[1.75] font-light">
                {o.address}
              </p>
              <div className="text-gold text-[15px] leading-relaxed">
                {o.phones}
              </div>
            </div>
          ))}
        </Reveal>
        <Reveal delay={0.08} className="border border-gold/25 bg-ink-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <ConsentMap
            src="https://maps.google.com/maps?cid=3486306843400598280&output=embed&z=17"
            title="Babar Law Associates on Google Maps"
            directions="https://maps.google.com/?cid=3486306843400598280"
          />
          <div className="py-4.5 px-5 border-t border-gold/20 flex items-center justify-between gap-4 flex-wrap">
            <span className="text-cream/62 text-[14.5px] leading-relaxed font-light">
              Suite No. 305, 3rd Floor, Al-Ayesha Chambers, Passport Office,
              Saddar, Karachi
            </span>
            <a
              href="https://maps.google.com/?cid=3486306843400598280"
              target="_blank"
              rel="noopener"
              className="text-xs tracking-[0.16em] uppercase whitespace-nowrap"
            >
              Open in Google Maps →
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.12} className="mt-5">
          <ReviewStrip />
        </Reveal>
      </section>
    </div>
  );
}
