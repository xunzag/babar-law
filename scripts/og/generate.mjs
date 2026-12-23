// Generates the link-preview image (Open Graph card) for every page into
// public/og/<key>.jpg, where <key> is the page path with "/" → "--"
// ("/" itself is "home"). lib/site.ts pageMeta() points each page at its file.
//
// Run after changing a page title or adding a page, practice area, article
// or gallery event:
//   npx -y -p playwright@1.56 node scripts/og/generate.mjs
// (set CHROMIUM_PATH if Playwright's own browser is not installed)
//
// Each kind of page has its own layout:
//   article   magazine cover: full-bleed photo, category, headline, byline
//   event     full-bleed photo with a date block, for gallery events
//   cover     cinematic cover with a call to action, for practice and section pages
//   framed    a photograph of people in a gold-edged frame beside the title
//   home      the Supreme Court at night, centred headline
//   portrait  the principal's portrait in an arched frame
//   seal      centred mark, for legal pages

import { chromium } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const { practicePages } = await import(path.join(root, "lib/practice.ts"));
const { articles } = await import(path.join(root, "lib/insights.ts"));
const { galleryEvents } = await import(path.join(root, "lib/content.ts"));

const PRINCIPAL = "/assets/team/ghulam-shabbir-babar.jpg";
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/**
 * @typedef {{ key: string; layout: "article" | "event" | "cover" | "framed" | "home" | "portrait" | "seal";
 *   eyebrow: string; title: string; sub?: string; image?: string; pos?: string;
 *   meta?: string; date?: string; cta?: string }} Card
 * @type {Card[]}
 */
const cards = [
  { key: "home", layout: "home", eyebrow: "Advocates & International Legal Consultants", title: "Litigation in Pakistan. Counsel across borders.", sub: "Karachi · New York · since 2004", image: "/assets/hero/supreme-court.jpg", pos: "center 45%" },
  { key: "about", layout: "portrait", eyebrow: "The Principal", title: "Ghulam Shabbir Babar", sub: "Attorney at Law, LLM (Europe) · M.A (US) · LLB (HU) · ADR, Mediator and Conciliator", image: PRINCIPAL, pos: "center 18%" },
  { key: "book", layout: "portrait", eyebrow: "Paid consultation · 30 minutes", title: "Book a consultation with Mr. Babar.", sub: "PKR 15,000 in Pakistan · USD 50 from abroad · In Karachi, by video or by phone", image: PRINCIPAL, pos: "center 18%" },
  { key: "contact", layout: "portrait", eyebrow: "Consultations", title: "Book a consultation in Karachi or online.", sub: "Every enquiry reviewed by Mr. Babar personally", image: PRINCIPAL, pos: "center 18%" },
  { key: "associates", layout: "framed", eyebrow: "The chambers", title: "Our lawyers.", sub: "Partners, Advocates of the High Court and advocates, Karachi", image: "/assets/gallery/photo-25.jpg", pos: "center 30%", cta: "Meet the chambers" },
  { key: "cases", layout: "cover", eyebrow: "Case portfolio", title: "A record before the High Court of Sindh.", image: "/assets/hero/gavel.jpg", pos: "center", cta: "View the cases" },
  { key: "experience", layout: "framed", eyebrow: "Experience", title: "Experience and appointments since 2004.", image: "/assets/gallery/photo-20.jpg", pos: "center 35%", cta: "Read the record" },
  { key: "international", layout: "cover", eyebrow: "International network", title: "Counsel across borders.", sub: "United States · Canada · Greece · Cyprus · Portugal · UAE", image: "/assets/destinations/usa.jpg", pos: "center 60%", cta: "Our partners" },
  { key: "gallery", layout: "framed", eyebrow: "Gallery", title: "At the courts, conferences and lectures.", image: "/assets/gallery/photo-13.jpg", pos: "center 35%", cta: "View the gallery" },
  { key: "faq", layout: "cover", eyebrow: "FAQ", title: "Questions clients ask, answered.", sub: "Immigration, Golden Visa and consultations", image: "/assets/hero/law-library.jpg", pos: "center 50%", cta: "Read the answers" },
  { key: "practice-areas", layout: "cover", eyebrow: "Practice areas", title: "Litigation, immigration, banking and more.", image: "/assets/hero/lady-justice.jpg", pos: "center 30%", cta: "Book a consultation" },
  { key: "insights", layout: "cover", eyebrow: "Insights", title: "Guides from the chambers.", sub: "Pakistani law, immigration and Golden Visa, explained", image: "/assets/hero/law-library.jpg", pos: "center 50%", cta: "Read the guides" },
  { key: "privacy", layout: "seal", eyebrow: "Legal", title: "Privacy policy" },
  { key: "cookies", layout: "seal", eyebrow: "Legal", title: "Cookie policy" },
  { key: "terms", layout: "seal", eyebrow: "Legal", title: "Terms of use & disclaimer" },
  ...practicePages.map((p) => ({ key: `practice-areas--${p.slug}`, layout: "cover", eyebrow: "Practice area", title: p.title, sub: "Babar Law Associates · Karachi", image: p.hero, pos: p.heroPos, cta: "Book a consultation" })),
  ...galleryEvents.map((e) => ({ key: `gallery--${e.slug}`, layout: "event", eyebrow: e.short, title: e.title, sub: e.place, image: e.photos[e.cover ?? 0].src, pos: "center 30%", date: e.date })),
  ...articles.map((a) => ({ key: `insights--${a.slug}`, layout: "article", eyebrow: a.category, title: a.title, image: a.image, pos: a.imagePos, meta: `${a.readMinutes} min read` })),
];

