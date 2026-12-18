"use client";

import emailjs from "@emailjs/browser";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Dropdown from "@/components/Dropdown";
import { booking, checkReceipt, referenceCode, upcomingDays, type Check } from "@/lib/booking";
import { firm, matterTypes } from "@/lib/content";
import { track } from "@/lib/analytics";

const input =
  "w-full bg-ink-4 border border-gold/25 text-cream text-[15px] py-3.5 px-4.5 outline-none transition-colors duration-250 placeholder:text-cream/30 focus:border-gold";
const labelCls = "block text-gold text-[11.5px] tracking-[0.2em] uppercase mb-2.5";

const matterOptions = matterTypes.map((m) => ({ id: m.label, label: m.label }));
const modeOptions = booking.modes.map((m) => ({ id: m.id, label: m.label }));
// The screenshot stays in the browser (shown as a preview); the email carries
// the text read from it and the check results. Kept small for the preview.
const MAX_ATTACHMENT_CHARS = 64_000;

type Status = "idle" | "submitting" | "success" | "error";
type Receipt = { file: File; dataUrl: string; hash: string; text: string; checks: Check[]; score: number; verdict: string; reused: boolean };

function StepHead({ n, title, note }: { n: number; title: string; note?: string }) {
  return (
    <div className="flex items-baseline gap-4 mb-5">
      <span className="font-display text-gold text-[15px] tabular-nums">0{n}</span>
      <div>
        <h2 className="m-0 font-display font-medium text-white text-[clamp(20px,2vw,24px)] tracking-[-0.015em]">{title}</h2>
        {note && <p className="m-0 mt-1 text-cream/50 text-[14px] font-light">{note}</p>}
      </div>
    </div>
  );
}

/** Shrinks a screenshot to a small JPEG for the on-page preview. */
async function compress(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  for (const width of [720, 600, 500, 420]) {
    const scale = Math.min(1, width / bitmap.width);
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    for (const q of [0.7, 0.55, 0.42, 0.32]) {
      const url = canvas.toDataURL("image/jpeg", q);
      if (url.length <= MAX_ATTACHMENT_CHARS) return url;
    }
  }
  return canvas.toDataURL("image/jpeg", 0.25);
}

