export type FinanceCategory = "Credit" | "Debt" | "Loans" | "Tax" | "Kenya" | "Markets";

export type FinanceNote = {
  slug: string;
  day: number;
  category: FinanceCategory;
  title: string;
  /** Search-friendly H1 for article pages */
  seoTitle: string;
  shortTitle: string;
  /** Plain-language card blurb (one sentence) */
  cardBlurb: string;
  description: string;
  date: string;
  dateISO: string;
  readingMinutes: number;
  stats: { label: string; value: string }[];
  /** Single headline figure shown on index cards (HTML overlay, not in image). */
  headlineFigure: string;
  /** Static cover at /notes/{slug}.jpg */
  coverImage: string;
  hasCalculator: boolean;
  published: boolean;
  jsonLd: Record<string, unknown>;
  /** Nested path: ke → /finance/ke/$slug, us → /finance/us/$slug */
  region?: "ke" | "us";
};

export function noteCoverPath(slug: string): string {
  // Versioned filenames bust CDN/browser cache when a cover is replaced.
  if (slug === "wsa-banking-etf-fees-break-even") return "/notes/wsa-banking-etf-kes-10.jpg";
  return `/notes/${slug}.jpg`;
}

/** Smaller card thumbnail (720w) for the Decision Math index grid. */
export function noteThumbPath(slug: string): string {
  if (slug === "wsa-banking-etf-fees-break-even") return "/notes/thumbs/wsa-banking-etf-kes-10.jpg";
  return `/notes/thumbs/${slug}.jpg`;
}

const SITE = "https://www.smartalgosts.com";

/** Public path for a note (Kenya/US notes nest under region folders). */
export function financeNotePath(note: Pick<FinanceNote, "slug" | "region">): string {
  if (note.region === "ke") return `/finance/ke/${note.slug}`;
  if (note.region === "us") return `/finance/us/${note.slug}`;
  return `/finance/${note.slug}`;
}

export function financeNoteLinkTo(
  note: Pick<FinanceNote, "region">,
): "/finance/$slug" | "/finance/ke/$slug" | "/finance/us/$slug" {
  if (note.region === "ke") return "/finance/ke/$slug";
  if (note.region === "us") return "/finance/us/$slug";
  return "/finance/$slug";
}

export function financeNoteAbsoluteUrl(note: Pick<FinanceNote, "slug" | "region">): string {
  return `${SITE}${financeNotePath(note)}`;
}

export const DAY_01_SLUG = "credit-card-minimum-payment-decay";
export const DAY_02_SLUG = "credit-card-balance-transfer-arbitrage-npv-calculator";
export const DAY_03_SLUG = "velocity-banking-rate-spread-failure-boundaries";
export const DAY_04_SLUG = "student-loan-idr-recertification-arbitrage";

export const KE_NET_SALARY_SLUG = "net-salary-calculator-paye-sha-housing-levy";
export const KE_FULIZA_SLUG = "fuliza-charges-mobile-loan-apr-calculator";
export const KE_MMF_TBILL_SLUG = "money-market-fund-vs-treasury-bills-kenya-net-returns";
export const KE_FOREX_HOURS_SLUG = "forex-trading-hours-kenya-eat-cma-tax-guide";
export const KE_HELB_SLUG = "helb-loan-repayment-penalty-waiver-strategy";
export const KE_QUICKMART_IPO_SLUG = "quickmart-ipo-valuation-and-investor-guide";
export const KE_SACCO_MMF_SLUG = "sacco-vs-money-market-fund-kenya-yield-leverage-calculator";
export const KE_KQ_DEBT_SWAP_SLUG = "kenya-airways-kq-debt-to-equity-swap-dilution-math";
export const KE_WSA_BANKING_ETF_SLUG = "wsa-banking-etf-fees-break-even";
export const US_ANTHROPIC_IPO_SLUG = "anthropic-ipo-ant-valuation-and-scenario-math";
export const US_BUY_STOCKS_KE_SLUG = "buy-us-stocks-from-kenya-hisa-interactive-brokers";
export const US_NOV20_SELL_OFF_SLUG = "nov-20-2026-sell-off-duration-volatility-analysis";
export const US_AI_VS_DOTCOM_SLUG = "ai-bubble-vs-dot-com-bubble-capex-real-difference";

function orgGraphExtras(url: string, datePublished: string) {
  return {
    url,
    datePublished,
    dateModified: datePublished,
    author: {
      "@type": "Organization",
      name: "Smart Algos Quant Desk",
      url: SITE,
    },
    publisher: {
      "@type": "Organization",
      name: "Smart Algos Investment Solution Ltd",
      url: SITE,
    },
  };
}

