/**
 * Geometry of Capital — the Decahedron Ventures newsletter.
 *
 * This module is the single source of truth for the /blog archive.
 * Each published edition is added to `editions` as one BlogEdition
 * record; the index (/blog) and the edition page (/blog/:slug) render
 * entirely from this data. Editions are listed newest first.
 *
 * Editorial discipline: educational and market content only. Nothing
 * here is an offer to sell securities, a solicitation, or a promise
 * of returns.
 */

export interface BlogEdition {
  /** URL slug, e.g. "the-shape-of-a-term-sheet" — served at /blog/:slug */
  slug: string;
  /** Edition number, starting at 1 */
  edition: number;
  /** The weekday topic the edition belongs to (see WEEKLY_TOPICS) */
  topic: string;
  /** Publication date, ISO format (YYYY-MM-DD) */
  date: string;
  /** Edition title */
  title: string;
  /** One- or two-sentence summary shown on the index and the edition page */
  standfirst: string;
  /** Cover image path (served from /public) */
  cover: string;
  /** Full text of the edition, one string per paragraph */
  body: string[];
  /** Sources cited by the edition */
  sources: { label: string; url: string }[];
  /** Link to the edition on LinkedIn, once published there */
  linkedinUrl: string | null;
}

export interface WeeklyTopic {
  day: string;
  topic: string;
  framing: string;
}

/** The week's geometry: five days, five topics, in order. */
export const WEEKLY_TOPICS: WeeklyTopic[] = [
  {
    day: "Monday",
    topic: "Investments",
    framing: "How investment decisions are framed, structured and governed.",
  },
  {
    day: "Tuesday",
    topic: "Capital Markets",
    framing: "The structure and movement of public and private capital markets.",
  },
  {
    day: "Wednesday",
    topic: "Fund Finance",
    framing: "The mechanics of funds — structures, terms and the formation of capital.",
  },
  {
    day: "Thursday",
    topic: "Frontier Sectors",
    framing: "The sectors where a new geometry of capital is being drawn.",
  },
  {
    day: "Friday",
    topic: "The Week in Markets",
    framing: "A measured reading of the week's market structure, to close the week.",
  },
];

