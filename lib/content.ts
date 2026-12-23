export const firm = {
  name: "Babar Law Associates",
  principal: "Ghulam Shabbir Babar",
  tagline: "Advocates & International Consultants",
  email: "ghulam.babar123@gmail.com",
  whatsapp: "https://wa.me/923002723976?text=Hello%2C%20I%20would%20like%20to%20book%20a%20paid%20consultation%20with%20Mr.%20Babar.",
  websites: ["www.babarlawassociates.com", "www.lawofficesofmanuelbquintal.com"],
  // Google Business Profile: write-a-review link and the public listing.
  review: "https://g.page/r/CQjz51Ka2WEwECE/review",
  // Opens the profile in Google Maps (the app on phones), reviews one tap away.
  reviews: "https://www.google.com/maps/search/?api=1&query=Babar%20Law%20Associates&query_place_id=ChIJyTVdRAQ_sz4RCPPnUprZYTA",
  maps: "https://maps.google.com/?cid=3486306843400598280",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/associates", label: "Associates" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/cases", label: "Cases" },
  { href: "/experience", label: "Experience" },
  { href: "/international", label: "International" },
  { href: "/gallery", label: "Gallery" },
  { href: "/insights", label: "Insights" },
  { href: "/faq", label: "FAQ" },
  { href: "/book", label: "Book a consultation" },
  { href: "/contact", label: "Contact" },
];

