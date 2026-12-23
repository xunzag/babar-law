// Paid consultations: fee, hours and the account clients pay into.
// The booking page (/book) and the receipt checks read everything from here.

export const booking = {
  feePKR: 15000,
  feeUSD: 50,
  minutes: 30,
  // Pakistan time. Days are 1 (Monday) to 5 (Friday).
  days: [1, 2, 3, 4, 5],
  slots: ["15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30"],
  daysAhead: 21,
  modes: [
    { id: "office", label: "In person, Karachi office" },
    { id: "video", label: "Video call (WhatsApp / Zoom)" },
    { id: "phone", label: "Phone call" },
  ],
  bank: {
    title: "Ghulam Shabbir Babar",
    bank: "Habib Bank Limited (HBL)",
    branch: "High Court Branch, Karachi",
    iban: "PK56 HABB 0006 0679 4783 3201",
    swift: "HABBPKKA",
  },
} as const;

// Pakistan Standard Time has no daylight saving: always UTC+5.
const PKT_OFFSET_MIN = 5 * 60;

export type Slot = { key: string; start: Date; dayLabel: string; timeLabel: string };

/** Upcoming bookable days, each with its slots, in Pakistan time. */
export function upcomingDays(now = new Date()) {
  const out: { key: string; label: string; slots: Slot[] }[] = [];
  // Today in Pakistan, as a UTC-midnight date for arithmetic.
  const pkNow = new Date(now.getTime() + PKT_OFFSET_MIN * 60_000);
  const base = Date.UTC(pkNow.getUTCFullYear(), pkNow.getUTCMonth(), pkNow.getUTCDate());
  for (let i = 1; i <= booking.daysAhead; i++) {
    const day = new Date(base + i * 86_400_000);
    if (!(booking.days as readonly number[]).includes(day.getUTCDay())) continue;
    const key = day.toISOString().slice(0, 10);
    const label = day.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
    const slots = booking.slots.map((t) => {
      const [h, m] = t.split(":").map(Number);
      const start = new Date(base + i * 86_400_000 + (h * 60 + m - PKT_OFFSET_MIN) * 60_000);
      const timeLabel = start.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Karachi" });
      return { key: `${key}T${t}`, start, dayLabel: label, timeLabel };
    });
    out.push({ key, label, slots });
  }
  return out;
}

/** A short code the client writes in the transfer remarks. */
export function referenceCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O or 1/I
  let s = "";
  const rnd = new Uint32Array(5);
  crypto.getRandomValues(rnd);
  for (const n of rnd) s += chars[n % chars.length];
  return `BLA${s}`;
}

/* ------------------------------------------------------------------------- */
/* Receipt checks: what the text read from a payment screenshot tells us.     */
/* They pre-screen; Mr. Babar still confirms the money has arrived.           */
/* ------------------------------------------------------------------------- */

export type Check = { id: string; label: string; ok: boolean | null; detail: string };

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function findDates(text: string): Date[] {
  const t = text.toLowerCase();
  const found: Date[] = [];
  const push = (y: number, m: number, d: number) => {
    if (y < 100) y += 2000;
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31 && y >= 2020 && y <= 2100) found.push(new Date(Date.UTC(y, m - 1, d)));
  };
  // 18/12/2026, 18-12-2026, 18.12.26
  for (const m of t.matchAll(/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})\b/g)) push(+m[3], +m[2], +m[1]);
  // 2026-12-18
  for (const m of t.matchAll(/\b(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})\b/g)) push(+m[1], +m[2], +m[3]);
  // 18 Dec 2026, 18-Dec-2026
  for (const m of t.matchAll(/\b(\d{1,2})[\s\-]*([a-z]{3})[a-z]*[\s\-,]*(\d{2,4})\b/g)) {
    const mi = MONTHS.indexOf(m[2]);
    if (mi >= 0) push(+m[3], mi + 1, +m[1]);
  }
  // Dec 18, 2026
  for (const m of t.matchAll(/\b([a-z]{3})[a-z]*\s+(\d{1,2}),?\s+(\d{4})\b/g)) {
    const mi = MONTHS.indexOf(m[1]);
    if (mi >= 0) push(+m[3], mi + 1, +m[2]);
  }
  return found;
}

function amounts(text: string): number[] {
  return [...text.matchAll(/(\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?/g)].map((m) => Number(m[1].replace(/,/g, "")));
}

// Characters text recognition commonly confuses, folded together.
const fold = (s: string) => s.replace(/Z/g, "2").replace(/S/g, "5").replace(/B/g, "8").replace(/[OQD]/g, "0").replace(/[IL|]/g, "1").replace(/V/g, "U").replace(/G/g, "6");

/** True if the code appears in the text, allowing one misread character. */
function containsCode(compact: string, code: string) {
  const t = fold(compact);
  const c = fold(code);
  if (t.includes(c)) return true;
  for (let i = 0; i + c.length <= t.length; i++) {
    let diff = 0;
    for (let j = 0; j < c.length && diff <= 1; j++) if (t[i + j] !== c[j]) diff++;
    if (diff <= 1 && t.slice(i, i + 3) === c.slice(0, 3)) return true;
  }
  return false;
}

export function checkReceipt(text: string, opts: { code: string; overseas: boolean; now?: Date }): { checks: Check[]; score: number; verdict: string } {
  const now = opts.now ?? new Date();
  const upper = text.toUpperCase();
  const compact = upper.replace(/[^A-Z0-9]/g, "");
  const nums = amounts(text);

  const amountOk = opts.overseas
    ? nums.includes(booking.feeUSD) || nums.some((n) => n >= 12_000 && n <= 16_000) || nums.includes(booking.feePKR)
    : nums.includes(booking.feePKR);
  const recipientOk =
    /GHULAM|SHABBIR|BABAR/.test(upper) || compact.includes("7833201") || compact.includes("PK56HABB");
  const codeOk = containsCode(compact, opts.code);

  const dates = findDates(text);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const recent = dates.some((d) => today - d.getTime() <= 3 * 86_400_000 && d.getTime() - today <= 86_400_000);
  const dateOk: boolean | null = dates.length === 0 ? null : recent;

  const checks: Check[] = [
    {
      id: "amount",
      label: "Amount",
      ok: amountOk,
      detail: amountOk
        ? "The consultation fee appears on the receipt."
        : `No amount of ${opts.overseas ? `USD ${booking.feeUSD} (or its PKR equivalent)` : `PKR ${booking.feePKR.toLocaleString("en-US")}`} was found.`,
    },
    {
      id: "recipient",
      label: "Recipient",
      ok: recipientOk,
      detail: recipientOk ? "Mr. Babar's name or account appears on the receipt." : "The recipient's name or account was not found.",
    },
    {
      id: "reference",
      label: "Reference",
      ok: codeOk,
      detail: codeOk ? `Reference ${opts.code} appears on the receipt.` : `Reference ${opts.code} was not found in the remarks.`,
    },
    {
      id: "date",
      label: "Date",
      ok: dateOk,
      detail: dateOk === null ? "No date could be read." : dateOk ? "The transfer is dated within the last 3 days." : "The transfer date is older than 3 days.",
    },
  ];
  const score = checks.filter((c) => c.ok).length;
  const verdict =
    score === 4
      ? "Strong: every detail matches"
      : score === 3
        ? "Good: most details match"
        : score === 2
          ? "Check carefully"
          : "Unverified: does not look like a matching payment";
  return { checks, score, verdict };
}