/** Published editions, newest first. */
export const editions: BlogEdition[] = [
  {
    slug: "week-2-the-geometry-of-capital",
    edition: 2,
    topic: "The Week's Geometry",
    date: "2026-12-10",
    title: "Week 2 — The Geometry of Capital",
    standfirst:
      "The second week of Geometry of Capital — four studies in how capital is structured, allocated and grown.",
    cover: "/post-w2-mon-golden.png",
    body: [
      "Monday — Investments",
      "An investment committee can say many things about a company. The position size says what it actually believes.",
      "Conviction, in portfolio construction, is not a feeling; it is a proportion. Capital allocated is the one statement a manager cannot hedge with language — every other asset in the portfolio is resized by the decision. To fund one company at twice the weight of another is to publish a judgment, in numbers, about relative quality, timing, and risk.",
      "This is why sizing deserves the same rigour as selection. The questions are structural: How much of the portfolio should a single outcome be allowed to decide? How much reserve does this position require behind it? What evidence would justify adding, and what evidence would require restraint?",
      "Selection chooses the companies. Sizing chooses the consequences. The geometry of a portfolio is drawn less by what it holds than by how much of each thing it holds — and in what proportion to everything else.",
      "Tuesday — Capital Markets",
      "Every price in a capital market is dated. The same capital, promised at different times, trades at different values — and the map of those values is the yield curve.",
      "The curve is the market's geometry of time. Short rates reflect the present cost of money; long rates encode expectations — of growth, of inflation, of risk — compounded over years. When the curve steepens, flattens, or inverts, the market is redrawing its picture of the future, and every asset priced against it is repriced in turn.",
      "This is why rates matter beyond bonds. A company's cost of capital, a fund's hurdle, a household's mortgage — all are read off the same curve. The discount rate is the quiet variable inside every valuation, and the curve is where it lives.",
      "To read markets well is to read time as a price — and to remember that the price changes daily.",
      "Wednesday — Fund Finance",
      "A fund's early years are drawn in negative space.",
      "Capital is called, invested, and marked at values that lag the work being done inside the companies. Fees and early write-downs arrive before the gains do. Plotted over time, the result is the J-curve: performance that dips before it rises, by construction, not by failure.",
      "Mature fund finance is largely the management of that curve. Distributions — capital returned to investors — are its proof. A valuation is an opinion, however honestly audited; a distribution is a fact. This is why experienced investors read a fund in two registers: value on paper, and cash returned — and they weight the second more heavily as a fund ages.",
      "The discipline is symmetrical. Return capital when returns are real, rather than holding it to flatter a paper mark. The curve, like every honest drawing, is judged by where it ends — in distributions, not in projections.",
      "Thursday — Frontier Sectors",
      "Frontier companies rarely run on a single kind of capital.",
      "A photonics or space company may be financed, in sequence or in parallel, by research grants that fund the science, government programmes that fund the first deployment, strategic investors who bring distribution as well as money, and venture capital that funds the company itself. Each layer prices a different risk, on a different clock, with different expectations of return.",
      "This layered structure — the capital stack — is not a complication of frontier finance. It is the design. Non-dilutive capital absorbs the risks equity prices most expensively: unproven physics, long certification paths, first-of-kind facilities. Equity then funds what it prices best: team, product, and market.",
      "The investor's task changes accordingly. Diligence is not only whether the technology works, but whether each stage of its development is matched to the layer of capital built to fund it. In frontier sectors, the stack is the strategy.",
    ],
    sources: [],
    linkedinUrl: null,
  },
  {
    slug: "week-1-the-geometry-of-capital",
    edition: 1,
    topic: "The Week's Geometry",
    date: "2026-12-04",
    title: "Week 1 — The Geometry of Capital",
    standfirst:
      "The first week of Geometry of Capital — five studies in how capital is structured, allocated and grown.",
    cover: "/geometry-of-capital-series-logo.png",
    body: [
      "Monday — Investments",
      "Decahedron Ventures returns to this page with a simple conviction: capital has a geometry.",
      "Every portfolio is a construction. Proportions decide how weight is carried — how much rests in conviction, how much in reserve, how much in the patience to wait. Long before a return is reported, it is determined by structure: what was funded, in what sequence, at what size, and with what discipline when conditions changed.",
      "Geometry of Capital is where we will examine that structure in public. Each week: investments on Monday, capital markets on Tuesday, fund finance on Wednesday, frontier sectors on Thursday, and the week in markets on Friday.",
      "No noise, and no promises — only the measured study of how capital is structured, allocated, and grown.",
      "We begin again, deliberately.",
      "Tuesday — Capital Markets",
      "Capital markets perform one task: they move capital from those who have it to those who can build with it, and they price the distance between the two.",
      "That distance has components — time, uncertainty, and trust. A primary market sets the first price when new securities are issued. Secondary markets then reprice that judgment continuously, thousands of times a day, as information arrives. Liquidity is what makes the repricing honest: the ability to exit is what gives an entry price its meaning.",
      "Viewed geometrically, a market is a set of proportions in motion. Indices weight companies by size; portfolios weight assets by conviction; prices weight the future by probability.",
      "Understanding markets begins with seeing the structure beneath the quotation — not where a price is, but what the price is measuring.",
      "Wednesday — Fund Finance",
      "A fund is a schedule before it is a portfolio.",
      "Investors commit capital; the manager calls it in stages, as opportunities are underwritten. Between commitment and deployment sits the discipline of fund finance: pacing calls so capital is neither idle nor strained, holding reserves for follow-on decisions, and measuring net asset value as the portfolio's honest, if provisional, mark.",
      "The proportions matter. Too little reserve, and a fund cannot support its strongest companies when they need it. Too much, and committed capital sits unproductive. The investment period, the recycling of early proceeds, the sequencing of exits — each is a structural choice made years before its consequences are known.",
      "Fund finance rarely makes headlines. It is, nonetheless, where the geometry of a fund is drawn: quietly, in advance, and in ratios.",
      "Thursday — Frontier Sectors",
      "Frontier sectors test the standard geometry of venture capital.",
      "A software company can iterate in weeks. A photonics, space, or advanced-materials company iterates in fabrication runs, test campaigns, and regulatory milestones — cycles measured in quarters and years, with capital requirements to match. The science is not slower; the feedback loops are physical.",
      "This changes how capital must be structured. Financing is staged against technical milestones rather than calendar dates. Reserves carry more weight, because the distance between a working prototype and a manufacturable product is where frontier companies most often run out of road. Timelines extend, and so must the patience of the capital behind them.",
      "None of this makes frontier sectors uninvestable. It makes them a distinct discipline — one where understanding the underlying technology is not diligence decoration, but the substance of the investment decision itself.",
      "Friday — The Week in Markets",
      "The week in markets: a study in proportion.",
      "In a four-session week shortened by Thanksgiving, U.S. equities staged their strongest advance in more than a year. The S&P 500 rose 5.6% to close at 7,297.49 — its best week since April 2025. The Nasdaq Composite gained 6.7% to 24,129.50, and the Dow Jones Industrial Average added 5.5% to 50,774.94, its best week since 2022. Small caps kept pace: the Russell 2000 rose 6.5%.",
      "Context gives the numbers their shape. The rally followed the prior week's sharp decline and recovered only part of November's losses: even after Friday's close, the S&P 500 stood 3.7% below its October 30 level.",
      "A single week, in either direction, is a data point. The structure — what was sold, what was bought back, and at what valuations — is the information.",
    ],
    sources: [
      {
        label:
          "Associated Press index summary, via Barchart — How major US stock indexes fared Friday 11/27/2026",
        url: "https://www.barchart.com/story/news/9036297/how-major-us-stock-indexes-fared-friday-11-27-2026",
      },
      {
        label: "Reuters market coverage, via LA Post",
        url: "https://www.lapost.com/content/wall-st-futures-surge-as-investors-return-from-holiday",
      },
      {
        label: "Investopedia — Stock Market Today, November 27, 2026",
        url: "https://www.investopedia.com/stock-market-today-dow-jones-s-and-p-500-nasdaq-11272026-12283022",
      },
      {
        label: "First Financial Trust — weekly market table, November 30, 2026",
        url: "https://www.firstfinancialtrust.com/2026/11/30/marketing-week-november-30-2026/",
      },
      {
        label: "Webull market coverage — November context for the S&P 500",
        url: "https://www.webull.com/news/16001432409367552",
      },
    ],
    linkedinUrl: null,
  },
];

export const getEditionBySlug = (slug: string): BlogEdition | undefined =>
  editions.find((e) => e.slug === slug);