export const financeNotes: FinanceNote[] = [
  {
    slug: DAY_01_SLUG,
    day: 1,
    category: "Credit",
    title:
      "Paying Only the Minimum on $10,000 at 24.99% APR: 22.7 Years and $19,236 in Interest",
    seoTitle:
      "Paying Only the Minimum on $10,000 at 24.99% APR: 22.7 Years and $19,236 in Interest",
    shortTitle: "Credit card minimum payment decay",
    cardBlurb:
      "Pay only the minimum on $10,000 at 24.99% APR and you may still be paying for 22.7 years — with about $19,236 in interest.",
    description:
      "How long to pay off a $10,000 credit card at 24.99% APR with minimum payments — dynamic decay vs fixed-payment models, with payoff timelines and interest totals.",
    date: "14 Oct 2026",
    dateISO: "2026-10-14",
    readingMinutes: 12,
    stats: [
      { label: "Payoff", value: "22.7 yrs" },
      { label: "Interest", value: "$19,236" },
    ],
    headlineFigure: "$19,236 interest",
    coverImage: noteCoverPath(DAY_01_SLUG),
    hasCalculator: true,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline:
            "Paying Only the Minimum on $10,000 at 24.99% APR: 22.7 Years and $19,236 in Interest",
          description:
            "How long to pay off a $10,000 credit card at 24.99% APR with minimum payments — dynamic decay vs fixed-payment models.",
          inLanguage: "en-US",
          ...orgGraphExtras(`${SITE}/finance/${DAY_01_SLUG}`, "2026-10-14"),
        },
        {
          "@type": "WebApplication",
          name: "Dynamic Minimum Payment Decay Simulator",
          applicationCategory: "FinanceApplication",
          operatingSystem: "All",
          offers: { "@type": "Offer", price: "0.00", priceCurrency: "USD" },
        },
        {
          "@type": "FinancialProduct",
          name: "Revolving Consumer Credit Card Obligation",
          description:
            "Unsecured revolving debt obligation subject to dynamic minimum payment decay algorithms.",
          annualPercentageRate: 24.99,
          interestRate: 24.99,
        },
      ],
    },
  },
  {
    slug: DAY_02_SLUG,
    day: 2,
    category: "Credit",
    title:
      "Is a 0% Balance Transfer Worth It? Fee Drag, Promo Cliffs, and the Break-Even on $15,000",
    seoTitle:
      "Is a 0% Balance Transfer Worth It? Fee Drag, Promo Cliffs, and the Break-Even on $15,000",
    shortTitle: "0% APR balance transfer break-even",
    cardBlurb:
      "A $15,000 balance transfer looks free until the 3–5% fee and the promo cliff hit. Here’s the break-even math.",
    description:
      "0% APR balance transfer calculator for a $15,000 balance — upfront fee drag, 18-month promo cliffs, and NPV break-even rules.",
    date: "15 Oct 2026",
    dateISO: "2026-10-15",
    readingMinutes: 11,
    stats: [
      { label: "Fee on $15k", value: "$600" },
      { label: "Clearance", value: "$867/mo" },
    ],
    headlineFigure: "$600 transfer fee",
    coverImage: noteCoverPath(DAY_02_SLUG),
    hasCalculator: true,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline:
            "Is a 0% Balance Transfer Worth It? Fee Drag, Promo Cliffs, and the Break-Even on $15,000",
          description:
            "0% APR balance transfer calculator — upfront fee drag, promo cliffs, and NPV break-even on $15,000.",
          inLanguage: "en-US",
          ...orgGraphExtras(`${SITE}/finance/${DAY_02_SLUG}`, "2026-10-15"),
        },
        {
          "@type": "WebApplication",
          name: "0% APR Balance Transfer Arbitrage & Fee Calculator",
          applicationCategory: "FinanceApplication",
          operatingSystem: "All",
          offers: { "@type": "Offer", price: "0.00", priceCurrency: "USD" },
        },
        {
          "@type": "FinancialProduct",
          name: "0% APR Balance Transfer Credit Card Facility",
          description:
            "Promotional revolving credit facility subject to upfront transfer fee drag and post-introductory rate reset cliffs.",
          annualPercentageRate: 0,
          interestRate: 0,
        },
      ],
    },
  },
  {
    slug: DAY_03_SLUG,
    day: 3,
    category: "Debt",
    title:
      "Velocity Banking vs Paying Extra on Your Mortgage: When a HELOC Chunk Loses Money",
    seoTitle:
      "Velocity Banking vs Paying Extra on Your Mortgage: When a HELOC Chunk Loses Money",
    shortTitle: "Velocity banking rate-spread traps",
    cardBlurb:
      "Routing income through a 9.5% HELOC to chunk a 3.5% mortgage can cost more than it saves — unless surplus cash flow is large enough.",
    description:
      "Velocity banking and HELOC chunking math — average daily balance interest, rate-spread failure, and why a direct extra principal payment often wins.",
    date: "19 Oct 2026",
    dateISO: "2026-10-19",
    readingMinutes: 14,
    stats: [
      { label: "Spread loss", value: "−$8.43/mo" },
      { label: "5-yr edge", value: "+$1,079" },
    ],
    headlineFigure: "−$8.43/mo spread",
    coverImage: noteCoverPath(DAY_03_SLUG),
    hasCalculator: false,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline:
            "Velocity Banking vs Paying Extra on Your Mortgage: When a HELOC Chunk Loses Money",
          description:
            "When HELOC velocity banking loses to direct mortgage principal payments — ADB accounting and rate-spread failure.",
          inLanguage: "en-US",
          ...orgGraphExtras(`${SITE}/finance/${DAY_03_SLUG}`, "2026-10-19"),
        },
        {
          "@type": "WebApplication",
          name: "Velocity Banking & HELOC Chunking Arbitrage Simulator",
          applicationCategory: "FinanceApplication",
          operatingSystem: "All",
          offers: { "@type": "Offer", price: "0.00", priceCurrency: "USD" },
        },
        {
          "@type": "FinancialProduct",
          name: "Home Equity Line of Credit (HELOC) Debt Facility",
          description:
            "Revolving second-lien home equity line subject to variable interest rate spreads and average daily balance calculation mechanics.",
          annualPercentageRate: 9.5,
          interestRate: 9.5,
        },
      ],
    },
  },
  {
    slug: DAY_04_SLUG,
    day: 4,
    category: "Loans",
    title:
      "Married Filing Separately vs Jointly for Student Loan IDR: $4,435/Year Net Savings",
    seoTitle:
      "Married Filing Separately vs Jointly for Student Loan IDR: $4,435/Year Net Savings",
    shortTitle: "Student loan IDR filing-status trade-offs",
    cardBlurb:
      "For a $75k federal loan, filing MFS can cut IDR payments enough to net about $4,435/year after the tax penalty — more with the 5% undergrad formula.",
    description:
      "Student loan IDR calculator for married borrowers — MFS vs MFJ discretionary income, tax penalties, and government interest subsidies.",
    date: "21 Oct 2026",
    dateISO: "2026-10-21",
    readingMinutes: 13,
    stats: [
      { label: "Net gain", value: "+$4,435/yr" },
      { label: "Subsidy", value: "$2,544/yr" },
    ],
    headlineFigure: "+$4,435/yr net",
    coverImage: noteCoverPath(DAY_04_SLUG),
    hasCalculator: true,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline:
            "Married Filing Separately vs Jointly for Student Loan IDR: $4,435/Year Net Savings",
          description:
            "Student loan IDR for married borrowers — MFS vs MFJ, tax penalties, and interest subsidies on a $75,000 balance.",
          inLanguage: "en-US",
          ...orgGraphExtras(`${SITE}/finance/${DAY_04_SLUG}`, "2026-10-21"),
        },
        {
          "@type": "WebApplication",
          name: "Student Loan IDR & MFS Tax Arbitrage Calculator",
          applicationCategory: "FinanceApplication",
          operatingSystem: "All",
          offers: { "@type": "Offer", price: "0.00", priceCurrency: "USD" },
        },
        {
          "@type": "FinancialProduct",
          name: "Direct Federal Student Loan Facility",
          description:
            "Federal student loan obligation eligible for income-driven repayment formulas and federal interest subsidies.",
          annualPercentageRate: 6.8,
          interestRate: 6.8,
        },
      ],
    },
  },
  {
    slug: KE_NET_SALARY_SLUG,
    day: 5,
    category: "Kenya",
    region: "ke",
    title:
      "Kenya Net Salary Calculator 2026: PAYE, NSSF, SHA and Housing Levy Explained",
    seoTitle:
      "Kenya Net Salary Calculator 2026: PAYE, NSSF, SHA and Housing Levy Explained",
    shortTitle: "Kenya net salary — PAYE, NSSF, SHA",
    cardBlurb:
      "Worked net-pay examples at KES 40k–150k after NSSF Phase 4, uncapped SHA 2.75%, Housing Levy 1.5%, and progressive PAYE.",
    description:
      "Kenya 2026 net salary calculator guide — NSSF Tier I/II caps, SHA/SHIF 2.75%, Housing Levy 1.5%, PAYE brackets, and worked take-home examples.",
    date: "22 Oct 2026",
    dateISO: "2026-10-22",
    readingMinutes: 11,
    stats: [
      { label: "KES 80k net", value: "57,877" },
      { label: "SHA rate", value: "2.75%" },
    ],
    headlineFigure: "KES 57,877 take-home",
    coverImage: noteCoverPath(KE_NET_SALARY_SLUG),
    hasCalculator: true,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline:
            "Kenya Net Salary Calculator 2026: PAYE, NSSF, SHA and Housing Levy Explained",
          description:
            "2026 Kenyan payroll statutory deductions — NSSF, SHA, Housing Levy, and PAYE with worked net salary examples.",
          inLanguage: "en-KE",
          ...orgGraphExtras(`${SITE}/finance/ke/${KE_NET_SALARY_SLUG}`, "2026-10-22"),
        },
      ],
    },
  },
  {
    slug: KE_FULIZA_SLUG,
    day: 6,
    category: "Kenya",
    region: "ke",
    title: "Fuliza Charges Explained: What Borrowing KES 5,000 for 7 Days Really Costs (2026)",
    seoTitle: "Fuliza Charges Explained: What Borrowing KES 5,000 for 7 Days Really Costs (2026)",
    shortTitle: "Fuliza vs M-Shwari APR cost",
    cardBlurb:
      "KES 5,000 for 7 days on Fuliza costs about KES 260 (~271% APR annualised). Compare break-even days vs M-Shwari’s 7.5% fee.",
    description:
      "Fuliza 2026 access and daily fees vs M-Shwari — total shilling cost and annualised APR for short-term mobile borrowing in Kenya.",
    date: "22 Oct 2026",
    dateISO: "2026-10-22",
    readingMinutes: 8,
    stats: [
      { label: "7-day cost", value: "KES 260" },
      { label: "Approx APR", value: "~271%" },
    ],
    headlineFigure: "~271% APR",
    coverImage: noteCoverPath(KE_FULIZA_SLUG),
    hasCalculator: true,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline:
            "Fuliza Charges Explained: What Borrowing KES 5,000 for 7 Days Really Costs (2026)",
          description:
            "Fuliza vs M-Shwari fee math — access fees, daily maintenance, excise, and annualised cost on KES 5,000.",
          inLanguage: "en-KE",
          ...orgGraphExtras(`${SITE}/finance/ke/${KE_FULIZA_SLUG}`, "2026-10-22"),
        },
      ],
    },
  },
  {
    slug: KE_MMF_TBILL_SLUG,
    day: 7,
    category: "Kenya",
    region: "ke",
    title: "Money Market Fund vs Treasury Bills in Kenya: Net Returns After Tax (October 2026)",
    seoTitle: "Money Market Fund vs Treasury Bills in Kenya: Net Returns After Tax (October 2026)",
    shortTitle: "MMF vs T-bills after 15% WHT",
    cardBlurb:
      "At October 2026 rates, a 10.50% EAR MMF nets about 8.86% after 15% WHT vs ~7.68% on the 364-day T-bill — a snapshot, not a promise.",
    description:
      "Kenya money market funds vs CBK Treasury bills after 15% withholding tax — net return math on KES 100,000 (October 2026 rates).",
    date: "22 Oct 2026",
    dateISO: "2026-10-22",
    readingMinutes: 9,
    stats: [
      { label: "MMF net", value: "~8.86%" },
      { label: "364d T-bill net", value: "~7.68%" },
    ],
    headlineFigure: "MMF net ~8.86%",
    coverImage: noteCoverPath(KE_MMF_TBILL_SLUG),
    hasCalculator: false,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline:
            "Money Market Fund vs Treasury Bills in Kenya: Net Returns After Tax (October 2026)",
          description:
            "Compare Kenyan MMF effective yields and CBK T-bill rates after 15% WHT on a KES 100,000 stake.",
          inLanguage: "en-KE",
          ...orgGraphExtras(`${SITE}/finance/ke/${KE_MMF_TBILL_SLUG}`, "2026-10-22"),
        },
      ],
    },
  },
  {
    slug: KE_FOREX_HOURS_SLUG,
    day: 8,
    category: "Kenya",
    region: "ke",
    title:
      "Forex Trading Hours in Kenya Time (EAT): Session Overlaps, CMA Rules and Tax (2026 Guide)",
    seoTitle:
      "Forex Trading Hours in Kenya Time (EAT): Session Overlaps, CMA Rules and Tax (2026 Guide)",
    shortTitle: "Forex hours in EAT + CMA/tax",
    cardBlurb:
      "London–New York overlap in EAT shifts with daylight saving; plus CMA licensing notes and how KRA generally taxes trading profits.",
    description:
      "Forex session times in East Africa Time including DST shifts, CMA broker licensing, and Kenya tax treatment of trading profits (2026).",
    date: "22 Oct 2026",
    dateISO: "2026-10-22",
    readingMinutes: 10,
    stats: [
      { label: "Winter overlap", value: "16:00–20:00" },
      { label: "Summer overlap", value: "15:00–19:00" },
    ],
    headlineFigure: "16:00–20:00 EAT",
    coverImage: noteCoverPath(KE_FOREX_HOURS_SLUG),
    hasCalculator: false,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline:
            "Forex Trading Hours in Kenya Time (EAT): Session Overlaps, CMA Rules and Tax (2026 Guide)",
          description:
            "Sydney, Tokyo, London and New York sessions in EAT, CMA licensing, and Kenya tax notes for forex traders.",
          inLanguage: "en-KE",
          ...orgGraphExtras(`${SITE}/finance/ke/${KE_FOREX_HOURS_SLUG}`, "2026-10-22"),
        },
      ],
    },
  },
  {
    slug: KE_HELB_SLUG,
    day: 9,
    category: "Kenya",
    region: "ke",
    title:
      "HELB Loan Repayment, KES 5,000 Penalties and the 80% Waiver: What You Will Actually Owe (2026 Guide)",
    seoTitle:
      "HELB Loan Repayment, KES 5,000 Penalties and the 80% Waiver: What You Will Actually Owe (2026 Guide)",
    shortTitle: "HELB penalties & 80% waiver math",
    cardBlurb:
      "On a KES 120,000 balance, 24 months of default penalties can add ~KES 120,000; an 80% penalty waiver saves about KES 96,000 — interest still owed.",
    description:
      "HELB 4% reducing-balance interest, KES 5,000 monthly default penalties, and the current 80% penalty waiver — worked repayment paths (2026).",
    date: "22 Oct 2026",
    dateISO: "2026-10-22",
    readingMinutes: 11,
    stats: [
      { label: "24-mo stack", value: "~KES 258k" },
      { label: "80% waiver save", value: "~KES 96k" },
    ],
    headlineFigure: "KES 96k saved",
    coverImage: noteCoverPath(KE_HELB_SLUG),
    hasCalculator: false,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline:
            "HELB Loan Repayment, KES 5,000 Penalties and the 80% Waiver: What You Will Actually Owe (2026 Guide)",
          description:
            "HELB interest, ledger fees, monthly default penalties, and 80% penalty waiver savings on a KES 120,000 loan.",
          inLanguage: "en-KE",
          ...orgGraphExtras(`${SITE}/finance/ke/${KE_HELB_SLUG}`, "2026-10-22"),
        },
      ],
    },
  },
  {
    slug: KE_QUICKMART_IPO_SLUG,
    day: 10,
    category: "Kenya",
    region: "ke",
    title: "Quickmart IPO Kenya: Offer Price, Valuation Multiples and Investor Checklist (October 2026)",
    seoTitle: "Quickmart IPO Kenya: Offer Price, Valuation Multiples and Investor Checklist (October 2026)",
    shortTitle: "Quickmart IPO valuation checklist",
    cardBlurb:
      "KES 7.50 offer, KES 30B implied equity, company raises KES 0 — secondary sale math, ~13× forward P/E, and a retail checklist before 30 Oct close.",
    description:
      "Quick Mart PLC NSE offer for sale — KES 7.50 price, KES 15B offer size, trailing vs forward P/E, dividend yield caveats, and retail application checklist (IM Oct 2026).",
    date: "23 Oct 2026",
    dateISO: "2026-10-23",
    readingMinutes: 12,
    stats: [
      { label: "Offer price", value: "KES 7.50" },
      { label: "Fwd P/E", value: "~12.9×" },
    ],
    headlineFigure: "KES 7.50 offer",
    coverImage: noteCoverPath(KE_QUICKMART_IPO_SLUG),
    hasCalculator: false,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline:
            "Quickmart IPO Kenya: Offer Price, Valuation Multiples and Investor Checklist (October 2026)",
          description:
            "Secondary offer for sale of Quick Mart PLC shares — valuation multiples, dividend yield caveats, and retail checklist from the October 2026 IM.",
          inLanguage: "en-KE",
          ...orgGraphExtras(`${SITE}/finance/ke/${KE_QUICKMART_IPO_SLUG}`, "2026-10-23"),
        },
      ],
    },
  },
  {
    slug: KE_SACCO_MMF_SLUG,
    day: 11,
    category: "Kenya",
    region: "ke",
    title: "SACCO vs Money Market Fund in Kenya: Yield, Tax and Borrowing Leverage (2026)",
    seoTitle: "SACCO vs Money Market Fund in Kenya: Yield, Tax and Borrowing Leverage (2026)",
    shortTitle: "SACCO vs MMF — yield & leverage",
    cardBlurb:
      "MMF ~8.9% net vs unleveraged SACCO ~9.4% with correct 5%/15% tax split — and why ‘flat-rate’ loan arbitrage math misleads.",
    description:
      "Kenya DT-SACCO vs money market fund comparison — after-tax yields, liquidity, and a like-for-like test for 3× borrowing leverage (2026).",
    date: "23 Oct 2026",
    dateISO: "2026-10-23",
    readingMinutes: 11,
    stats: [
      { label: "MMF net", value: "~8.9%" },
      { label: "SACCO net*", value: "~9.4%" },
    ],
    headlineFigure: "SACCO net* ~9.4%",
    coverImage: noteCoverPath(KE_SACCO_MMF_SLUG),
    hasCalculator: false,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline: "SACCO vs Money Market Fund in Kenya: Yield, Tax and Borrowing Leverage (2026)",
          description:
            "Compare Kenyan MMF and DT-SACCO after-tax yields, liquidity, and borrowing leverage with correct withholding-tax treatment.",
          inLanguage: "en-KE",
          ...orgGraphExtras(`${SITE}/finance/ke/${KE_SACCO_MMF_SLUG}`, "2026-10-23"),
        },
      ],
    },
  },
  {
    slug: KE_KQ_DEBT_SWAP_SLUG,
    day: 16,
    category: "Kenya",
    region: "ke",
    title: "Kenya Airways’ KSh 122 billion debt swap: the conversion price decides everything",
    seoTitle: "Kenya Airways KSh 122B Debt Swap: What Shareholders Should Check",
    shortTitle: "KQ debt swap — dilution & break-even",
    cardBlurb:
      "KSh 122B debt-to-equity is approved in principle, not final. Dilution ≠ loss — the break-even strike and checklist for holders.",
    description:
      "Kenya Airways has a KSh 122B debt-to-equity plan but no conversion price yet. Verified facts, dilution math, the break-even strike and a decision checklist.",
    date: "1 Dec 2026",
    dateISO: "2026-12-01",
    readingMinutes: 9,
    stats: [
      { label: "Debt swap", value: "KSh 122B" },
      { label: "Equity", value: "−KSh 147.9B" },
      { label: "Share price*", value: "KSh 5.40" },
    ],
    headlineFigure: "Strike decides · not dilution %",
    coverImage: noteCoverPath(KE_KQ_DEBT_SWAP_SLUG),
    hasCalculator: false,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          headline: "Kenya Airways’ KSh 122B Debt Swap: The Conversion Price Decides Everything",
          description:
            "Verified facts, corrected dilution math and a decision checklist for Kenya Airways (NSE: KQ) shareholders.",
          inLanguage: "en-KE",
          image: `${SITE}/og/kenya-airways-debt-swap.jpg`,
          about: {
            "@type": "Corporation",
            name: "Kenya Airways PLC",
            tickerSymbol: "NSE: KQ",
          },
          ...orgGraphExtras(`${SITE}/finance/ke/${KE_KQ_DEBT_SWAP_SLUG}`, "2026-12-01"),
        },
      ],
    },
  },
  {
    slug: KE_WSA_BANKING_ETF_SLUG,
    day: 17,
    category: "Kenya",
    region: "ke",
    title: "WSA Banking ETF at KES 10: The 1.25% Fee and Break-Even Math",
    seoTitle: "WSA Banking ETF (WSAB.E0000) Fee and Break-Even Math",
    shortTitle: "WSA Banking ETF — fees & break-even",
    cardBlurb:
      "Kenya's first locally domiciled ETF lists at KES 10. What the 1.25% TER and NSE brokerage costs mean vs buying bank shares or an MMF.",
    description:
      "What the 1.25% TER and NSE brokerage costs mean for buying the WSA Banking Index ETF (WSAB.E0000) versus bank shares or a money market fund.",
    date: "7 Dec 2026",
    dateISO: "2026-12-07",
    readingMinutes: 10,
    stats: [
      { label: "TER", value: "1.25%" },
      { label: "NSE cost", value: "~2.1%" },
      { label: "Div WHT", value: "5%" },
    ],
    headlineFigure: "1.25% TER · KES 10",
    coverImage: "/notes/wsa-banking-etf-kes-10.jpg",
    hasCalculator: true,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          headline: "WSA Banking ETF (WSAB.E0000): Fee and Break-Even Math",
          description:
            "What the 1.25% TER and NSE brokerage costs mean for buying the WSA Banking Index ETF versus bank shares or an MMF.",
          inLanguage: "en-KE",
          image: `${SITE}/og/wsa-banking-etf-kes-10-v2.jpg`,
          about: {
            "@type": "InvestmentFund",
            name: "WSA Banking Index ETF",
            tickerSymbol: "NSE: WSAB.E0000",
          },
          ...orgGraphExtras(`${SITE}/finance/ke/${KE_WSA_BANKING_ETF_SLUG}`, "2026-12-07"),
        },
      ],
    },
  },
  {
    slug: US_ANTHROPIC_IPO_SLUG,
    day: 12,
    category: "Markets",
    region: "us",
    title: "Anthropic’s IPO at $83: what the filings confirm, and what the price implies",
    seoTitle: "Anthropic IPO (ANT) at $83: Verified Terms & Valuation Math",
    shortTitle: "Anthropic IPO at $83 — valuation math",
    cardBlurb:
      "Verified deal terms, S-1 financials, compute commitments, and a transparent scenario model — every figure sourced, our math labelled.",
    description:
      "Anthropic priced its IPO at $83. Verified deal terms, governance, S-1 financials and compute commitments, plus a transparent expected-value scenario model.",
    date: "19 Nov 2026",
    dateISO: "2026-11-19",
    readingMinutes: 9,
    stats: [
      { label: "IPO price", value: "$83.00" },
      { label: "Base raise", value: "$81.34B" },
      { label: "Implied value", value: "~$1.5T" },
    ],
    headlineFigure: "$83 IPO · ~$1.5T",
    coverImage: noteCoverPath(US_ANTHROPIC_IPO_SLUG),
    hasCalculator: false,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          headline: "Anthropic IPO (ANT) at $83: Verified Terms & Valuation Math",
          description:
            "Verified deal terms, governance, S-1 financials and compute commitments for the Anthropic IPO, with a transparent scenario model.",
          inLanguage: "en-US",
          image: `${SITE}/og/anthropic-ipo-ant-nasdaq.jpg`,
          about: {
            "@type": "Corporation",
            name: "Anthropic, PBC",
            tickerSymbol: "ANT",
          },
          ...orgGraphExtras(`${SITE}/finance/us/${US_ANTHROPIC_IPO_SLUG}`, "2026-11-19"),
        },
      ],
    },
  },
  {
    slug: US_BUY_STOCKS_KE_SLUG,
    day: 13,
    category: "Markets",
    region: "us",
    title: "How to buy and trade US stocks from Kenya",
    seoTitle: "Buy & Trade US Stocks from Kenya: Brokers & TradingView",
    shortTitle: "Buy US stocks from Kenya — Hisa & IBKR",
    cardBlurb:
      "Hisa vs Interactive Brokers, CMA checks, TradingView, EAT hours and the total cost Kenyan investors actually pay.",
    description:
      "How Kenyan investors buy and trade US stocks: Hisa, Interactive Brokers, other brokers, CMA checks, TradingView charts and the costs to expect.",
    date: "19 Nov 2026",
    dateISO: "2026-11-19",
    readingMinutes: 10,
    stats: [
      { label: "Routes", value: "Hisa · IBKR" },
      { label: "Hours (EAT)", value: "16:30–00:00" },
    ],
    headlineFigure: "Hisa · IBKR · TradingView",
    coverImage: noteCoverPath(US_BUY_STOCKS_KE_SLUG),
    hasCalculator: false,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          headline: "Buy & Trade US Stocks from Kenya: Brokers & TradingView",
          description:
            "How Kenyan investors buy and trade US-listed stocks: Hisa, Interactive Brokers, other brokers, CMA checks and TradingView.",
          inLanguage: "en-KE",
          image: `${SITE}/og/buy-us-stocks-from-kenya.jpg`,
          ...orgGraphExtras(`${SITE}/finance/us/${US_BUY_STOCKS_KE_SLUG}`, "2026-11-19"),
        },
      ],
    },
  },
  {
    slug: US_NOV20_SELL_OFF_SLUG,
    day: 14,
    category: "Markets",
    region: "us",
    title: "The Nov 20 sell-off: what the data shows, and what it does not prove",
    seoTitle: "Nov 20 Sell-Off: What the Data Shows (and Doesn’t)",
    shortTitle: "Nov 20 sell-off — duration & volatility",
    cardBlurb:
      "S&P and Dow closed in correction. Verified closes, four explanations tested, and corrected equity-duration plus vol-targeting math.",
    description:
      "The S&P 500 and Dow closed in correction on Nov 20, 2026. Verified data, what drove it, corrected duration math and the limits of the volatility story.",
    date: "21 Nov 2026",
    dateISO: "2026-11-21",
    readingMinutes: 9,
    stats: [
      { label: "S&P Friday", value: "−3.70%" },
      { label: "VIX", value: "35.89" },
      { label: "10Y yield", value: "4.92% (−12 bp)" },
    ],
    headlineFigure: "S&P −3.7% · VIX 35.89",
    coverImage: noteCoverPath(US_NOV20_SELL_OFF_SLUG),
    hasCalculator: false,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          headline: "Nov 20 Sell-Off: What the Data Shows (and Doesn’t)",
          description:
            "Verified Nov 20, 2026 closing data, evidence for and against each explanation, and corrected equity-duration and volatility-targeting math.",
          inLanguage: "en",
          image: `${SITE}/og/nov-20-sell-off-desk.jpg`,
          ...orgGraphExtras(`${SITE}/finance/us/${US_NOV20_SELL_OFF_SLUG}`, "2026-11-21"),
        },
      ],
    },
  },
  {
    slug: US_AI_VS_DOTCOM_SLUG,
    day: 15,
    category: "Markets",
    region: "us",
    title: "Is AI the same bubble with better balance sheets?",
    seoTitle: "AI Bubble vs Dot-Com: Is It the Same Crash?",
    shortTitle: "AI boom vs dot-com — what’s different",
    cardBlurb:
      "Cisco was profitable in 2000 too. Valuations, hyperscaler capex vs cash flow, concentration and failure points — scored.",
    description:
      "Cisco was profitable in 2000 and the Nasdaq still fell hard. Verified numbers on how the AI boom differs, where it rhymes and what could break.",
    date: "23 Nov 2026",
    dateISO: "2026-11-23",
    readingMinutes: 11,
    stats: [
      { label: "Hyperscaler capex", value: "~$730B" },
      { label: "Q3 capex / OCF", value: "~115%" },
      { label: "Top-10 weight", value: "39.2%" },
    ],
    headlineFigure: "Capex > cash flow · not 2000",
    coverImage: noteCoverPath(US_AI_VS_DOTCOM_SLUG),
    hasCalculator: false,
    published: true,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          headline: "AI Bubble vs Dot-Com: Is It the Same Crash?",
          description:
            "How the AI boom differs from the dot-com bubble and where it rhymes, with verified figures and scenario math.",
          inLanguage: "en",
          image: `${SITE}/og/ai-vs-dot-com.jpg`,
          ...orgGraphExtras(`${SITE}/finance/us/${US_AI_VS_DOTCOM_SLUG}`, "2026-11-23"),
        },
      ],
    },
  },
];

export const FINANCE_CATEGORIES: Array<FinanceCategory | "All"> = [
  "All",
  "Credit",
  "Debt",
  "Loans",
  "Tax",
  "Markets",
  "Kenya",
];

export function getFinanceNoteBySlug(slug: string): FinanceNote | undefined {
  return financeNotes.find((note) => note.slug === slug);
}

export function listPublishedFinanceNotes(): FinanceNote[] {
  return financeNotes.filter((note) => note.published).sort((a, b) => b.day - a.day);
}

export function listRelatedFinanceNotes(slug: string, limit = 3): FinanceNote[] {
  const current = getFinanceNoteBySlug(slug);
  const published = listPublishedFinanceNotes().filter((n) => n.slug !== slug);
  if (!current) return published.slice(0, limit);
  const same = published.filter((n) => n.category === current.category);
  const rest = published.filter((n) => n.category !== current.category);
  return [...same, ...rest].slice(0, limit);
}
