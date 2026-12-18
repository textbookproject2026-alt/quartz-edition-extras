/**
 * The version history as readers see it (history redesign, 18 Dec 2026): a page's
 * versions are its publishes, newest first, each with the changes folded into it,
 * who made them and its size in words; what the authors accepted waits for the next
 * publish; readers' open suggestions and what was declined come from the function.
 * The data is quartz-book's /.well-known/history.json (version 2, built with the
 * site) and the function's /api/history. Pure helpers; version.ts (Read) and
 * book-history.ts (/history, History v2: the one history page) draw them.
 */
import type { Role } from "./roles";

/** One change folded into a version, or waiting for the next publish. */
export interface Change {
  date: string;
  who: string;
  role: Role | null;
  summary: string;
  pr?: number;
  /** An accepted reader suggestion's issue (its #issue-<n> anchor). */
  issue?: number;
  /** Only for "a reader" changes: the commit whose name the function can find. */
  sha?: string;
}
/** One published version of a page: one publish that changed its text. */
export interface Version {
  /** "2026-04-12", "2026-04-12-2" for a second publish that day: ?version=<id>. */
  id: string;
  sha: string;
  date: string;
  /** The version before it (absent for the first). */
  base?: string;
  /** The page's path in this version, where it has moved since. */
  path?: string;
  /** The page's path in the version before, where that differs. */
  basePath?: string;
  added: number;
  removed: number;
  /** Only formatting, details or spacing changed: no word did. */
  minor?: boolean;
  /** Its row's first line: the first change's summary and "and n more", or what its diff did. */
  summary?: string;
  /** One of several publishes that day, shown in the day's last (History v3's version pages). */
  folded?: boolean;
  changes: Change[];
}
export interface PageHistory {
  path: string;
  source: string;
  title: string;
  /** Newest first. */
  versions: Version[];
  /** Accepted, not yet published: newest first. */
  waiting: Change[];
}
export interface Release {
  tag: string;
  date: string;
}
export interface BookHistory {
  version: 2;
  releases: Release[];
  pages: PageHistory[];
  declined?: DeclinedItem[];
  /** SHA-256 (hex) of the names the book hides (credit-overrides.yml `hide`), as nameKey makes them. */
  hidden?: string[];
  /** Listed authors' and editors' GitHub logins (lower-cased) -> their names. */
  logins?: Record<string, string>;
  /** Merged names (credit-overrides.yml), by nameKey -> the name they show as. */
  aliases?: Record<string, string>;
}

/** As the builder makes them (lib.mjs filterKey): an id, a query value and a CSS value. */
export const filterKey = (s: string): string =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "x";

/** A page's key on /history (lib.mjs pageKey): its source path without .md ("chapters-chapter-01"). */
export const pageKey = (source: string): string => filterKey(source.replace(/\.md$/i, ""));

/** A name as compared (the credits' nameKey): Unicode-normalised, spaces collapsed, case-folded. */
export const nameKey = (s: string): string =>
  s.normalize("NFKC").replace(/\s+/g, " ").trim().toLowerCase();

/** Never a person, on any book: anything named like Claude, or a bot. */
export const ALWAYS_HIDDEN = /claude|\[bot\]/i;
export interface OpenItem {
  kind: "edit" | "note" | "suggestion";
  number: number;
  url: string;
  date: string;
  summary: string;
  who: { name: string; github?: string } | null;
  paragraph?: number;
  files?: string[];
}

/** A member's comment on a declined item (batch 2c). */
export interface DeclinedComment {
  id: number;
  member: string;
  name: string;
  date: string;
  text: string;
}
/**
 * A proposal, note or suggestion the authors declined (batch 2c), from the
 * function's /api/history?declined=1 (and the build's copy in history.json).
 * `date` is when it was declined; `proposed` when it was sent.
 */
export interface DeclinedItem {
  kind: "edit" | "note" | "suggestion";
  number: number;
  url: string;
  date: string;
  proposed: string;
  summary: string;
  who: { name: string; github?: string } | null;
  files?: string[];
  paragraph?: number;
  reason: string | null;
  decliner: string | null;
  comments: DeclinedComment[];
}

/** Only well-formed declined items: anything else in an answer is dropped. */
export const readDeclined = (data: unknown): DeclinedItem[] =>
  (Array.isArray(data) ? data : []).filter(
    (d): d is DeclinedItem =>
      !!d &&
      Number.isInteger(d.number) &&
      typeof d.date === "string" &&
      typeof d.url === "string" &&
      /^https:\/\/github\.com\//.test(d.url) &&
      ["edit", "note", "suggestion"].includes(d.kind) &&
      Array.isArray(d.comments),
  );

/** The book's history file, or null when it isn't one (an edition, a site built before version 2). */
export const readBookHistory = (data: unknown): BookHistory | null => {
  const d = data as BookHistory | null;
  return d && d.version === 2 && Array.isArray(d.pages) && Array.isArray(d.releases) ? d : null;
};

/** "2026 edition" for a year's tag (v2026), else "Release 0.1". */
export const releaseLabel = (tag: string): string => {
  const t = tag.replace(/^v/i, "");
  return /^\d{4}$/.test(t) ? `${t} edition` : `Release ${t}`;
};

/** /api/history beside the configured /api/page-revision, with its book. "" if it can't be derived. */
export const historyApi = (
  revisionEndpoint: string,
  path = "",
  extra: Record<string, string> = {},
): string => {
  try {
    const rev = new URL(revisionEndpoint, "https://x.invalid");
    const url = new URL("history", rev);
    url.searchParams.set("book", rev.searchParams.get("book") ?? "");
    if (path) url.searchParams.set("path", path);
    for (const [k, v] of Object.entries(extra)) url.searchParams.set(k, v);
    return revisionEndpoint.startsWith("http") ? url.toString() : `${url.pathname}${url.search}`;
  } catch {
    return "";
  }
};

