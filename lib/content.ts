/**
 * lib/content.ts — SINGLE SOURCE OF TRUTH for all copy.
 *
 * Every string here is transcribed VERBATIM from BuildSpec §6.
 * Components and sections must import from here; no hardcoded copy anywhere else.
 *
 * Per-mandate accent identity (spec §4.2):
 *   zivon   #2563EB  (intelligence — blue)
 *   gtm     #34D6C8  (expansion — aqua/teal)
 *   product #7C5CFF  (growth — violet)
 */

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

/** The three parallel mandates — the core identity used across the page. */
export type Mandate = "zivon" | "gtm" | "product";

export interface NavLink {
  id: string;
  label: string;
}

export interface NavContent {
  wordmark: string;
  links: NavLink[];
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  meta: string[];
  scrollCue: string;
}

export interface MandateKeyword {
  term: string;
  accent: Mandate;
}

export interface MandateContent {
  eyebrow: string;
  body: string[];
  keywords: MandateKeyword[];
}

export interface HubItem {
  id: Mandate;
  label: string;
  accent: string;
  teaser: string;
}

export interface HubContent {
  eyebrow: string;
  items: HubItem[];
}

export interface FeatureCardContent {
  title: string;
  body: string;
}

export interface SuccessContent {
  label: string;
  body: string;
}

export interface MandateDetailContent {
  eyebrow: string;
  heading: string;
  lead: string;
  intro?: string;
  accent: string;
  /** CSS custom property name carrying this mandate's accent (e.g. "--zivon"). */
  accentVar: string;
  cards: FeatureCardContent[];
  success: SuccessContent;
}

export interface OperateContent {
  eyebrow: string;
  cards: FeatureCardContent[];
}

export interface TargetBlockContent {
  id: Mandate;
  label: string;
  body: string;
  numeral?: number;
  suffix?: string;
}

export interface TargetsContent {
  eyebrow: string;
  blocks: TargetBlockContent[];
}

export interface CloseContent {
  statement: string;
  footer: string;
}

export interface Content {
  nav: NavContent;
  hero: HeroContent;
  mandate: MandateContent;
  hub: HubContent;
  zivon: MandateDetailContent;
  gtm: MandateDetailContent;
  product: MandateDetailContent;
  operate: OperateContent;
  targets: TargetsContent;
  close: CloseContent;
}

/* ------------------------------------------------------------------ */
/* Accent constants (spec §4.2)                                       */
/* ------------------------------------------------------------------ */

export const ACCENTS: Record<Mandate, string> = {
  zivon: "#2563EB",
  gtm: "#34D6C8",
  product: "#7C5CFF",
};

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

