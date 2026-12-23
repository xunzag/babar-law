"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { lockScroll } from "@/components/SmoothScroll";
import { track } from "@/lib/analytics";
import { useConsent } from "@/lib/consent";
import { turkeyPartners } from "@/lib/content";

// Shown once per browser. Change the key to announce something new.
const SEEN_KEY = "bla-seen-turkey-2026";
// Pages where the visitor is already acting, or reading legal text.
const QUIET = ["/book", "/contact", "/privacy", "/cookies", "/terms"];

const facts = [
  { figure: "USD 400,000", label: "minimum property purchase" },
  { figure: "3 years", label: "minimum holding period" },
  { figure: "One family", label: "spouse and children under 18" },
];

const seen = () => {
  try {
    return localStorage.getItem(SEEN_KEY) !== null;
  } catch {
    return true; // storage blocked: never nag on every page
  }
};
const markSeen = () => {
  try {
    localStorage.setItem(SEEN_KEY, new Date().toISOString());
  } catch {}
};

// Ottoman pointed arch, in 0–1 units so it scales with the photograph.
const ARCH = "M0,1 V0.4 C0,0.21 0.33,0.17 0.5,0 C0.67,0.17 1,0.21 1,0.4 V1 Z";

/**
 * First-visit announcement for the Turkey practice. It waits for the cookie
 * choice so the two never compete, and on phones for the visitor to start
 * scrolling, since search engines penalise pop-ups that cover a page on
 * arrival.
 */
