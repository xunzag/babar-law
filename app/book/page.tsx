import type { Metadata } from "next";
import HeroFrame, { FadeIn } from "@/components/heroes/HeroFrame";
import SplitWords from "@/components/motion/SplitWords";
import BookingForm from "@/components/BookingForm";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { booking } from "@/lib/booking";
import { breadcrumbLd, pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Book a Paid Consultation with Ghulam Shabbir Babar",
  description: `Book a ${booking.minutes}-minute consultation with Ghulam Shabbir Babar, Attorney at Law, in Karachi, by video or by phone: PKR ${booking.feePKR.toLocaleString("en-US")} in Pakistan or USD ${booking.feeUSD} from abroad. Choose a time, pay by bank transfer and upload the receipt.`,
  path: "/book",
});

const includes = [
  ["Mr. Babar personally", "Every consultation is with Ghulam Shabbir Babar himself, never a junior."],
  ["Clear advice on your matter", "Your options, the likely route and the documents you need, with honest timelines."],
  ["A written next step", "If the firm can act for you, you leave knowing the scope and the fee for the work."],
];

export default function BookPage() {
  return (
    <div>
      <JsonLd data={breadcrumbLd([{ name: "Book a consultation", path: "/book" }])} />
      <HeroFrame crumb="Book a consultation" image="/assets/team/ghulam-shabbir-babar.jpg" imagePosition="object-[center_18%]">
        <div className="eyebrow mb-6 fade-rise">Paid consultation · {booking.minutes} minutes</div>
        <SplitWords
          text="Book a consultation."
          className="font-display font-medium text-white text-[clamp(44px,7vw,100px)] leading-[0.95] tracking-[-0.045em] mb-8"
        />
        <FadeIn delay={0.3}>
          <p className="m-0 text-cream/70 text-[clamp(16px,1.5vw,19px)] leading-[1.65] max-w-[560px]">
            Advice from Ghulam Shabbir Babar, in Karachi, by video or by phone. Choose a time, pay by bank transfer and
            upload the receipt; your time is confirmed once payment is received.
          </p>
        </FadeIn>
        <FadeIn delay={0.4} className="mt-9 flex flex-wrap gap-3">
          {[`PKR ${booking.feePKR.toLocaleString("en-US")} in Pakistan`, `USD ${booking.feeUSD} from abroad`, "Mon–Fri, 3–7 pm PKT"].map((t) => (
            <span key={t} className="border border-gold/40 text-gold-light text-[13.5px] px-4 py-2.5">
              {t}
            </span>
          ))}
        </FadeIn>
      </HeroFrame>

      <section className="max-w-[1400px] mx-auto px-[clamp(16px,4vw,40px)] py-[clamp(50px,8vw,90px)] grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-[clamp(36px,6vw,80px)] items-start">
        <div className="relative min-w-0 border border-gold/25 bg-ink-3 p-[clamp(18px,4vw,48px)]">
          <BookingForm />
        </div>
        <Reveal className="lg:sticky lg:top-28 grid gap-10">
          <div>
            <div className="eyebrow mb-4">What the consultation includes</div>
            <div className="grid gap-5">
              {includes.map(([t, b]) => (
                <div key={t} className="border-l border-gold/40 pl-5">
                  <div className="text-white text-[15.5px] mb-1">{t}</div>
                  <div className="text-cream/55 text-[14.5px] font-light leading-relaxed">{b}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-gold/20 bg-ink-4 p-7">
            <div className="text-white text-[15.5px] mb-2">Only a general question?</div>
            <p className="m-0 text-cream/60 text-[14.5px] leading-relaxed">
              Use the{" "}
              <Link href="/contact" className="text-gold-light underline underline-offset-2">
                enquiry form
              </Link>{" "}
              to tell us about your matter. Legal advice itself is given in a booked consultation.
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