async function sha(file: File) {
  const buf = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
  return [...new Uint8Array(buf)].slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function readText(file: File): Promise<string> {
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("eng");
  try {
    const { data } = await worker.recognize(file);
    return data.text;
  } finally {
    await worker.terminate();
  }
}

function waNumber(phone: string, overseas: boolean) {
  let d = phone.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (!overseas && d.startsWith("0")) d = "92" + d.slice(1);
  return d;
}
const gcalStamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export default function BookingForm() {
  const [code, setCode] = useState("");
  const [days, setDays] = useState<ReturnType<typeof upcomingDays>>([]);
  const [dayKey, setDayKey] = useState("");
  // The reference code and the bookable days depend on the visitor's clock,
  // so they are set in the browser rather than in the prerendered page.
  useEffect(() => {
    const next = upcomingDays();
    /* eslint-disable react-hooks/set-state-in-effect */
    setCode(referenceCode());
    setDays(next);
    setDayKey(next[0]?.key ?? "");
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  const [slotKey, setSlotKey] = useState("");
  const [mode, setMode] = useState<string>(booking.modes[1].id);
  const [matter, setMatter] = useState(matterOptions[0].id);
  const [overseas, setOverseas] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [reading, setReading] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const localTz = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      return "Asia/Karachi";
    }
  }, []);
  const showLocal = localTz !== "Asia/Karachi";
  const day = days.find((d) => d.key === dayKey);
  const slot = day?.slots.find((s) => s.key === slotKey);
  const fee = overseas ? `USD ${booking.feeUSD}` : `PKR ${booking.feePKR.toLocaleString("en-US")}`;

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(""), 1600);
    } catch {}
  };

  async function onFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please upload a screenshot or photo of the receipt (an image file).");
      return;
    }
    setError("");
    setReading(true);
    setReceipt(null);
    try {
      const [dataUrl, hash] = await Promise.all([compress(file), sha(file)]);
      let text = "";
      try {
        text = await readText(file);
      } catch {
        text = "";
      }
      const result = checkReceipt(text, { code, overseas });
      let reused = false;
      try {
        const seen: string[] = JSON.parse(localStorage.getItem("bla-receipts") || "[]");
        reused = seen.includes(hash);
      } catch {}
      setReceipt({ file, dataUrl, hash, text, ...result, reused });
    } catch {
      setError("That image could not be read. Please try another screenshot.");
    } finally {
      setReading(false);
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    // Only the hidden field is treated as spam here: a paying client can be quick,
    // and a booking without a real receipt is caught by the checks anyway.
    if (String(form.get("website") ?? "").trim()) {
      setStatus("success");
      return;
    }
    if (!slot) return setError("Please choose a date and time.");
    if (!receipt) return setError("Please upload the payment screenshot.");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_BOOKING_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setError("Online booking is being set up. Please send the payment screenshot on WhatsApp with your reference code, and the office will confirm your time.");
      return;
    }

    setStatus("submitting");
    setError("");
    const name = String(form.get("name"));
    const email = String(form.get("email"));
    const phone = String(form.get("phone"));
    const country = String(form.get("country"));
    const modeLabel = booking.modes.find((m) => m.id === mode)!.label;
    const when = `${slot.dayLabel}, ${slot.timeLabel} (Pakistan time)`;
    const end = new Date(slot.start.getTime() + booking.minutes * 60_000);
    const confirmText = `Dear ${name}, your consultation with Ghulam Shabbir Babar (Babar Law Associates) is confirmed for ${when}, ${modeLabel.toLowerCase()}. Your payment (reference ${code}) has been received. Thank you.`;

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          client_name: name,
          client_email: email,
          reply_to: email,
          client_phone: phone,
          client_country: country,
          matter,
          mode: modeLabel,
          when,
          fee,
          reference: code,
          message: form.get("message"),
          verdict: `${receipt.verdict} (${receipt.score}/4)${receipt.reused ? " · this screenshot was already used on this device" : ""}`,
          checks: receipt.checks.map((c) => `${c.ok === null ? "?" : c.ok ? "✓" : "✗"} ${c.label}: ${c.detail}`).join("\n"),
          receipt_text: receipt.text.trim().slice(0, 1200) || "(no text could be read)",
          receipt_hash: receipt.hash,
          confirm_whatsapp: `https://wa.me/${waNumber(phone, overseas)}?text=${encodeURIComponent(confirmText)}`,
          confirm_email: `mailto:${email}?subject=${encodeURIComponent("Consultation confirmed · Babar Law Associates")}&body=${encodeURIComponent(confirmText)}`,
          calendar_link: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`Consultation: ${name}`)}&dates=${gcalStamp(slot.start)}/${gcalStamp(end)}&details=${encodeURIComponent(`${modeLabel}\n${matter}\n${phone} · ${email}\nRef ${code}`)}`,
        },
        { publicKey }
      );
      try {
        const seen: string[] = JSON.parse(localStorage.getItem("bla-receipts") || "[]");
        localStorage.setItem("bla-receipts", JSON.stringify([...seen, receipt.hash].slice(-20)));
      } catch {}
      track("booking_request", { matter, mode, overseas: overseas ? "yes" : "no", receipt_score: receipt.score });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-gold/40 bg-ink-4 p-[clamp(26px,4vw,44px)]">
        <div className="eyebrow mb-4">Request received</div>
        <div className="font-display text-[clamp(24px,3vw,32px)] text-white mb-4 leading-tight">Thank you. Your booking is with Mr. Babar&rsquo;s office.</div>
        <p className="m-0 text-cream/70 text-[16px] leading-relaxed">
          Once the payment is confirmed, you will receive a confirmation of your time by WhatsApp or email, usually the same
          working day. Keep your reference <span className="text-gold-light font-medium">{code}</span> for any questions.
        </p>
      </div>
    );
  }

  const wa = `${firm.whatsapp.split("?")[0]}?text=${encodeURIComponent(`Hello, I would like to book a paid consultation. My payment reference is ${code}.`)}`;

  return (
    <form onSubmit={submit} className="grid gap-[clamp(36px,5vw,52px)] min-w-0 [&>*]:min-w-0">
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      {/* 1. Details */}
      <section>
        <StepHead n={1} title="Your details" />
        <div className="grid gap-5">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-5">
            <input required name="name" placeholder="Full name" className={input} />
            <input required type="email" name="email" placeholder="Email address" className={input} />
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-5">
            <input required name="phone" placeholder="WhatsApp / phone number" className={input} />
            <input required name="country" placeholder="Country of residence" className={input} />
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              [false, `In Pakistan · PKR ${booking.feePKR.toLocaleString("en-US")}`],
              [true, `Overseas · USD ${booking.feeUSD}`],
            ].map(([v, l]) => (
              <button
                key={String(v)}
                type="button"
                onClick={() => {
                  setOverseas(v as boolean);
                  setReceipt(null);
                }}
                className={`px-4 py-2.5 text-[14px] border transition-colors ${overseas === v ? "bg-gold text-ink border-gold" : "border-gold/25 text-cream/70 hover:border-gold"}`}
              >
                {l as string}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-5">
            <div>
              <label className={labelCls}>Matter</label>
              <Dropdown label="Matter" options={matterOptions} value={matter} onChange={setMatter} />
            </div>
            <div>
              <label className={labelCls}>Consultation by</label>
              <Dropdown label="Consultation by" options={modeOptions} value={mode} onChange={setMode} />
            </div>
          </div>
          <textarea required name="message" rows={4} placeholder="Briefly, what do you need advice on?" className={input + " resize-none"} />
        </div>
      </section>

      {/* 2. Time */}
      <section>
        <StepHead n={2} title="Choose a time" note={`Monday to Friday, 3:00 to 7:00 pm Pakistan time · ${booking.minutes} minutes`} />
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 [scrollbar-width:thin]">
          {days.map((d) => (
            <button
              key={d.key}
              type="button"
              onClick={() => {
                setDayKey(d.key);
                setSlotKey("");
              }}
              className={`shrink-0 px-4 py-3 text-[13.5px] border transition-colors ${dayKey === d.key ? "bg-gold text-ink border-gold" : "border-gold/25 text-cream/75 hover:border-gold"}`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(118px,1fr))] gap-2">
          {day?.slots.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setSlotKey(s.key)}
              className={`py-3 text-[14px] border transition-colors ${slotKey === s.key ? "bg-gold text-ink border-gold" : "border-gold/25 text-cream/80 hover:border-gold"}`}
            >
              {s.timeLabel}
            </button>
          ))}
        </div>
        {slot && showLocal && (
          <p className="m-0 mt-3 text-cream/55 text-[13.5px]">
            That is {slot.start.toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true })} your time.
          </p>
        )}
      </section>

      {/* 3. Payment */}
      <section>
        <StepHead n={3} title={`Pay the consultation fee: ${fee}`} note="By bank transfer, Raast or mobile banking. Write the reference in the remarks." />
        <div className="border border-gold/30 bg-ink-4">
          {[
            ["Reference (write in remarks)", code || "…", true],
            ["Account title", booking.bank.title, false],
            ["Bank", `${booking.bank.bank}, ${booking.bank.branch}`, false],
            ["IBAN", booking.bank.iban, true],
            ...(overseas ? [["SWIFT / BIC", booking.bank.swift, true] as const] : []),
          ].map(([k, v, c]) => (
            <div key={k as string} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-4 border-b border-gold/15 last:border-b-0">
              <span className="text-cream/50 text-[13px] tracking-[0.04em]">{k}</span>
              <span className="flex items-center gap-3">
                <span className={`text-[15.5px] ${k === "Reference (write in remarks)" ? "text-gold-light font-semibold tracking-[0.12em]" : "text-white"}`}>{v}</span>
                {c && (
                  <button type="button" onClick={() => copy(k as string, String(v).replace(/\s/g, ""))} className="text-[12px] text-gold border border-gold/30 px-2 py-1 hover:border-gold">
                    {copied === k ? "Copied" : "Copy"}
                  </button>
                )}
              </span>
            </div>
          ))}
        </div>
        {overseas && (
          <p className="m-0 mt-3 text-cream/55 text-[13.5px] leading-relaxed">
            From abroad, an international bank transfer or a remittance service (such as Wise or Remitly) to the IBAN above
            works. The equivalent of USD {booking.feeUSD} in PKR is fine.
          </p>
        )}
      </section>

      {/* 4. Receipt */}
      <section>
        <StepHead n={4} title="Upload the payment screenshot" note="It should show the amount, the recipient, the date and your reference." />
        <label className="flex flex-col items-center justify-center gap-2 border border-dashed border-gold/40 bg-ink-4 px-6 py-9 text-center cursor-pointer hover:border-gold transition-colors">
          <span className="text-white text-[15px]">{receipt ? receipt.file.name : "Choose a screenshot"}</span>
          <span className="text-cream/45 text-[13px]">PNG or JPG, from your banking app</span>
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
        </label>
        {reading && <p className="m-0 mt-4 text-cream/70 text-[14px]">Reading your receipt…</p>}
        {receipt && (
          <div className="mt-5 grid grid-cols-[96px_minmax(0,1fr)] gap-5 items-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={receipt.dataUrl} alt="Your payment screenshot" className="w-24 border border-gold/20" />
            <ul className="m-0 p-0 list-none grid gap-2">
              {receipt.checks.map((c) => (
                <li key={c.id} className="flex gap-3 text-[14px] leading-snug">
                  <span className={c.ok ? "text-[#8fd19e]" : c.ok === null ? "text-cream/40" : "text-[#e6b37b]"}>{c.ok ? "✓" : c.ok === null ? "–" : "!"}</span>
                  <span className="text-cream/75">{c.detail}</span>
                </li>
              ))}
              {receipt.score < 3 && (
                <li className="text-cream/55 text-[13px] mt-1">
                  You can still send the request; the office checks every payment before confirming. A clearer screenshot
                  showing the reference speeds this up.
                </li>
              )}
            </ul>
          </div>
        )}
      </section>

      <div className="grid gap-4">
        <p className="m-0 text-cream/55 text-[13px] leading-relaxed">
          Your time is confirmed once the payment is received. A booking does not by itself create an advocate&ndash;client
          relationship for any matter beyond the consultation. See our{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
        {error && (
          <p className="m-0 text-[#e6867b] text-sm">
            {error}{" "}
            {status === "error" && (
              <a href={wa} target="_blank" rel="noopener" className="underline underline-offset-2">
                Open WhatsApp
              </a>
            )}
          </p>
        )}
        <button
          type="submit"
          disabled={status === "submitting" || reading}
          className="bg-gold text-ink py-4 px-9 text-[14px] font-medium transition-colors duration-300 hover:bg-gold-light disabled:opacity-60 disabled:cursor-not-allowed justify-self-start"
        >
          {status === "submitting" ? "Sending" : "Request booking"}
        </button>
      </div>
    </form>
  );
}