export const content: Content = {
  nav: {
    wordmark: "SpeakX · Founder's Office",
    links: [
      { id: "mandate", label: "Mandate" },
      { id: "zivon", label: "Zivon" },
      { id: "gtm", label: "GTM" },
      { id: "product", label: "Product" },
      { id: "operate", label: "Operate" },
      { id: "targets", label: "90 Days" },
    ],
  },

  hero: {
    eyebrow: "FOUNDER'S OFFICE",
    title: "Chief of Staff",
    subtitle: "Role & Responsibilities",
    meta: ["Jaya Todi", "Reports to Founder", "SpeakX"],
    scrollCue: "Scroll to explore.",
  },

  mandate: {
    eyebrow: "THE MANDATE",
    body: [
      "As Chief of Staff in the Founder's Office, you are a force multiplier for the founder and the company. You will work across three high-leverage mandates in parallel — building the company's central intelligence on Zivon, partnering on international expansion (GTM), and owning two core growth levers in product (Referrals & Winback).",
      "You are expected to operate with high ownership, move fast, and bring clarity where there is ambiguity. These are not advisory roles — you own outcomes end-to-end. You will work directly with the founder, with success measured against the objectives set together for each mandate.",
    ],
    keywords: [
      { term: "Zivon", accent: "zivon" },
      { term: "GTM", accent: "gtm" },
      { term: "Referrals & Winback", accent: "product" },
    ],
  },

  hub: {
    eyebrow: "THREE MANDATES · IN PARALLEL",
    items: [
      {
        id: "zivon",
        label: "Central Intelligence on Zivon",
        accent: ACCENTS.zivon,
        teaser: "The single source of truth on the state of the company.",
      },
      {
        id: "gtm",
        label: "GTM — International Expansion",
        accent: ACCENTS.gtm,
        teaser: "Partner on launching SpeakX in new international markets.",
      },
      {
        id: "product",
        label: "Product — Referrals & Winback",
        accent: ACCENTS.product,
        teaser: "Own two of SpeakX's most important growth levers.",
      },
    ],
  },

  zivon: {
    eyebrow: "MANDATE 01",
    heading: "Central Intelligence on Zivon",
    lead: "Zivon is the platform; your job is to build the company's central intelligence on it — the single source of truth that answers, at any moment: what is happening across the company, who is doing what, and what needs the founder's attention?",
    intro:
      "You are responsible for building this central intelligence from the ground up on Zivon. Your ownership covers:",
    accent: ACCENTS.zivon,
    accentVar: "--zivon",
    cards: [
      {
        title: "Data aggregation.",
        body: "Bring together every meaningful data source — product, growth, revenue, and operations — into one unified intelligence layer. The founder should never have to chase numbers across tools.",
      },
      {
        title: "Who's-doing-what tracking.",
        body: "Build clear visibility into team ownership and accountability — what each function and person is working on, and where things stand.",
      },
      {
        title: "Product & feature intelligence.",
        body: "Track everything happening in product — launches, experiments, feature status, and outcomes — so the state of the product is always legible.",
      },
      {
        title: "Insights & alerts.",
        body: "Go beyond dashboards. Surface insights, flag anomalies, and put the decisions that need the founder's attention at the top of the pile.",
      },
    ],
    success: {
      label: "WHAT SUCCESS LOOKS LIKE",
      body: "The central intelligence on Zivon becomes the founder's daily operating system — trusted, accurate, and the first place anyone looks to understand the state of the company.",
    },
  },

  gtm: {
    eyebrow: "MANDATE 02",
    heading: "GTM — International Expansion",
    lead: "International expansion is owned by Deepanshi. You work alongside her as a partner — bringing additional firepower to research and launch execution, not owning the mandate.",
    accent: ACCENTS.gtm,
    accentVar: "--gtm",
    cards: [
      {
        title: "Market identification.",
        body: "Partner with Deepanshi to research and assess the 2–3 international markets with the strongest opportunity for SpeakX — market size, competition, demand signals, localization needs, and go-to-market economics.",
      },
      {
        title: "Launch support.",
        body: "Support the full launch of the SpeakX app in the selected 2–3 markets — across localization, positioning, acquisition, channel setup, and early growth — working closely with Deepanshi to drive execution.",
      },
    ],
    success: {
      label: "WHAT SUCCESS LOOKS LIKE",
      body: "Working with Deepanshi, SpeakX is fully launched and live in 2–3 new international markets within the first 90 days, with a credible early-traction story and a repeatable playbook for the next markets.",
    },
  },

  product: {
    eyebrow: "MANDATE 03",
    heading: "Product — Referrals & Winback",
    lead: "You are the end-to-end owner of two of SpeakX's most important growth levers.",
    accent: ACCENTS.product,
    accentVar: "--product",
    cards: [
      {
        title: "Referrals.",
        body: "Own the strategy, design, and execution of the referral program — turning existing users into a growth engine. Define the mechanics, incentives, and experience, ship them with the product and eng teams, and iterate against measurable targets.",
      },
      {
        title: "Winback.",
        body: "Own the program to bring churned users back — understanding why they left, designing the right re-engagement and offer strategy, and recovering a meaningful volume of lapsed users.",
      },
    ],
    success: {
      label: "WHAT SUCCESS LOOKS LIKE",
      body: "Within 90 days, the referral program contributes 5% of revenue and the winback program contributes a further 5% — a combined 10% revenue increment that you own and report against.",
    },
  },

  operate: {
    eyebrow: "HOW YOU'LL OPERATE",
    cards: [
      {
        title: "High ownership.",
        body: "You own outcomes, not tasks. When something is ambiguous, you bring a recommendation, not just a question.",
      },
      {
        title: "Parallel execution.",
        body: "All three mandates run simultaneously. Prioritization and sequencing within them is yours to manage, in sync with the founder.",
      },
      {
        title: "Direct line to the founder.",
        body: "You work closely with the founder, with objectives and priorities set together and reviewed on a regular cadence.",
      },
      {
        title: "Bias to clarity and speed.",
        body: "The Founder's Office exists to create leverage. Your job is to make the company faster, sharper, and better-informed.",
      },
    ],
  },

  targets: {
    eyebrow: "FIRST 90 DAYS · TARGETS",
    blocks: [
      {
        id: "zivon",
        label: "Zivon",
        body: "Stand up a working version of the central intelligence — core data sources connected, who's-doing-what visible, and a daily/weekly intelligence view the founder actually uses.",
      },
      {
        id: "gtm",
        label: "GTM",
        body: "Partner with Deepanshi to complete full launch of the SpeakX app in 2–3 international markets, live and in-market.",
        numeral: 3,
        suffix: " markets",
      },
      {
        id: "product",
        label: "Product",
        body: "Build and ship the referral program (5% of revenue) and the winback program (5% of revenue) — a combined 10% revenue increment by day 90.",
        numeral: 10,
        suffix: "%",
      },
    ],
  },

  close: {
    statement:
      "This document defines the scope and expectations of the role. Specific objectives, metrics, and timelines will be set and reviewed directly with the founder.",
    footer: "SpeakX · Founder's Office · Confidential",
  },
};