/** /api/page-revision with these parameters added to the configured endpoint (which carries ?book=). */
export const revisionUrl = (endpoint: string, params: Record<string, string>): string => {
  const url = new URL(endpoint, location.href);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return url.toString();
};

/** The role of the person behind an open item: theirs in the page's history if they have one there, else contributor. */
export const openRole = (item: { who: OpenItem["who"] }, known: Change[]): Role => {
  const names = [item.who?.github, item.who?.name].filter(Boolean).map((n) => n!.toLowerCase());
  const seen = known.find(
    (e) => e.role && e.role !== "contributor" && names.includes(e.who.toLowerCase()),
  );
  return seen?.role ?? "contributor";
};

/** What a proposal or note is, in words: "Proposed edit", "Note on ¶4", "Suggestion". */
export const openKind = (item: { kind: OpenItem["kind"]; paragraph?: number }): string =>
  item.kind === "edit"
    ? "Proposed edit"
    : item.kind === "note"
      ? item.paragraph
        ? `Note on ¶ ${item.paragraph}`
        : "Note"
      : "Suggestion";

/**
 * An item's line as readers see it: a note as "Note on ¶ 1: " and its first line (the
 * function's summary), never a title with a file's path ("Note on ¶1: chapters/x.md").
 */
export const itemSummary = (item: {
  kind: OpenItem["kind"];
  paragraph?: number;
  summary?: string;
}): string => {
  const s = (item.summary ?? "").trim();
  const bare = !s || /^(?:Note on ¶ ?\d*|Suggested edit):? ?\S*\.md$/.test(s);
  if (item.kind === "note") return bare ? openKind(item) : `${openKind(item)}: ${s}`;
  return bare ? openKind(item) : s;
};

/** The people behind changes, each once, in order. */
export const peopleOf = (changes: Change[]): { who: string; role: Role | null }[] => {
  const seen = new Map<string, { who: string; role: Role | null }>();
  for (const c of changes)
    if (c.who && !seen.has(c.who.toLowerCase()))
      seen.set(c.who.toLowerCase(), { who: c.who, role: c.role });
  return [...seen.values()];
};

/** A version's first line, as the builder wrote it (older files: its first change's summary). */
export const summaryOf = (v: Version): string =>
  v.summary ?? v.changes[0]?.summary ?? (v.base ? "Edits" : "First published");

/** Where an old version of the page is read: this page's address with ?version=<id>. */
export const versionHref = (id: string): string => `?version=${encodeURIComponent(id)}`;

/** The page's path a version was read at (it may have moved since). */
export const pathOf = (page: PageHistory, v: Version): string => v.path ?? page.source;

/** A history entry's stable anchor: "pr-<n>" for a proposal (pull request), "issue-<n>" for a note or suggestion. */
export const anchorOf = (
  kind: "edit" | "note" | "suggestion" | "pr" | "issue",
  n: number,
): string => `${kind === "edit" || kind === "pr" ? "pr" : "issue"}-${n}`;

/** A change's anchor, from the pull request or issue it came through: "" for neither. */
export const changeAnchor = (c: Change): string =>
  c.pr ? anchorOf("pr", c.pr) : c.issue ? anchorOf("issue", c.issue) : "";

/** A change's discussion on GitHub (its pull request or issue), from the book's repo; "" for neither. */
export const discussionUrl = (c: Change, repo: string): string =>
  !repo
    ? ""
    : c.pr
      ? `https://github.com/${repo}/pull/${c.pr}`
      : c.issue
        ? `https://github.com/${repo}/issues/${c.issue}`
        : "";

/**
 * The follow link a reader is given after sending (8a): the item's entry on the
 * book's /history page, from its GitHub URL ("…/issues/12" -> "/history#issue-12",
 * "…/pull/7" -> "/history#pr-7"). null for anything else. Links already sent have
 * this shape, so it never changes.
 */
export const followUrl = (githubUrl: unknown, origin: string): string | null => {
  const m =
    typeof githubUrl === "string"
      ? /^https:\/\/github\.com\/[^/]+\/[^/]+\/(issues|pull)\/(\d+)$/.exec(githubUrl)
      : null;
  return m ? `${origin}/history#${anchorOf(m[1] === "pull" ? "pr" : "issue", Number(m[2]))}` : null;
};

/** mode=item's answer (the function), for an item the build hasn't drawn yet. */
export interface ItemState {
  number: number;
  kind: "edit" | "note" | "suggestion";
  url: string;
  summary: string;
  state: "open" | "closed";
  created: string;
  closed?: string | null;
  merged?: boolean;
  reason?: string | null;
  accepted?: boolean;
  who?: { name: string } | null;
  files?: string[];
}

/** The /history states, as its State filter says them. */
export const STATE_LABELS = {
  published: "Published",
  waiting: "Accepted, coming next",
  suggestions: "Suggestions",
  declined: "Declined",
} as const;
export type State = keyof typeof STATE_LABELS;

/** Which state an item is in from mode=item: accepted ones wait until the next build shows them published. */
export const itemState = (it: ItemState): "suggestions" | "waiting" | "declined" =>
  it.state === "open"
    ? it.accepted
      ? "waiting"
      : "suggestions"
    : it.merged || it.reason === "completed"
      ? "waiting"
      : "declined";