// Grouped primary navigation for the header — keeps the top bar to a
// handful of links by folding secondary pages under "The Firm".
export const headerNav: {
  label: string;
  href?: string;
  items?: { href: string; label: string }[];
}[] = [
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/associates", label: "Associates" },
  { href: "/cases", label: "Cases" },
  { href: "/international", label: "International" },
  { href: "/insights", label: "Insights" },
  {
    label: "The Firm",
    items: [
      { href: "/about", label: "About" },
      { href: "/experience", label: "Experience" },
      { href: "/gallery", label: "Gallery" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

// The chambers: partners, advocates and court staff of Babar Law Associates.
export type Member = {
  name: string;
  designation: string;
  role?: string;
  photo?: string;
  group: (typeof teamGroups)[number]["id"];
};

export const teamGroups = [
  { id: "partners", label: "Partners", blurb: "Leading the firm's practice in Karachi and its international work." },
  { id: "high-court", label: "Advocates of the High Court", blurb: "Enrolled to appear before the High Court of Sindh and its benches." },
  { id: "advocates", label: "Advocates", blurb: "Conducting matters before the district and subordinate courts." },
  { id: "staff", label: "Court & chambers", blurb: "Keeping filings, cause lists and hearings running on time." },
] as const;

export const principal = {
  name: "Ghulam Shabbir Babar",
  designation: "Attorney at Law, LLM (Europe) · M.A (US) · LLB (HU) · Recognized Counsellor and Agent (British Council) · ADR, Mediator and Conciliator",
  // Short form for bylines and tight spaces.
  short: "Attorney at Law, LLM (Europe)",
  role: "Principal & Partner",
  image: "/assets/team/ghulam-shabbir-babar.jpg",
};

export const associates: Member[] = [
  { name: "Shahmeer Ali Babar", designation: "Advocate High Court", role: "Associate Partner", group: "partners", photo: "/assets/team/shahmeer-ali-babar.jpg" },
  { name: "Ghulam Ali Sabayo", designation: "Advocate High Court", role: "Associate", group: "high-court", photo: "/assets/team/ghulam-ali-sabayo.jpg" },
  { name: "Kamran Khan", designation: "Advocate High Court", group: "high-court", photo: "/assets/team/kamran-khan.jpg" },
  { name: "Ms. Shaista Khan", designation: "Advocate High Court", group: "high-court" },
  { name: "Abdul Hameed Laghari", designation: "Advocate High Court", group: "high-court", photo: "/assets/team/abdul-hameed-laghari.jpg" },
  { name: "Nadeem Khoso", designation: "Advocate", group: "advocates" },
  { name: "Saghar Ali Babar", designation: "Advocate", group: "advocates", photo: "/assets/team/saghar-ali-babar.jpg" },
  { name: "Ms. Ambreen Naz", designation: "Advocate", group: "advocates" },
  { name: "Ms. Ramsha", designation: "Advocate", group: "advocates" },
  { name: "Shahzad Ali", designation: "Court Clerk", group: "staff" },
  { name: "Shahmeer Jamali", designation: "Court Clerk", group: "staff" },
];

// Associated counsel: advocates with their own practices who work with the
// chambers on particular matters. Shown apart from the firm's own members.
export const associatedCounsel = [
  { name: "Muhammad Habib Qureshi", designation: "Advocate Supreme Court", practice: "MHQ Law Firm, Peshawar", photo: "/assets/counsel/muhammad-habib-qureshi.jpg" },
  { name: "Waqarullah Korejo", designation: "Advocate Supreme Court", photo: "/assets/counsel/waqarullah-korejo.jpg" },
] as { name: string; designation: string; practice?: string; photo: string }[];

export const initials = (name: string) =>
  name
    .replace(/^Ms\.\s*/, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .join("");

export const callLines = [
  { label: "United States", number: "+1 (914) 557 7765", href: "tel:+19145577765" },
  { label: "USA / Canada", number: "001 202807 7206", href: "tel:0012028077206" },
  { label: "Pakistan", number: "+92 300 2723976", href: "tel:+923002723976" },
  { label: "Pakistan (alt.)", number: "+92 312 6850058", href: "tel:+923126850058" },
];

export const stats = [
  { value: "22 years", label: "In practice since 2004" },
  { value: "Karachi · New York", label: "Offices and associated counsel" },
  { value: "LLM (Europe)", label: "Bologna, Italy & Ghent, Belgium" },
  { value: "UBL Legal Panel", label: "Enlisted legal counsel, 2026" },
];

export const areasHome = [
  { num: "01", title: "Immigration & visas", body: "Global immigration consultancy for individuals and families, provided since 2004 through Babar Law Firm and associated counsel in New York." },
  { num: "02", title: "Citizenship & residency by investment", body: "Golden Visa and property-based residency routes in Greece and Cyprus, including government-approved developments in Larnaca." },
  { num: "03", title: "Banking & consumer law", body: "Counsel to United Bank Limited as part of its enlisted legal panel, covering banking, consumer and recovery matters." },
  { num: "04", title: "Corporate & commercial", body: "Agreements, contracts, mergers, acquisitions and privatisation of firms, corporations and banks." },
  { num: "05", title: "Litigation & constitutional petitions", body: "Criminal, civil, family, labour and service matters, including constitutional petitions before the courts of Pakistan." },
  { num: "06", title: "Mediation & ADR", body: "Negotiated settlement and alternative dispute resolution for commercial and family matters." },
];

export const areasFull = [
  { num: "01", title: "Immigration & visas", body: "Immigration consultancy provided globally since 2004, covering study, work, family and settlement routes, appeals and representation. Matters connected to the United States are handled together with the Law Offices of Manuel B. Quintal, P.C., New York.", tags: ["United States", "United Kingdom", "Canada", "European Union"] },
  { num: "02", title: "Citizenship & residency by investment", body: "Advice on property-based investment programmes, including the Greek Golden Visa programme and Cyprus permanent residency through government-approved developments in Larnaca, and citizenship by investment programmes such as Vanuatu and São Tomé and Príncipe through A+ Capital.", tags: ["Greece", "Cyprus", "Permanent residency", "Citizenship"] },
  { num: "03", title: "Banking & consumer law", body: "Babar Law Associates has been enlisted in the UBL Legal Panel Team and provides services in banking law, consumer law and related fields.", tags: ["Banking law", "Consumer law", "Recovery"] },
  { num: "04", title: "Corporate & commercial", body: "Drafting and negotiation of agreements and contracts, mergers, acquisitions and privatisation of firms, corporations and banks, together with ongoing commercial advice for companies operating across borders.", tags: ["Contracts", "M&A", "Privatisation"] },
  { num: "05", title: "Litigation", body: "Litigation practice since 2004 in criminal, civil, constitutional petitions, service matters, labour law and family law before the courts of Pakistan.", tags: ["Criminal", "Civil", "Constitutional", "Service matters"] },
  { num: "06", title: "Mediation & ADR", body: "Mediation and alternative dispute resolution, used where a negotiated outcome serves the client better than contested proceedings.", tags: ["Mediation", "ADR", "Settlement"] },
  { num: "07", title: "Academic & advisory", body: "Visiting professorships, LLM thesis supervision, curriculum advice and guest lectures, including work as Member Expert (Law) at the University of Sufism and Modern Sciences.", tags: ["Thesis supervision", "Guest lectures", "Advisory board"] },
];

export const recognition = [
  { src: "/assets/studyuk.png", alt: "Ghulam Shabbir Babar receiving a Study UK award at the British Council", title: "Study UK · British Council", meta: "Recognition at the GREAT Britain & Northern Ireland event" },
  { src: "/assets/cert-dla-2024.png", alt: "Certificate of appreciation, Dynamic Law Association, 2024", title: "Dynamic Law Association", meta: "Speaker, international scholarships webinar · 5 August 2024" },
  { src: "/assets/podium.png", alt: "Ghulam Shabbir Babar speaking at a university podium", title: "Guest lecture", meta: "University address on law and immigration" },
  { src: "/assets/emle.png", alt: "Ghulam Shabbir Babar with members of the Erasmus Mundus Students and Alumni Association", title: "Erasmus Mundus Association", meta: "Students and Alumni Association meeting, Brussels" },
];

export const gallery = [
  { src: "/assets/podium.png", alt: "Ghulam Shabbir Babar speaking at a university podium", title: "Guest lecture, university address" },
  { src: "/assets/studyuk.png", alt: "Study UK award presentation, British Council", title: "Study UK, British Council" },
  { src: "/assets/emle.png", alt: "Erasmus Mundus Students and Alumni Association meeting", title: "Erasmus Mundus Alumni Association, Brussels" },
  { src: "/assets/seminar.png", alt: "Conference proceedings, Karachi", title: "Conference proceedings, Karachi" },
];

export const certificates = [
  { src: "/assets/cert-dla-2024.png", alt: "Certificate of appreciation, Dynamic Law Association, August 2024", title: "Certificate of Appreciation · Dynamic Law Association. Speaker, “International Scholarship Opportunities and How to make quality applications for obtaining admissions and scholarships”, 5 August 2024." },
  { src: "/assets/cert-dla-webinar.png", alt: "Certificate of appreciation for webinar participation, Dynamic Law Association", title: "Certificate of Appreciation · Dynamic Law Association. Speaker, “How to obtain International Scholarships and How to make quality applications to undertake admission and scholarship in foreign universities”." },
];

export const academic = [
  "Visiting Professor & LLM Thesis Supervisor, Shaheed Zulfiqar Ali Bhutto University of Law, Karachi",
  "Visiting Professor, Government PIB Law College, Dadu, Sindh",
  "Subject Expert / Member Expert (Law), University of Sufism and Modern Sciences, Bhitshah, Sindh",
  "Visiting Professor, School of Law, University of Karachi (Jan – Sep 2025)",
];

export const education = [
  { school: "Alma Mater Studiorum – Università di Bologna", degree: "European Masters in Law and Economics (EMLE)", years: "2005 – 2006", note: "Erasmus Mundus scholarship. Thesis: “An Economic Analysis of Corporate Governance in the emerging enterprises world”, supervised by Professor Dr. A. Radwan, University of Hamburg." },
  { school: "Ghent University", degree: "EMLE, Law and Economics", years: "2005 – 2006", note: "Second term of the European Masters in Law and Economics, joint degree awarded with the University of Bologna in 2006." },
  { school: "Hamdard University", degree: "LLB, Law", years: "2001 – 2003", note: "Graduated from Hamdard School of Law, Karachi. Active in European legal research associations and the Erasmus Mundus alumni network." },
  { school: "University of Sindh", degree: "M.A, Economics", years: "1996 – 2000", note: "Gold Medalist and first position in the Faculty of Social Sciences, University of Sindh, Jamshoro. Member, Sindh University Volunteer Research Development." },
];

export const memberships = [
  "Equivalency granted by the National Committee of Accreditation, Federation of Law Societies of Canada; forthcoming member, Law Society of Ontario",
  "Active Member, RAND Institute, Washington, D.C., USA",
  "Member, European Corporate Governance Institute, Brussels, Belgium",
  "Member, The European Centre for Comparative Commercial & Company Law (Centrum C-Law.org), Krakow, Poland",
  "Erasmus Mundus Alumni Association, Brussels, Belgium",
  "Certificate Course in International Humanitarian Law, International Committee of the Red Cross (ICRC), Geneva",
  "Administrative Officer, British Council Advocacy Training Programme, Karachi (2004 to 2005)",
];

export const experience = [
  { period: "Dec 2026 to Present", place: "Istanbul, Turkey", role: "Partnership", org: "Viya Law Firm · Viya Legal", note: "Partnership with the Istanbul law firm founded by İsrafil Kahraman, on Turkish citizenship by investment, residence, company formation and property purchases." },
  { period: "Dec 2026 to Present", place: "Thessaloniki, Greece", role: "Cooperation Agreement", org: "Elysian Real Estate", note: "Private cooperation agreement with Elysian Real Estate, Evosmos, Thessaloniki, on referrals of clients for property purchases, sales and rentals in Greece." },
  { period: "Dec 2026 to Present", place: "Athens, Greece", role: "Cooperation", org: "OSEOS S.A. (OSEOS Developments)", note: "Cooperation with OSEOS S.A., an Athens-based property developer, on Greek residential developments for investors, including Greece Golden Visa clients: meetings with the company, visits to its developments and future cooperation between the two firms." },
  { period: "Nov 2026 to Present", place: "Hong Kong / Port Vila, Vanuatu · Remote", role: "Cooperation Agreement", org: "A Plus Capital Ltd (A+ Capital)", note: "Cooperation Agreement with A+ Capital in international immigration services: citizenship and residency by investment programmes, including Vanuatu and São Tomé and Príncipe." },
  { period: "Nov 2026 to Present", place: "Athens, Greece", role: "Cooperation Agreement", org: "Hellenic Investment Fund (HIF)", note: "Cooperation with Hellenic Investment Fund Co IKE (HIF), Athens, a real estate development and construction company with over 73 apartment buildings completed across Athens, on property investment in Greece, including for Greece Golden Visa clients." },
  { period: "2026", place: "Washington, D.C., United States", role: "Judge", org: "Philip C. Jessup International Law Moot Court Competition (ILSA) · White & Case International Rounds", note: "Invited as Judge at the White & Case International Rounds of the 2026 Philip C. Jessup International Law Moot Court Competition, Hyatt Regency, Capitol Hill, Washington, D.C., 28 March – 4 April 2026." },
  { period: "2026 to Present", place: "Greece", role: "Cooperation Agreement", org: "Epirus Assets Real Estate Investment", note: "Cooperation with Ms. Olga of Epirus Assets Real Estate Investment, Athens, Greece, on the Greece Golden Visa programme." },
  { period: "2026 to Present", place: "Portugal / European Union · Remote", role: "Cooperation Agreement", org: "Visa Doro", note: "Cooperation with Mr. José Mineiro, CEO of Visa Doro, Accredited STP Agent to Portugal and the EU, on business- and property-based Golden Visa investment." },
  { period: "2026 to Present", place: "Greece", role: "Memorandum of Understanding", org: "CHRO'NI & Associates Law Firm", note: "MoU with Ms. Anastasia Chorni, Founder & Chief Lawyer of CHRO'NI & Associates Law Firm, to work together on the Greece Golden Visa programme." },
  { period: "Apr 2026 to Present", place: "Karachi Division, Sindh, Pakistan · On-site", role: "Legal Counsel", org: "UBL, United Bank Limited · Full-time", note: "Babar Law Associates has been enlisted in UBL Legal Panel Team and providing services. Banking Law, Consumer Law and other fields." },
  { period: "Mar 2026 to Present", place: "Greece · Remote", role: "Relationship Manager", org: "PassBeyond · Contract", note: "Golden Visa Program on investment based (properties)." },
  { period: "Aug 2024 to Present", place: "New York, United States · On-site", role: "Attorney At Law", org: "Manuel B. Quintal · Full-time", note: "Foreign Attorney in the office of Manuel B. Quintal, 291 Broadway, Manhattan, New York." },
  { period: "Jan 2025 to Sep 2025", place: "Karachi, Pakistan", role: "Visiting Professor", org: "School of Law, University of Karachi · Part-time", note: "" },
  { period: "Nov 2022 to Present", place: "Bhitshah, Sindh, Pakistan", role: "Subject Expert", org: "University of Sufism · Full-time", note: "Member Expert (Law), University of Sufism and Modern Sciences." },
  { period: "Feb 2022 to Present", place: "Pakistan", role: "Visiting Professor", org: "Shaheed Zulfiqar Ali Bhutto University of Law · Part-time", note: "Visiting Professor and LLM thesis supervisor." },
  { period: "Feb 2020 to Present", place: "Paralimni, Cyprus", role: "International Consultant", org: "GIOVANI DEVELOPERS LIMITED · Contract", note: "" },
  { period: "Apr 2019 to Present", place: "Dadu, Sindh, Pakistan", role: "Visiting Professor", org: "Government PIB Law College, Dadu", note: "" },
  { period: "Feb 2018 to Present", place: "Cyprus", role: "Consultant", org: "Singularis Investment Ltd", note: "BABAR LAW ASSOCIATES has signed agreement with Singularis Investment Ltd in promoting all development projects of SINGULARIS INVESTMENTS situated in Larnaca, Cyprus. The development is approved by the Cyprus Government for permanent residency applications." },
  { period: "Nov 2017 to Present", place: "Cyprus", role: "Consultant", org: "KAMRA", note: "" },
  { period: "May 2017 to Present", place: "Larnaca, Cyprus", role: "Independent Consultant", org: "JWPEGASUS LTD", note: "" },
  { period: "Dec 2009 to Present", place: "Erasmus University of Rotterdam, The Netherlands", role: "Associated Partner", org: "European Master in Law & Economics", note: "Associated Partner of the EMLE programme: presentation of the firm to EMLE students and graduates, advice on the curriculum, guest lectures and internships." },
  { period: "Sep 2004 to Present", place: "Karachi, Sindh, Pakistan · On-site", role: "Immigration International Consultant", org: "Babar Law Firm · Full-time", note: "Providing immigration consultancy services globally." },
  { period: "Jul 2004 to Aug 2005", place: "Karachi, Pakistan", role: "Partner", org: "BABAR & MALGANI LAW ASSOCIATES", note: "Worked as a Partner in the fields of labour law, constitutional law, civil and family law practices in Pakistan, also engaged in drafting agreements, contracts, merger, acquisition and privatisation of firms, corporations and banks." },
];

export const partners = [
  { country: "United States", name: "Law Offices of Manuel B. Quintal, P.C.", role: "Attorney at Law · since Aug 2024", note: "291 Broadway, Suite 1501, New York, NY 10007. Joint representation on United States immigration matters.", logo: "/assets/quintal-logo.webp", url: "https://www.lawofficesofmanuelbquintal.com" },
  { country: "Pakistan", name: "UBL (United Bank Limited)", role: "Legal Counsel · since Apr 2026", note: "Enlisted in the UBL Legal Panel Team, providing banking and consumer law services from Karachi.", logo: "/assets/ubl-logo.png", url: "http://www.ubldigital.com/" },
  { country: "Turkey", name: "Viya Hukuk International Law Office", role: "Partnership · since Dec 2026", note: "Istanbul law office led by İsrafil Kahraman, in practice since 1996, with particular experience in commercial and real estate law. The firms work together for clients investing and settling in Turkey.", logo: "/assets/viya-hukuk-logo.png", url: "https://israfilkahraman.av.tr/" },
  { country: "Turkey", name: "Viya Legal", role: "Partnership · Citizenship, residence and real estate", note: "The citizenship and property practice of the Viya firm in Ümraniye, Istanbul: Turkish citizenship by investment, residence, company establishment and real estate purchases, handled together with Babar Law Associates for clients from Pakistan and abroad.", logo: "/assets/viya-legal-logo.png", url: "https://www.viyalegal.com/" },
  { country: "Greece", name: "PassBeyond", role: "Relationship Manager · since Mar 2026", note: "Officially cooperating as Relationship Manager with one of the largest immigration companies, PassBeyond (Athens, Greece), on Golden Visa programmes in Cyprus and across Europe.", logo: "/assets/passbeyond-logo.jpg", url: "https://passbeyond.com/" },
  { country: "Greece", name: "Epirus Assets Real Estate Investment", role: "Cooperation agreement · Golden Visa programme", note: "Cooperation with Ms. Olga of Epirus Assets Real Estate Investment, Athens, Greece, on the Greece Golden Visa programme.", logo: "/assets/epirus-assets-logo.png", url: "https://epirusassets.com/" },
  { country: "Portugal / EU", name: "Visa Doro", role: "Cooperation agreement · Accredited STP Agent to Portugal & the EU", note: "Cooperation with Mr. José Mineiro, CEO of Visa Doro, on business- and property-based Golden Visa investment routes into Portugal.", logo: "/assets/visa-doro-logo.png", url: "https://www.visadoro.com/" },
  { country: "Greece", name: "CHRO'NI & Associates Law Firm", role: "Memorandum of Understanding", note: "MoU with Ms. Anastasia Chorni, Founder & Chief Lawyer of CHRO'NI & Associates Law Firm, to work together on the Greece Golden Visa programme.", logo: "/assets/chroni-logo.png", url: "https://chronilaw.com/" },
  { country: "Greece", name: "Hellenic Investment Fund (HIF)", role: "Cooperation agreement · since Nov 2026", note: "Cooperation with Hellenic Investment Fund Co IKE (HIF), Athens: a real estate development and construction company that has built over 73 apartment buildings across Athens and offers apartments, homes and villas to investors. The firm works with HIF as a B2B partner on property investment in Greece, including for Greece Golden Visa clients.", logo: "/assets/hif-logo.png", url: "https://www.hifgr.com/" },
  { country: "Greece", name: "Elysian Real Estate", role: "Cooperation agreement · since Dec 2026", note: "Private cooperation agreement with Elysian Real Estate, a real estate brokerage in Evosmos, Thessaloniki, on client referrals for property purchases, sales and rentals in northern Greece, including for Greece Golden Visa clients.", logo: undefined, url: undefined },
  { country: "Greece", name: "OSEOS S.A. (OSEOS Developments)", role: "Cooperation · since Dec 2026", note: "Cooperation with OSEOS S.A., Akadimias 32, Athens: a property developer that builds residences in Athens and selected Greek locations, from Central Athens and Piraeus to Glyfada and Corinthia, and coordinates each purchase from site review to handover. The firm works with OSEOS on property investment in Greece, including for Greece Golden Visa clients.", logo: "/assets/oseos-logo.png", url: "https://oseosgroup.com/" },
  { country: "Hong Kong / Vanuatu", name: "A Plus Capital Ltd (A+ Capital)", role: "Cooperation agreement · International immigration services", note: "Cooperation with A Plus Capital, an investment migration consultancy headquartered in Hong Kong with an office in Port Vila, Vanuatu, on citizenship and residency by investment. A Plus Capital is a licensed Marketing Agent of the São Tomé and Príncipe Citizenship by Investment Program (licence STP-2026-120), and its affiliate A+ South Pacific Citizenship Limited is an approved agent of the Vanuatu Development Support Program.", logo: "/assets/aplus-capital-logo.png", url: "https://a.plus/" },
  { country: "Cyprus", name: "Singularis Investment Ltd", role: "Consultant · since Feb 2018", note: "Agreement to promote all development projects of Singularis Investments in Larnaca, a Cyprus Government approved project for permanent residency applications.", logo: "/assets/singularis-logo.webp", url: undefined },
  { country: "Cyprus", name: "Karma Developers", role: "Cooperation agreement", note: "Cooperation on Cyprus development projects supporting permanent residency applications.", logo: "/assets/karma-logo.svg", url: undefined },
  { country: "United Arab Emirates", name: "Hotel101", role: "Cooperation agreement", note: "Cooperation with Hotel101, supporting real estate and investment-related client engagements in Dubai.", logo: "/assets/hotel101-logo.png", url: "https://hotel101global.com" },
  { country: "United Arab Emirates", name: "Premier Consultancy", role: "Cooperation agreement", note: "Cooperation with Premier Consultancy, a Dubai-based luxury and lifestyle consultancy, supporting client referrals and engagements in the UAE.", logo: "/assets/premier-consultancy-logo.webp", url: "https://premierconsultancy.com" },
  { country: "Canada", name: "Zamin Talpur, Barrister, Solicitor and Notary Public", role: "Cooperation agreement", note: "Cooperation with Mr. Zamin Talpur, Barrister, Solicitor and Notary Public, based in Mississauga, Canada.", logo: undefined, url: "https://www.zamintalpur.ca" },
];

// The Istanbul partners, with light logos for dark backgrounds: shown in the
// Turkey section and the first-visit announcement.
export const turkeyPartners = [
  { name: "Viya Hukuk International Law Office", line: "İsrafil Kahraman · in practice since 1996", logo: "/assets/viya-hukuk-logo-light.png", w: 415, h: 85, url: "https://israfilkahraman.av.tr/" },
  { name: "Viya Legal", line: "Citizenship, residence and real estate", logo: "/assets/viya-legal-logo-light.png", w: 254, h: 60, url: "https://www.viyalegal.com/" },
] as const;

// Partners with a logo, used for the homepage trust strip and cooperation grid.
export const cooperationLogos = partners.filter(
  (p): p is typeof p & { logo: string } => Boolean(p.logo)
);

export const ublSpotlight = {
  eyebrow: "Banking panel",
  heading: "Enlisted on the UBL Legal Panel",
  body: "Babar Law Associates has been enlisted in the UBL Legal Panel Team since April 2026, providing banking law, consumer law and related legal services to United Bank Limited from Karachi.",
  logo: "/assets/ubl-logo.png",
  url: "http://www.ubldigital.com/",
  cta: "Visit UBL Digital",
};

export const erasmusMundusAssociation = {
  name: "Erasmus Mundus Association",
  logo: "/assets/erasmus-mundus-logo.png",
  url: "https://www.em-a.eu/",
};

export const honors = [
  {
    eyebrow: "Honor",
    title: "Invited as Judge · Philip C. Jessup International Law Moot Court Competition",
    org: "White & Case International Rounds · International Law Students Association (ILSA)",
    meta: "Hyatt Regency, Capitol Hill, Washington, D.C., USA · 28 March – 4 April 2026",
  },
];

export const emle = [
  { n: "1", text: "To present BABAR LAW ASSOCIATES to the EMLE students/graduates in suitable occasions, for instance the EMLE Annual Meeting (EMLE Midterm Meeting) in mid February in Rotterdam, The Netherlands, or meeting thereafter at one of the other EMLE locations." },
  { n: "2", text: "To provide advice from Babar Law Associates on the EMLE Curriculum and be part of the EMLE advisory Board." },
  { n: "3", text: "To provide guest lectures by any of our Associates in suitable EMLE Courses." },
  { n: "4", text: "To offer internships to suitable EMLE Students, ideally, if possible, after submission of their master thesis in Mid August." },
];

export const faqs = [
  { q: "Which countries does the firm advise on?", a: "Immigration and investment work is handled for Pakistan, the United States, the United Kingdom, Canada, Cyprus, Greece and the wider European Union. Litigation is conducted before the courts of Pakistan; matters in New York are handled jointly with the Law Offices of Manuel B. Quintal, P.C." },
  { q: "Can you assist clients who live in the US or UK?", a: "Yes. A large part of the practice is conducted remotely for clients abroad, with documents exchanged electronically and consultations held by video call across time zones." },
  { q: "What is the Golden Visa / residency by investment work?", a: "The firm advises on property-based investment routes, including the Greek Golden Visa programme through PassBeyond and Cyprus permanent residency through approved developments in Larnaca, and citizenship by investment programmes through A+ Capital." },
  { q: "Do you act for banks and companies?", a: "Yes. Babar Law Associates is enlisted on the UBL legal panel and advises on banking law, consumer law, corporate and commercial matters, including drafting of agreements, contracts, mergers, acquisitions and privatisation." },
  { q: "How do consultations work, and what do they cost?", a: "Consultations are paid and held with Mr. Babar personally: 30 minutes for PKR 15,000 in Pakistan or USD 50 from abroad, in Karachi, by video or by phone. Choose a time on the booking page, pay by bank transfer and upload the receipt; your time is confirmed once payment is received. Where the firm can then act for you, you receive a scope of work and fee before any engagement begins." },
  { q: "Does the firm take academic and research work?", a: "Ghulam Shabbir Babar serves as Visiting Professor and LLM thesis supervisor at several universities and is available for guest lectures, curriculum advice and supervision through the EMLE network." },
];

export const offices = [
  { city: "Karachi", address: "Babar Law Associates, Suite No. 305, 3rd Floor, Al-Ayesha Chambers, Passport Office, Saddar, Karachi, Sindh, Pakistan", phones: "0092 300 2723976 · 0092 312-6850058" },
  { city: "New York", address: "c/o Manuel B. Quintal, Esquire, 291 Broadway, Suite 1501, New York, NY 10007", phones: "+1 (914) 557 7765 · 001 202807 7206 · 001 201-714-0877" },
];

// Practice-area options that drive the adaptive consultation form on /contact.
export const matterTypes = [
  {
    id: "immigration",
    label: "Immigration & Visas",
    helper: "Tell us your destination country, current visa/status, and what you're hoping to achieve (study, work, family, settlement, appeal).",
    fields: [
      { name: "destination", label: "Destination country", placeholder: "e.g. United States, United Kingdom, Canada" },
      { name: "visaType", label: "Visa / route of interest", placeholder: "e.g. Family settlement, work visa, appeal" },
    ],
  },
  {
    id: "investment",
    label: "Citizenship & Residency by Investment",
    helper: "Let us know which programme interests you (Greece Golden Visa, Cyprus permanent residency, citizenship by investment) and your approximate investment budget.",
    fields: [
      { name: "programCountry", label: "Programme country", placeholder: "e.g. Greece or Cyprus" },
      { name: "budget", label: "Approximate investment budget", placeholder: "e.g. €250,000 – €400,000" },
    ],
  },
  {
    id: "banking",
    label: "Banking & Consumer Law",
    helper: "Describe the bank or institution involved and the nature of the dispute or matter.",
    fields: [
      { name: "institution", label: "Bank / institution", placeholder: "e.g. UBL" },
    ],
  },
  {
    id: "corporate",
    label: "Corporate & Commercial",
    helper: "Tell us about your company and the transaction: an agreement, merger, acquisition, or general commercial advice.",
    fields: [
      { name: "companyName", label: "Company name", placeholder: "e.g. Acme Trading Ltd" },
      { name: "transactionType", label: "Type of matter", placeholder: "e.g. Contract drafting, M&A" },
    ],
  },
  {
    id: "litigation",
    label: "Litigation & Constitutional Petitions",
    helper: "Let us know the court, case type, and any deadline so we can assess urgency.",
    fields: [
      { name: "court", label: "Court / forum", placeholder: "e.g. Sindh High Court" },
      { name: "deadline", label: "Deadline, if any", placeholder: "e.g. Hearing date" },
    ],
  },
  {
    id: "mediation",
    label: "Mediation & ADR",
    helper: "Briefly describe the dispute and the parties involved.",
    fields: [],
  },
  {
    id: "academic",
    label: "Academic & Advisory",
    helper: "Tell us about the institution and the nature of the engagement: guest lecture, thesis supervision, curriculum advice.",
    fields: [
      { name: "institutionName", label: "Institution", placeholder: "e.g. University name" },
    ],
  },
  {
    id: "other",
    label: "Other / Not sure",
    helper: "Describe your matter in as much detail as you can, and we will point you in the right direction.",
    fields: [],
  },
];

export type GalleryPhoto = { src: string; w: number; h: number; alt: string };

// Events: albums shown at the top of the gallery, newest first. Each has its
// own page at /gallery/<slug>. The older photographs below are left as they are.
export type GalleryEvent = {
  slug: string;
  title: string;
  short: string; // for cards and the page heading
  place: string;
  date: string; // ISO date the event began
  when: string; // display date
  role: string;
  summary: string;
  cover?: number; // photo used for the link preview (default: the first)
  photos: GalleryPhoto[];
};

const ev = (slug: string, n: number) => `/assets/gallery/events/${slug}/${n}.jpg`;

export const galleryEvents: GalleryEvent[] = [
  {
    slug: "pakistan-international-disputes-week-2026",
    title: "Pakistan International Disputes Week 2026",
    short: "PIDW26",
    place: "Islamabad Marriott Hotel, Islamabad",
    date: "2026-12-12",
    when: "December 2026",
    role: "Attended",
    cover: 1,
    summary:
      "Ghulam Shabbir Babar attended Pakistan International Disputes Week 2026 (PIDW26), held under the theme \"Islamabad as Seat\": two days bringing together judges, arbitrators, in-house counsel and international practitioners on arbitration, mediation and the prevention of disputes, closing with the Chair's address on Islamabad as a seat of arbitration.",
    photos: [
      { src: ev("pidw-2026", 1), w: 1280, h: 963, alt: "Ghulam Shabbir Babar with fellow delegates at Pakistan International Disputes Week 2026, Islamabad" },
      { src: ev("pidw-2026", 2), w: 960, h: 1280, alt: "Ghulam Shabbir Babar on the PIDW26 stage, Islamabad Marriott Hotel" },
      { src: ev("pidw-2026", 3), w: 1280, h: 960, alt: "Ghulam Shabbir Babar in the audience at Pakistan International Disputes Week 2026" },
      { src: ev("pidw-2026", 4), w: 1600, h: 1200, alt: "Ghulam Shabbir Babar with delegates at the PIDW26 closing ceremony, Islamabad" },
      { src: ev("pidw-2026", 5), w: 1600, h: 1200, alt: "Ghulam Shabbir Babar with fellow delegates before the Chair's closing address at PIDW26" },
      { src: ev("pidw-2026", 6), w: 1600, h: 1200, alt: "Ghulam Shabbir Babar with international delegates at Pakistan International Disputes Week 2026" },
      { src: ev("pidw-2026", 7), w: 1600, h: 1200, alt: "Ghulam Shabbir Babar with practitioners in the PIDW26 hall, Islamabad Marriott Hotel" },
      { src: ev("pidw-2026", 8), w: 1600, h: 1200, alt: "Ghulam Shabbir Babar at the Imarat Downtown stand, PIDW26" },
      { src: ev("pidw-2026", 9), w: 1200, h: 1600, alt: "Ghulam Shabbir Babar at the Imarat x Monal stand, PIDW26" },
    ],
  },
];

export const galleryEventBySlug = (slug: string) => galleryEvents.find((e) => e.slug === slug);

const g = (n: number) => `/assets/gallery/photo-${String(n).padStart(2, "0")}.jpg`;
const P = "Ghulam Shabbir Babar";

// Every photograph in the gallery, in display order.
export const galleryPhotos: GalleryPhoto[] = [
  { src: g(10), w: 2400, h: 1800, alt: `${P} at his desk, Babar Law Associates, Karachi` },
  { src: g(28), w: 960, h: 1280, alt: `${P} in his chambers, Babar Law Associates, Karachi` },
  { src: g(14), w: 1800, h: 2400, alt: `${P} with colleagues at chambers, Karachi` },
  { src: g(8), w: 1280, h: 963, alt: `${P} in consultation at chambers, Karachi` },
  { src: g(19), w: 1200, h: 1600, alt: `${P} at the United States Capitol, Washington, D.C.` },
  { src: g(31), w: 1600, h: 1200, alt: `${P} with fellow advocates at the Supreme Court Bar Association` },
  { src: g(32), w: 1600, h: 1279, alt: `${P} with fellow advocates at the Supreme Court Bar Association lounge` },
  { src: g(33), w: 1269, h: 1448, alt: `${P} with a colleague at the Supreme Court Bar Association lounge` },
  { src: g(13), w: 1600, h: 900, alt: `${P} at the All Pakistan Lawyers Convention, Sindh High Court Bar Association` },
  { src: g(30), w: 1280, h: 960, alt: `${P} with members of the Sindh High Court Bar Association, Larkana` },
  { src: g(29), w: 1200, h: 1600, alt: `${P} at the Sindh High Court Bar Association, Larkana` },
  { src: g(26), w: 1080, h: 534, alt: `${P} with fellow advocates at the Sindh High Court Bar Association, Karachi` },
  { src: g(27), w: 1080, h: 1440, alt: `${P} with associates outside court, Karachi` },
  { src: g(20), w: 939, h: 1091, alt: `${P} lecturing at PAF-KIET, Karachi` },
  { src: g(11), w: 1600, h: 720, alt: `${P} with fellow advocates` },
  { src: g(12), w: 1200, h: 1600, alt: `${P} presented with a Sindhi ajrak in a bar library` },
  { src: g(21), w: 1200, h: 1600, alt: `${P} with a colleague` },
  { src: g(22), w: 1200, h: 1600, alt: `${P} with a colleague in an office` },
  { src: g(23), w: 1200, h: 1600, alt: `${P} with colleagues` },
  { src: g(24), w: 960, h: 1212, alt: `${P} with a colleague in an office` },
  { src: g(25), w: 1254, h: 1600, alt: `${P} with colleagues` },
  { src: "/assets/podium.png", w: 1600, h: 1069, alt: `${P} speaking at a university podium` },
  { src: "/assets/studyuk.png", w: 1280, h: 853, alt: `${P} at the Study UK awards, British Council` },
  { src: "/assets/seminar.png", w: 1080, h: 1620, alt: `${P} at a conference in Karachi` },
  { src: "/assets/emle.png", w: 1080, h: 720, alt: `${P} with the Erasmus Mundus Students and Alumni Association, Brussels` },
  { src: g(0), w: 1080, h: 631, alt: `${P} at a meeting in a New York law office` },
  { src: g(2), w: 1200, h: 1600, alt: `${P} at an evening garden reception` },
  { src: g(1), w: 1600, h: 1200, alt: `${P} at an evening garden reception` },
  { src: g(3), w: 1200, h: 1600, alt: `${P} beside the flags of the European Union and Belgium` },
  { src: g(4), w: 1200, h: 1600, alt: `${P} in a modern office atrium` },
  { src: "/assets/dc.png", w: 1536, h: 2048, alt: `${P} in Washington, D.C.` },
  { src: "/assets/zamin-talpur-meeting.jpg", w: 1600, h: 1200, alt: `${P} with Mr. Zamin Talpur, Barrister & Solicitor, Canada` },
  { src: "/assets/gallery/cyprus-01.jpg", w: 720, h: 960, alt: `${P} at Karma Developers properties, Cyprus` },
  { src: "/assets/gallery/cyprus-02.jpg", w: 960, h: 720, alt: "Karma Developers residential property, Cyprus" },
  { src: "/assets/gallery/cyprus-03.jpg", w: 720, h: 960, alt: `${P} at Karma Developers properties, Cyprus` },
  { src: "/assets/gallery/cyprus-04.jpg", w: 960, h: 720, alt: `${P} on the coast, Cyprus` },
  { src: g(5), w: 1200, h: 1600, alt: `${P} on Front Street West, Toronto` },
  { src: g(6), w: 1200, h: 1600, alt: `${P} in Canada` },
  { src: g(15), w: 900, h: 1600, alt: `${P} with colleagues in Times Square, New York` },
  { src: g(16), w: 900, h: 1600, alt: `${P} with colleagues in midtown New York` },
  { src: g(17), w: 900, h: 1600, alt: `${P} with colleagues in Times Square, New York` },
  { src: g(7), w: 1581, h: 2048, alt: `Portrait of ${P}` },
  { src: g(9), w: 1258, h: 1446, alt: `Portrait of ${P}` },
  { src: g(18), w: 720, h: 1280, alt: `Standing portrait of ${P}` },
];

export const credentialGroups = [
  {
    heading: "Licence & degrees",
    items: [
      { src: "/assets/credentials/sindh-bar-council-advocate.jpg", alt: "Sindh Bar Council certificate, Advocate of the High Court", title: "Advocate of the High Court", issuer: "Sindh Bar Council", year: "18 November 2006" },
      { src: "/assets/credentials/emle-degree.jpg", alt: "Degree of European Master in Law and Economics", title: "European Master in Law and Economics", issuer: "EMLE Consortium, Rotterdam", year: "14 October 2006" },
      { src: "/assets/credentials/bologna-master-degree.jpg", alt: "Master Universitario di I Livello in Law and Economics, University of Bologna", title: "Master in Law and Economics", issuer: "University of Bologna and Ghent University", year: "9 October 2006" },
      { src: "/assets/credentials/emle-diploma-supplement.jpg", alt: "EMLE diploma supplement, academic year 2005 to 2006", title: "EMLE Diploma Supplement", issuer: "European Master Programme in Law and Economics", year: "Academic year 2005 to 2006" },
      { src: "/assets/credentials/hamdard-llb-degree.jpg", alt: "Hamdard University Bachelor of Law degree", title: "Bachelor of Law (LL.B)", issuer: "Hamdard University, Karachi", year: "14 February 2004" },
      { src: "/assets/credentials/hamdard-llb-transcript.jpg", alt: "Hamdard University LL.B transcript", title: "LL.B Transcript", issuer: "Hamdard University, Karachi", year: "2001 to 2003" },
    ],
  },
  {
    heading: "Letters of cooperation",
    items: [
      { src: "/assets/credentials/letter-emle.png", alt: "EMLE letter confirming associated partnership", title: "Associated Partnership with EMLE", issuer: "Prof. Alessio M. Pacces, Director, EMLE", year: "21 December 2017" },
      { src: "/assets/credentials/letter-quintal.png", alt: "Letter from the Law Offices of Manuel B. Quintal, P.C.", title: "Affiliation acknowledgement", issuer: "Law Offices of Manuel B. Quintal, P.C., New York", year: "16 August 2024" },
      { src: "/assets/credentials/letter-karma.png", alt: "Karma Developers authorization letter", title: "Authorization letter", issuer: "Karma Developers, Cyprus", year: "30 October 2017" },
    ],
  },
];