export default function TurkeyAnnouncement() {
  const pathname = usePathname();
  const consent = useConsent();
  const decided = Boolean(consent);
  const quiet = QUIET.some((p) => pathname === p);

  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [armed, setArmed] = useState(false); // mounted, photograph loading
  const [closing, setClosing] = useState(false);

  // Decide when to arm.
  useEffect(() => {
    if (armed || quiet || consent === undefined || seen()) return;
    const phone = window.matchMedia("(max-width: 767px)").matches;
    const arm = () => setArmed(true);
    const timer = window.setTimeout(arm, phone ? 14_000 : decided ? 1_600 : 9_000);
    const onScroll = () => {
      if (decided && window.scrollY > window.innerHeight * 0.7) arm();
    };
    if (phone) window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [armed, quiet, consent, decided]);

  const open = useCallback(() => {
    const d = dialog.current;
    if (!d || d.open || seen()) return;
    d.showModal();
    heading.current?.focus({ preventScroll: true });
    lockScroll(true);
    markSeen();
    track("turkey_popup", { action: "shown" });
  }, []);

  // Open even if the photograph is slow.
  useEffect(() => {
    if (!armed) return;
    const t = window.setTimeout(open, 2_500);
    return () => window.clearTimeout(t);
  }, [armed, open]);

  const finish = useCallback(() => {
    dialog.current?.close();
    lockScroll(false);
    setClosing(false);
    setArmed(false);
  }, []);

  const dismiss = () => {
    if (closing) return;
    track("turkey_popup", { action: "closed" });
    setClosing(true);
    window.setTimeout(finish, 260);
  };
  const follow = (action: string) => () => {
    track("turkey_popup", { action });
    finish();
  };

  if (!armed) return null;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="turkey-title"
      data-lenis-prevent
      data-closing={closing || undefined}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
      className="announce m-0 mt-auto md:m-auto w-full max-w-none md:w-[min(1060px,calc(100vw-48px))] max-h-[88dvh] md:max-h-[calc(100dvh-40px)] overflow-x-hidden overflow-y-auto overscroll-contain bg-ink-3 text-cream p-0 border-0 border-t md:border border-gold/35 shadow-[0_50px_140px_rgba(0,0,0,0.7)]"
    >
      <svg aria-hidden width="0" height="0" className="absolute">
        <clipPath id="turkey-arch" clipPathUnits="objectBoundingBox">
          <path d={ARCH} />
        </clipPath>
      </svg>

      {/* Zero-height sticky row: the button stays in reach when the panel scrolls */}
      <div className="sticky top-0 z-20 h-0">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-3 top-3 md:right-5 md:top-5 w-11 h-11 grid place-items-center bg-ink/80 border border-cream/20 text-cream/80 hover:text-white hover:border-gold transition-colors cursor-pointer"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
        {/* The Bosphorus through an arched window; a plain band on phones */}
        <div className="relative h-[178px] md:h-auto md:pl-10 md:pt-10">
          <div className="relative h-full md:min-h-[540px]">
            <svg
              aria-hidden
              viewBox="0 0 1 1"
              preserveAspectRatio="none"
              className="hidden md:block absolute -inset-x-3.5 -top-5 bottom-0 w-[calc(100%+28px)] h-[calc(100%+20px)] overflow-visible"
            >
              <path d={ARCH} fill="none" stroke="var(--color-gold)" strokeWidth="1.25" vectorEffect="non-scaling-stroke" className="announce-arch" />
            </svg>
            <div className="absolute inset-0 overflow-hidden md:[clip-path:url(#turkey-arch)]">
              <Image
                src="/assets/destinations/turkey.jpg"
                alt="Istanbul at sunset: the mosques of the old city above the Bosphorus and a passing ferry"
                fill
                loading="eager"
                onLoad={open}
                sizes="(max-width: 767px) 100vw, 460px"
                className="announce-photo object-cover object-[50%_38%] md:object-[60%_center]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,var(--color-ink-3)_100%)] md:bg-[linear-gradient(180deg,transparent_60%,rgba(10,13,19,0.55)_100%)]" />
            </div>
          </div>
        </div>

        <div className="relative px-5 pb-6 -mt-8 md:mt-0 md:py-12 md:pl-14 md:pr-12 flex flex-col justify-center">
          <p className="announce-in m-0 text-gold-light text-[14px] md:text-[15px]" style={{ animationDelay: "0.12s" }}>
            Now with partners in Istanbul
          </p>
          <h2
            id="turkey-title"
            ref={heading}
            tabIndex={-1}
            className="announce-in m-0 mt-2.5 md:mt-3 font-display font-medium text-white text-[clamp(33px,4.3vw,54px)] leading-[1.02] tracking-[-0.04em] outline-none text-balance"
            style={{ animationDelay: "0.18s" }}
          >
            Turkish citizenship, through property.
          </h2>
          <p className="announce-in m-0 mt-4 md:mt-5 text-cream/75 text-[15px] md:text-[16px] leading-[1.65] max-w-[460px]" style={{ animationDelay: "0.24s" }}>
            Babar Law Associates and the Viya law firm in Istanbul guide you from the first consultation in Karachi to the
            title deed in Turkey.
          </p>

          <dl className="announce-in m-0 mt-5 md:mt-7 grid grid-cols-3 border-y border-cream/12" style={{ animationDelay: "0.3s" }}>
            {facts.map((f, i) => (
              <div key={f.figure} className={`flex flex-col-reverse justify-end py-3.5 md:py-4 ${i ? "pl-3 md:pl-5 border-l border-cream/12" : "pr-2"}`}>
                <dt className="mt-1 text-cream/60 text-[12px] md:text-[13px] leading-snug">{f.label}</dt>
                <dd className="m-0 font-display font-medium text-gold-light text-[clamp(16px,1.75vw,21px)] tracking-[-0.02em] whitespace-nowrap">{f.figure}</dd>
              </div>
            ))}
          </dl>

          <div className="announce-in mt-5 md:mt-7 grid grid-cols-2 gap-2.5 md:gap-3" style={{ animationDelay: "0.36s" }}>
            {turkeyPartners.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("turkey_popup", { action: "partner" })}
                className="group flex flex-col justify-between gap-3 border border-cream/12 bg-ink/50 p-3.5 md:p-4.5 text-cream transition-colors hover:border-gold/60"
              >
                <Image src={p.logo} alt={p.name} width={p.w} height={p.h} loading="eager" className="h-auto w-full max-w-[164px]" />
                <span className="text-[12px] md:text-[13px] leading-snug text-cream/60 group-hover:text-cream/85 transition-colors">{p.line}</span>
              </a>
            ))}
          </div>

          <div className="announce-in mt-5 md:mt-7 grid md:flex gap-2.5 md:gap-3" style={{ animationDelay: "0.42s" }}>
            <Link
              href="/book"
              onClick={follow("book")}
              className="bg-gold text-ink px-6 py-4 text-[14.5px] font-medium text-center hover:bg-gold-light hover:text-ink transition-colors"
            >
              Book a consultation
            </Link>
            <Link
              href="/practice-areas/immigration-visas#turkey"
              onClick={follow("routes")}
              className="border border-cream/25 text-cream px-6 py-4 text-[14.5px] font-medium text-center hover:border-gold hover:text-gold-light transition-colors"
            >
              See the Turkey routes
            </Link>
          </div>
          <p className="announce-in m-0 mt-4 text-cream/50 text-[12px] leading-relaxed" style={{ animationDelay: "0.46s" }}>
            Requirements are set by the Turkish government and can change. Each application is decided by the Turkish
            authorities.
          </p>
        </div>
      </div>
    </dialog>
  );
}
