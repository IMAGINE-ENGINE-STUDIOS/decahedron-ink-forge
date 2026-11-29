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

/** Published editions, newest first. Empty until the newsletter launches. */
export const editions: BlogEdition[] = [];

export const getEditionBySlug = (slug: string): BlogEdition | undefined =>
  editions.find((e) => e.slug === slug);