const asset = async (p) => {
  const buf = await readFile(path.join(root, "public", p));
  const type = p.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${buf.toString("base64")}`;
};
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const font = `data:font/woff2;base64,${(await readFile(path.join(root, "scripts/og/inter-tight-latin.woff2"))).toString("base64")}`;
const mark = await asset("/assets/babar-law-mark.png");
const principal = await asset(PRINCIPAL);

const base = `
@font-face { font-family: "Inter Tight"; src: url(${font}) format("woff2"); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #0a0c12; font-family: "Inter Tight", sans-serif; color: #f3ede2; overflow: hidden; position: relative; }
.bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.frame { position: absolute; inset: 22px; border: 1px solid rgba(201,161,90,0.32); pointer-events: none; z-index: 5; }
.brand { display: flex; align-items: center; gap: 14px; }
.brand img { height: 38px; }
.brand b { display: block; font-size: 16px; font-weight: 650; letter-spacing: 0.22em; color: #fff; }
.brand span { display: block; font-size: 10.5px; font-weight: 600; letter-spacing: 0.34em; color: #c9a15a; margin-top: 4px; }
.eyebrow { display: inline-flex; align-items: center; gap: 14px; color: #d9bd85; font-size: 15px; font-weight: 600; letter-spacing: 0.24em; text-transform: uppercase; }
.eyebrow i { width: 34px; height: 2px; background: #c9a15a; }
.chip { display: inline-block; background: #c9a15a; color: #0a0c12; font-size: 13.5px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; padding: 9px 14px 8px; }
h1 { font-weight: 700; color: #fff; letter-spacing: -0.035em; line-height: 1.04; }
.url { font-size: 16px; color: rgba(243,237,226,0.75); letter-spacing: 0.01em; }
`;

const brand = `<div class="brand"><img src="${mark}"><div><b>BABAR LAW</b><span>ASSOCIATES</span></div></div>`;

const layouts = {
  // Magazine cover: the article's own photograph across the whole card.
  article: (c, img) => `<style>${base}
.shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(10,12,18,0.94) 0%, rgba(10,12,18,0.78) 42%, rgba(10,12,18,0.15) 80%), linear-gradient(0deg, rgba(10,12,18,0.85) 0%, transparent 45%); }
.top { position: absolute; left: 64px; right: 64px; top: 56px; display: flex; justify-content: space-between; align-items: center; z-index: 3; }
.tag { font-size: 14px; font-weight: 600; letter-spacing: 0.3em; color: rgba(243,237,226,0.8); display: flex; gap: 12px; align-items: center; }
.tag i { width: 26px; height: 2px; background: #c9a15a; }
.main { position: absolute; left: 64px; bottom: 60px; width: 800px; z-index: 3; }
h1 { font-size: 58px; margin: 22px 0 28px; }
.by { display: flex; align-items: center; gap: 16px; }
.by img { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; object-position: center 15%; border: 2px solid #c9a15a; }
.by b { display: block; font-size: 19px; font-weight: 600; color: #fff; }
.by span { display: block; font-size: 15px; color: rgba(243,237,226,0.7); margin-top: 3px; }
</style>
<img class="bg" src="${img}" style="object-position:${c.pos || "center"}"><div class="shade"></div><div class="frame"></div>
<div class="top">${brand}<div class="tag"><i></i>INSIGHTS</div></div>
<div class="main"><span class="chip">${esc(c.eyebrow)}</span><h1 id="t">${esc(c.title)}</h1>
<div class="by"><img src="${principal}"><div><b>Ghulam Shabbir Babar</b><span>Attorney at Law, LLM (Europe) · ${esc(c.meta || "")}</span></div></div></div>`,

  // Event: the photograph with a date block, like a ticket stub.
  event: (c, img) => {
    const d = new Date(c.date);
    return `<style>${base}
.shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(10,12,18,0.95) 0%, rgba(10,12,18,0.85) 40%, rgba(10,12,18,0.1) 75%), linear-gradient(0deg, rgba(10,12,18,0.6), transparent 40%); }
.top { position: absolute; left: 64px; top: 56px; z-index: 3; }
.main { position: absolute; left: 64px; bottom: 60px; width: 640px; z-index: 3; display: flex; gap: 30px; align-items: flex-end; }
.date { flex: none; width: 132px; border: 1.5px solid #c9a15a; text-align: center; padding: 16px 0 14px; background: rgba(10,12,18,0.5); }
.date b { display: block; font-size: 64px; font-weight: 700; line-height: 0.95; color: #fff; letter-spacing: -0.03em; }
.date span { display: block; font-size: 15px; font-weight: 600; letter-spacing: 0.22em; color: #d9bd85; margin-top: 8px; }
h1 { font-size: 50px; margin: 18px 0 16px; }
.place { font-size: 18px; color: rgba(243,237,226,0.75); display: flex; gap: 10px; align-items: center; }
.place i { width: 8px; height: 8px; border-radius: 50%; background: #c9a15a; }
</style>
<img class="bg" src="${img}" style="object-position:${c.pos || "center"}; left: 360px; width: 840px;"><div class="shade"></div><div class="frame"></div>
<div class="top">${brand}</div>
<div class="main"><div class="date"><b>${d.getUTCDate()}</b><span>${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}</span></div>
<div><span class="chip">Event · ${esc(c.eyebrow)}</span><h1 id="t">${esc(c.title)}</h1><div class="place"><i></i>${esc(c.sub || "")}</div></div></div>`;
  },

  // Cinematic cover with a call to action.
  cover: (c, img) => `<style>${base}
.shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(10,12,18,0.9) 0%, rgba(10,12,18,0.6) 55%, rgba(10,12,18,0.3) 100%), linear-gradient(0deg, rgba(10,12,18,0.75), transparent 50%); }
.top { position: absolute; left: 64px; right: 64px; top: 56px; display: flex; justify-content: space-between; align-items: center; z-index: 3; }
.main { position: absolute; left: 64px; top: 50%; transform: translateY(-46%); width: 820px; z-index: 3; }
h1 { font-size: 72px; margin: 24px 0 0; }
.sub { margin-top: 20px; font-size: 22px; color: rgba(243,237,226,0.78); }
.bottom { position: absolute; left: 64px; right: 64px; bottom: 56px; display: flex; justify-content: space-between; align-items: center; z-index: 3; }
.cta { background: #c9a15a; color: #0a0c12; font-size: 17px; font-weight: 650; padding: 15px 22px; display: flex; gap: 12px; }
</style>
<img class="bg" src="${img}" style="object-position:${c.pos || "center"}"><div class="shade"></div><div class="frame"></div>
<div class="top">${brand}<div class="url">babarlawassociates.com</div></div>
<div class="main"><div class="eyebrow"><i></i>${esc(c.eyebrow)}</div><h1 id="t">${esc(c.title)}</h1>${c.sub ? `<div class="sub">${esc(c.sub)}</div>` : ""}</div>
<div class="bottom"><div class="url">Karachi · New York</div><div class="cta">${esc(c.cta || "Book a consultation")} <span>→</span></div></div>`,

  // A photograph of people, framed beside the title rather than behind it.
  framed: (c, img) => `<style>${base}
body { background: radial-gradient(circle at 80% 50%, rgba(201,161,90,0.16), transparent 55%), #0a0c12; }
.left { position: absolute; left: 64px; top: 56px; bottom: 56px; width: 560px; display: flex; flex-direction: column; z-index: 3; }
.mid { margin: auto 0; }
h1 { font-size: 60px; margin: 24px 0 0; }
.sub { margin-top: 20px; font-size: 20px; line-height: 1.45; color: rgba(243,237,226,0.72); }
.cta { align-self: flex-start; background: #c9a15a; color: #0a0c12; font-size: 16px; font-weight: 650; padding: 13px 20px; }
.pic { position: absolute; right: 84px; top: 92px; width: 470px; height: 430px; z-index: 2; }
.pic::before { content: ""; position: absolute; inset: 0; transform: translate(16px, 16px); border: 1.5px solid #c9a15a; }
.pic img { position: relative; width: 100%; height: 100%; object-fit: cover; }
</style>
<div class="frame"></div>
<div class="left">${brand}<div class="mid"><div class="eyebrow"><i></i>${esc(c.eyebrow)}</div><h1 id="t">${esc(c.title)}</h1>${c.sub ? `<div class="sub">${esc(c.sub)}</div>` : ""}</div><div class="cta">${esc(c.cta || "Book a consultation")} →</div></div>
<div class="pic"><img src="${img}" style="object-position:${c.pos || "center"}"></div>`,

  // Home: the Supreme Court at night, centred.
  home: (c, img) => `<style>${base}
.shade { position: absolute; inset: 0; background: radial-gradient(ellipse at center, rgba(10,12,18,0.55), rgba(10,12,18,0.88) 75%); }
.main { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; z-index: 3; padding: 0 170px; }
.main > img { height: 74px; margin-bottom: 22px; }
.name { font-size: 20px; font-weight: 650; letter-spacing: 0.4em; color: #fff; margin-bottom: 30px; padding-left: 0.4em; }
h1 { font-size: 74px; }
.sub { margin-top: 26px; font-size: 17px; font-weight: 600; letter-spacing: 0.3em; color: #d9bd85; text-transform: uppercase; }
</style>
<img class="bg" src="${img}" style="object-position:${c.pos || "center"}"><div class="shade"></div><div class="frame"></div>
<div class="main"><img src="${mark}"><div class="name">BABAR LAW ASSOCIATES</div><h1 id="t">${esc(c.title)}</h1><div class="sub">${esc(c.sub || "")}</div></div>`,

  // The principal's portrait in an arched, gold-edged frame.
  portrait: (c, img) => `<style>${base}
body { background: radial-gradient(circle at 78% 50%, rgba(201,161,90,0.18), transparent 55%), #0a0c12; }
.left { position: absolute; left: 64px; top: 56px; bottom: 56px; width: 640px; display: flex; flex-direction: column; z-index: 3; }
.mid { margin: auto 0; }
h1 { font-size: 62px; margin: 24px 0 0; }
.sub { margin-top: 22px; font-size: 20px; line-height: 1.45; color: rgba(243,237,226,0.72); }
.arch { position: absolute; right: 96px; top: 70px; width: 330px; height: 490px; z-index: 2; }
.arch::before { content: ""; position: absolute; inset: 0; transform: translate(16px, 16px); border: 1.5px solid #c9a15a; border-radius: 165px 165px 0 0; }
.arch img { position: relative; width: 100%; height: 100%; object-fit: cover; border-radius: 165px 165px 0 0; }
</style>
<div class="frame"></div>
<div class="left">${brand}<div class="mid"><div class="eyebrow"><i></i>${esc(c.eyebrow)}</div><h1 id="t">${esc(c.title)}</h1>${c.sub ? `<div class="sub">${esc(c.sub)}</div>` : ""}</div><div class="url">babarlawassociates.com · Karachi · New York</div></div>
<div class="arch"><img src="${img}" style="object-position:${c.pos || "center"}"></div>`,

  // Legal pages: centred mark, no photograph.
  seal: (c) => `<style>${base}
body { background: radial-gradient(circle at 50% 42%, rgba(201,161,90,0.16), transparent 60%), #0a0c12; }
.main { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; z-index: 3; }
.main img { height: 96px; margin-bottom: 34px; }
h1 { font-size: 64px; margin-top: 20px; }
.url { margin-top: 34px; }
</style>
<div class="frame"></div>
<div class="main"><img src="${mark}"><div class="eyebrow"><i></i>${esc(c.eyebrow)}<i></i></div><h1 id="t">${esc(c.title)}</h1><div class="url">Babar Law Associates · babarlawassociates.com</div></div>`,
};

// Longest a title may run, in lines, per layout.
const maxLines = { article: 3, event: 3, cover: 3, framed: 3, home: 2, portrait: 3, seal: 2 };

const only = process.argv[2]; // optional: generate only keys containing this text
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const c of cards) {
  if (only && !c.key.includes(only)) continue;
  const img = c.image ? await asset(c.image) : null;
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"></head><body>${layouts[c.layout](c, img)}</body></html>`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  // Shrink long titles until they fit the layout's line budget.
  await page.evaluate((lines) => {
    const t = document.getElementById("t");
    let size = parseFloat(getComputedStyle(t).fontSize);
    const lh = () => parseFloat(getComputedStyle(t).lineHeight);
    while (t.scrollHeight > lh() * lines + 2 && size > 34) t.style.fontSize = `${(size -= 2)}px`;
  }, maxLines[c.layout]);
  const out = path.join(root, "public/og", `${c.key}.jpg`);
  await writeFile(out, await page.screenshot({ type: "jpeg", quality: 88 }));
  console.log("og", c.key);
}
await browser.close();
