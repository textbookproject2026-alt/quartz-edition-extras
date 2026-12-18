/**
 * Page history (⋯ → Page history), as Wikipedia's revision history: one row per
 * published version, newest first, each with its date, the people behind it, what
 * they said they changed and its size in words, and Read / Changes. Two radio columns
 * pick any two versions for Compare. A one-line notice above says what is accepted
 * and waiting for the next publish, and what readers have suggested; the Suggestions
 * filter lists open and declined ones. Changes and Compare open the diff view, with
 * ← Older change / Newer change → stepping through the versions.
 *
 *   header   Page history › <page title>                                  × Close
 *   list     notice · [Versions | Suggestions] · Compare · rows · Compare
 *   diff     ← Page history · Changes between … · ← Older · Newer → · the diff
 *
 * The versions come from quartz-book's /.well-known/history.json; the texts and
 * what is proposed from the platform function (/api/page-revision, /api/history),
 * which reads GitHub as the App, so no reader's browser calls GitHub. Old versions
 * are read in the page's own layout (version.ts, ?version=<id>).
 *
 * Body-mounted, like the editor: the page itself, its paragraph numbers and its
 * Hypothes.is anchors are never touched. All server text goes in with textContent,
 * except the diff, which is built from text nodes.
 */
import { OVERLAY_ID, el, injectStyle, safeUserMessage } from "./editor";
import { renderRichDiff } from "./rich-diff";
import { declinedCss, declinedDetails } from "./declined";
import { roleBadge } from "./roles";
import {
  changeAnchor,
  discussionUrl,
  historyApi,
  openKind,
  openRole,
  pathOf,
  peopleOf,
  readBookHistory,
  readDeclined,
  releaseLabel,
  revisionUrl,
  summaryOf,
  versionHref,
} from "./timeline";
import type { Change, DeclinedItem, OpenItem, PageHistory, Release, Version } from "./timeline";

type Tracker = (name: string, props?: Record<string, string>) => void;

export interface HistoryOptions {
  /** .../api/page-revision?book=<slug> */
  endpoint: string;
  /** /.well-known/history.json: the book's version history (quartz-book). */
  bookHistoryUrl?: string;
  /** The page's repo path now: sent to the endpoint, never shown. */
  path: string;
  /** The page's title, for the header. */
  title: string;
  /** GitHub's history for the page: where the panel sends a reader when it can't load. */
  githubHref: string;
  trigger: HTMLElement;
  track: Tracker;
  /** Open on a diff at once: a version's Changes (?changes=<id>) or two compared (?compare=<a>..<b>). */
  start?: { changes?: string; compare?: [string, string] };
}

const STYLE_ID = "tb-history-style";
/** page-revision's cap on one names call. */
const MAX_NAMES = 30;
const FETCH_TIMEOUT = 20000;
const A_READER = "a reader";

/** "12 Apr 2026": the day a version was published (history.json's dates are days). */
export const day = (iso: string): string => {
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T12:00:00Z` : iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};
/** "3 September 2026" (kept for the other panels' longer dates). */
export const when = (iso: string): string => {
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T12:00:00Z` : iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};

export const getJson = async (url: string, signal: AbortSignal): Promise<unknown> => {
  const res = await fetch(url, { signal, headers: { Accept: "application/json" } });
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    /* not JSON: the status says enough */
  }
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`) as Error & { userMessage?: string | null };
    err.userMessage = safeUserMessage(data);
    throw err;
  }
  return data;
};

/**
 * What changed (rich-diff.ts) and the history rows, scoped by `S`: the panel's
 * overlay, or the book's /history page. The colours mix into the page's own
 * background, so they hold in dark mode.
 */
export const diffCss = (S: string) => `
${S} .tb-rd { padding: 0.25rem 0; font-family: var(--tb-font-text, serif); font-size: 1rem; line-height: 1.6; color: var(--tb-ink, #2B2B2B); }
${S} .tb-rd-bar { display: flex; justify-content: flex-end; padding: 0 0.5rem 0.25rem; }
${S} .tb-rd-whole { min-height: 2.75rem; padding: 0.2rem 0.7rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px;
  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-family: var(--tb-font-ui, sans-serif); font-size: 0.85rem; font-weight: 600; cursor: pointer; }
${S} .tb-rd-line { position: relative; padding: 0.15rem 0.75rem 0.15rem 3.6rem; }
${S} .tb-rd-pnum { position: absolute; left: 0.5rem; top: 0.3rem; width: 2.9rem; overflow: hidden; color: var(--tb-muted, #6E6E73);
  font-family: var(--tb-font-ui, sans-serif); font-size: 0.75rem; font-weight: 700; white-space: nowrap; }
${S} .tb-rd-ctx { opacity: 0.6; }
${S} .tb-rd-ctx .tb-rd-text { color: var(--tb-muted, #6E6E73); }
${S} .tb-rd-gap { padding: 0 0.75rem 0 3.6rem; color: var(--tb-faint, #9B9BA1); line-height: 1.2; }
${S} .tb-rd-text { min-width: 0; overflow-wrap: anywhere; }
${S} .tb-rd-h1 .tb-rd-text { font-size: 1.5rem; font-weight: 700; line-height: 1.3; }
${S} .tb-rd-h2 .tb-rd-text { font-size: 1.3rem; font-weight: 700; line-height: 1.3; }
${S} .tb-rd-h3 .tb-rd-text { font-size: 1.15rem; font-weight: 700; }
${S} :is(.tb-rd-h4, .tb-rd-h5, .tb-rd-h6) .tb-rd-text { font-weight: 700; }
${S} :is(.tb-rd-li, .tb-rd-note) .tb-rd-text { padding-left: 1.4rem; text-indent: -1.4rem; }
${S} .tb-rd-marker { display: inline-block; min-width: 1.4rem; text-indent: 0; color: var(--tb-muted, #6E6E73); }
${S} .tb-rd-note { font-size: 0.9rem; }
${S} .tb-rd-quote .tb-rd-text { padding-left: 0.8rem; border-left: 3px solid var(--tb-border, #E6E6E6); font-style: italic; }
${S} .tb-rd-rule .tb-rd-text { border-top: 1px solid var(--tb-border, #E6E6E6); }
${S} .tb-rd-link { color: var(--tb-accent, #7C6CF0); }
${S} .tb-rd code { font-family: var(--tb-font-mono, monospace); font-size: 0.88em; }
/* Not colour alone: removed words struck, added words underlined, and named for screen readers. */
${S} :is(del, ins)::before, ${S} :is(del, ins)::after { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
${S} del::before { content: " [removed: "; }
${S} ins::before { content: " [added: "; }
${S} :is(del, ins)::after { content: "] "; }
${S} .tb-ed-del { background: color-mix(in srgb, #D1242F 12%, var(--tb-bg, #FFFFFF)); }
${S} .tb-ed-add { background: color-mix(in srgb, #1A7F37 12%, var(--tb-bg, #FFFFFF)); }
${S} .tb-rd del, ${S} .tb-ed-del del { background: color-mix(in srgb, #D1242F 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: line-through; border-radius: 2px; }
${S} .tb-rd ins, ${S} .tb-ed-add ins { background: color-mix(in srgb, #1A7F37 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: underline; text-underline-offset: 0.15em; border-radius: 2px; }
${S} .tb-hi-actions { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.45rem; }
${S} .tb-hi-actions button, ${S} .tb-hi-actions a { min-height: 2.75rem; padding: 0.2rem 0.7rem; border: 1px solid var(--tb-border, #E6E6E6);
  border-radius: 6px; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font: inherit; font-size: 0.85rem; font-weight: 600;
  display: inline-flex; align-items: center; text-decoration: none; cursor: pointer; }
${S} .tb-hi-actions button[aria-pressed="true"] { border-color: var(--tb-accent, #7C6CF0); color: var(--tb-accent, #7C6CF0); }
${S} .tb-hi-diff { margin-top: 0.6rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; overflow: hidden; }
`;

const historyStyle = () => {
  if (document.getElementById(STYLE_ID)) return;
  // .tb-hi on the overlay outranks the editor's #tb-editor rules; the editor
  // itself (no .tb-hi) is untouched.
  const H = `#${OVERLAY_ID}.tb-hi`;
  const style = el("style", { id: STYLE_ID });
  style.textContent = `
${H} .tb-hi-top { display: flex; align-items: center; gap: 0.75rem; min-height: var(--tb-header-h, 3.25rem);
  padding: 0.4rem 1.25rem; box-sizing: border-box; border-bottom: 1px solid var(--tb-border, #E6E6E6);
  background: var(--tb-bg, #FFFFFF); font-size: var(--tb-size-controls, 0.85rem); line-height: 1.3; }
${H} .tb-hi-where { display: flex; align-items: baseline; gap: 0.6rem; flex: 1 1 auto; min-width: 0; overflow: hidden; }
${H} .tb-hi-name { flex: none; font-weight: 700; font-size: 1rem; color: var(--tb-ink, #2B2B2B); white-space: nowrap; }
${H} .tb-hi-page { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: var(--tb-muted, #6E6E73); }
${H} .tb-hi-page::before { content: "›"; margin-right: 0.4rem; color: var(--tb-faint, #9B9BA1); }
${H} .tb-hi-btn { display: inline-flex; align-items: center; gap: 0.35rem; flex: none; min-height: 2.75rem; padding: 0.3rem 0.6rem;
  border: 1px solid transparent; border-radius: 6px; background: none; color: var(--tb-muted, #6E6E73); font-weight: 600; }
${H} .tb-hi-btn:hover { border-color: var(--tb-border, #E6E6E6); background: var(--tb-bg-soft, #F7F7F5); color: var(--tb-ink, #2B2B2B); }
${H} .tb-hi-x { font-size: 1.25rem; line-height: 1; }
${H} .tb-ed-main { padding: 1.25rem 1.25rem 3rem; }
${H} .tb-ed-inner { max-width: 46rem; }
${H} .tb-hi-back { margin: 0 0 0.75rem -0.6rem; }
${H} .tb-hi-head { margin: 0 0 0.5rem; font-family: var(--tb-font-text, serif); font-size: 1.25rem; font-weight: 600;
  color: var(--tb-ink, #2B2B2B); overflow-wrap: anywhere; }
${H} .tb-hi-step { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem; margin: 0 0 0.75rem; }
${H} .tb-hi-step > * { min-height: 2.75rem; }
${H} .tb-hi-readv { margin: -0.5rem 0 0.5rem -0.6rem; }
${H} .tb-hi-gh { color: var(--tb-accent, #7C6CF0); font-weight: 600; }
${H} .tb-hi-notice { display: block; width: 100%; min-height: 2.75rem; margin: 0 0 0.9rem; padding: 0.55rem 0.8rem; text-align: left;
  border: 1px solid var(--tb-border, #E6E6E6); border-left: 4px solid var(--tb-accent, #7C6CF0); border-radius: 6px;
  background: var(--tb-accent-wash, #EEEBFD); color: var(--tb-ink, #2B2B2B); font: inherit; font-weight: 600; cursor: pointer; }
${H} .tb-hi-notice::after { content: " ▸"; color: var(--tb-muted, #6E6E73); }
${H} .tb-hi-notice[aria-expanded="true"]::after { content: " ▾"; }
${H} .tb-hi-pending { margin: -0.4rem 0 1rem; }
${H} .tb-hi-tabs { display: flex; flex-wrap: wrap; gap: 0.25rem; margin: 0 0 0.6rem; border-bottom: 1px solid var(--tb-border, #E6E6E6); }
${H} [role="tab"] { min-height: 2.75rem; border: 0; border-bottom: 2px solid transparent; border-radius: 0; margin-bottom: -1px; padding: 0.4rem 0.75rem;
  background: none; color: var(--tb-muted, #6E6E73); font: inherit; font-weight: 600; cursor: pointer; }
${H} [role="tab"][aria-selected="true"] { border-bottom-color: var(--tb-accent, #7C6CF0); color: var(--tb-ink, #2B2B2B); }
${H} .tb-hi-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1rem; margin: 0.4rem 0; }
${H} .tb-hi-cmp { min-height: 2.75rem; padding: 0.3rem 0.8rem; border: 1px solid var(--tb-accent, #7C6CF0); border-radius: 6px;
  background: var(--tb-bg, #FFFFFF); color: var(--tb-accent, #7C6CF0); font: inherit; font-weight: 700; cursor: pointer; }
${H} .tb-hi-minor { display: inline-flex; align-items: center; gap: 0.4rem; min-height: 2.75rem; color: var(--tb-muted, #6E6E73); }
${H} .tb-hi-minor input { width: 1.1rem; height: 1.1rem; margin: 0; }
${H} .tb-hi-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--tb-border, #E6E6E6); }
${H} .tb-hi-list > li { border-bottom: 1px solid var(--tb-border, #E6E6E6); }
${H} .tb-hi-list > li[hidden] { display: none; }
${H} .tb-hi-release { padding: 0.5rem 0.25rem; color: var(--tb-accent, #7C6CF0); font-size: 0.85rem; font-weight: 700; }
${H} .tb-hi-empty { color: var(--tb-muted, #6E6E73); }
${H} .tb-hi-entry { padding: 0.75rem 0.25rem; }
${H} .tb-hi-msg { margin: 0; font-family: var(--tb-font-text, serif); font-size: 1.05rem; font-weight: 600; color: var(--tb-ink, #2B2B2B); overflow-wrap: anywhere; }
${H} .tb-hi-meta { margin: 0.2rem 0 0; color: var(--tb-muted, #6E6E73); font-size: 0.85rem; }
${H} .tb-hi-state { display: inline-block; margin-right: 0.4rem; padding: 0 0.4rem; border-radius: 4px; font-size: 0.75rem; font-weight: 700;
  letter-spacing: 0.02em; text-transform: uppercase; color: var(--tb-muted, #6E6E73); border: 1px solid var(--tb-border, #E6E6E6); }
${diffCss(H)}
${declinedCss(H)}
@media (max-width: 768px) {
  ${H} .tb-hi-top { padding-left: 0.75rem; padding-right: 0.75rem; }
  ${H} .tb-ed-main { padding: 1rem 0.75rem 2rem; }
  ${H} .tb-hi-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
}
`;
  document.head.append(style);
};

/** "Ann Author [Author], Jo [Contributor]": the people behind a version, each with their role. */
export const peopleLine = (people: { who: string; role: string | null }[]): HTMLElement => {
  const span = el("span", { class: "tb-vrow-people" });
  people.forEach((p, i) => {
    if (i) span.append(", ");
    const one = el("span", { class: "tb-person", text: p.who });
    const badge = roleBadge(p.role);
    if (badge) one.append(" ", badge);
    span.append(one);
  });
  return span;
};

/** "+12 / −3 words": green and red, as the static /history page draws it. */
export const wordsLine = (v: { added: number; removed: number }): HTMLElement =>
  el(
    "span",
    { class: "tb-words" },
    el("span", { class: "tb-words-add", text: `+${v.added}` }),
    " / ",
    el("span", { class: "tb-words-del", text: `−${v.removed}` }),
    " words",
  );

/** One change folded into a version: its summary, who, the day, and a small discussion link. */
export const changeItem = (c: Change, repo: string, ids?: Set<string>): HTMLElement => {
  const id = changeAnchor(c);
  const li = el("li", { class: "tb-vchange", ...(id && ids && !ids.has(id) ? { id } : {}) });
  if (id) ids?.add(id);
  li.append(el("span", { class: "tb-vchange-sum", text: c.summary }));
  if (c.who) li.append(" ", peopleLine([{ who: c.who, role: c.role }]));
  li.append(" ", el("span", { class: "tb-vchange-date", text: day(c.date) }));
  const link = discussionUrl(c, repo);
  if (link)
    li.append(
      " ",
      el("a", {
        class: "tb-discussion",
        href: link,
        target: "_blank",
        rel: "noopener noreferrer",
        text: "discussion",
      }),
    );
  return li;
};

/** The first change's summary, and "+n more" opening each change with who made it. */
export const changesLine = (
  changes: Change[],
  fallback: string,
  repo: string,
  ids?: Set<string>,
): Node[] => {
  const first = el("span", { class: "tb-vrow-sum", text: changes[0]?.summary ?? fallback });
  if (changes.length <= 1 && !changeAnchor(changes[0] ?? ({} as Change))) return [first];
  const list = el("ol", {});
  for (const c of changes) list.append(changeItem(c, repo, ids));
  return [
    first,
    el(
      "details",
      { class: "tb-vrow-more" },
      el("summary", { text: changes.length > 1 ? `+${changes.length - 1} more` : "details" }),
      list,
    ),
  ];
};

let closeCurrent: (() => void) | null = null;
export const closeIfOpen = () => closeCurrent?.();

export const openHistory = (o: HistoryOptions) => {
  if (closeCurrent || document.getElementById(OVERLAY_ID)) return;
  injectStyle();
  historyStyle();

  const previousOverflow = document.body.style.overflow;
  let controller: AbortController | null = null;
  let listScroll = 0;
  const repo = /^https:\/\/github\.com\/([^/]+\/[^/]+)\//.exec(o.githubHref)?.[1] ?? "";

  const overlay = el("div", {
    id: OVERLAY_ID,
    class: "tb-hi",
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "tb-hi-title",
    tabindex: -1,
  });
  const where = el(
    "div",
    { class: "tb-hi-where", id: "tb-hi-title" },
    el("span", { class: "tb-hi-name", text: "Page history" }),
    o.title ? el("span", { class: "tb-hi-page", text: o.title }) : null,
  );
  const xBtn = el(
    "button",
    { type: "button", class: "tb-hi-btn", "aria-label": "Close the history" },
    el("span", { class: "tb-hi-x", "aria-hidden": "true", text: "×" }),
    el("span", { class: "tb-hi-label", "aria-hidden": "true", text: "Close" }),
  );
  const main = el("div", { class: "tb-ed-main" });
  const inner = el("div", { class: "tb-ed-inner" });
  main.append(inner);
  overlay.append(el("div", { class: "tb-hi-top" }, where, xBtn), main);

  const status = (text: string) => el("p", { class: "tb-ed-muted", role: "status", text });
  const failure = (err: unknown, fallback: string) => {
    const box = el("div", { class: "tb-ed-note", role: "alert" });
    box.append(
      el("span", { text: `${(err as { userMessage?: string | null })?.userMessage || fallback} ` }),
      el("a", {
        class: "tb-hi-gh",
        href: o.githubHref,
        target: "_blank",
        rel: "noopener noreferrer",
        text: "See the history on GitHub ↗",
      }),
    );
    return box;
  };
  const fresh = () => {
    controller?.abort();
    const c = new AbortController();
    controller = c;
    const timer = setTimeout(() => c.abort(), FETCH_TIMEOUT);
    return { signal: c.signal, done: () => clearTimeout(timer), current: () => controller === c };
  };

  // The page's history, what readers have suggested, what was declined.
  let page: PageHistory | null = null;
  let releases: Release[] = [];
  let open: OpenItem[] = [];
  let declined: DeclinedItem[] = [];
  let tab: "versions" | "open" | "declined" = "versions";
  let showMinor = false;
  let pendingOpen = false;
  // Compare's two picks: the "from" (older) and "to" (newer) columns, by version id.
  let pick: { from: string; to: string } | null = null;

  /** The address bar says which diff is open, so it can be shared; back to the page's own on leaving it. */
  const setUrl = (params: Record<string, string> | null) => {
    try {
      const url = new URL(location.href);
      url.searchParams.delete("changes");
      url.searchParams.delete("compare");
      for (const [k, v] of Object.entries(params ?? {})) url.searchParams.set(k, v);
      if (url.href !== location.href) history.replaceState(history.state, "", url.href);
    } catch {
      /* the address stays as it was */
    }
  };

  const known = () => [
    ...(page?.versions ?? []).flatMap((v) => v.changes),
    ...(page?.waiting ?? []),
  ];

  /** An open suggestion, a waiting change: who, role, date, summary, discussion link. */
  const pendingItem = (it: OpenItem) =>
    el(
      "li",
      { class: "tb-hi-entry" },
      el("p", { class: "tb-hi-msg", text: it.summary || openKind(it) }),
      el(
        "p",
        { class: "tb-hi-meta" },
        el("span", { class: "tb-hi-state", text: openKind(it) }),
        peopleLine([{ who: it.who?.name ?? "A reader", role: openRole(it, known()) }]),
        ` · ${day(it.date)} · `,
        el("a", {
          class: "tb-discussion",
          href: it.url,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "discussion",
        }),
      ),
    );
  const waitingItem = (c: Change) => {
    const li = el("li", { class: "tb-hi-entry" });
    li.append(
      el("p", { class: "tb-hi-msg", text: c.summary }),
      el(
        "p",
        { class: "tb-hi-meta" },
        el("span", { class: "tb-hi-state", text: "Accepted" }),
        ...(c.who ? [peopleLine([{ who: c.who, role: c.role }]), " · "] : []),
        day(c.date),
      ),
    );
    const link = discussionUrl(c, repo);
    if (link)
      li.lastElementChild!.append(
        " · ",
        el("a", {
          class: "tb-discussion",
          href: link,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "discussion",
        }),
      );
    return li;
  };

  /** "2 accepted changes will appear in the next publish · 1 suggestion waiting for the authors". */
  const notice = () => {
    const w = page?.waiting.length ?? 0;
    const s = open.length;
    if (!w && !s) return null;
    const words = [
      w ? `${w} accepted change${w === 1 ? "" : "s"} will appear in the next publish` : "",
      s ? `${s} suggestion${s === 1 ? "" : "s"} waiting for the authors` : "",
    ].filter(Boolean);
    const btn = el("button", {
      type: "button",
      class: "tb-hi-notice",
      "aria-expanded": String(pendingOpen),
      text: words.join(" · "),
    });
    const list = el("ol", { class: "tb-hi-list tb-hi-pending", hidden: !pendingOpen });
    for (const c of page?.waiting ?? []) list.append(waitingItem(c));
    for (const it of open) list.append(pendingItem(it));
    btn.addEventListener("click", () => {
      pendingOpen = !pendingOpen;
      btn.setAttribute("aria-expanded", String(pendingOpen));
      list.hidden = !pendingOpen;
    });
    return [btn, list];
  };

  const versions = () => page?.versions ?? [];
  const byId = (id: string) => versions().find((v) => v.id === id) ?? null;
  /** The version before `v` (older), or null for the first. */
  const older = (v: Version) => versions()[versions().indexOf(v) + 1] ?? null;

  // --- the diff view: Changes (a version against the one before) and Compare ---
  const showDiff = (a: Version | null, b: Version) => {
    listScroll = main.scrollTop;
    inner.textContent = "";
    const list = versions();
    const back = el("button", {
      type: "button",
      class: "tb-hi-btn tb-hi-back",
      text: "← Page history",
    });
    back.addEventListener("click", () => {
      controller?.abort();
      setUrl(null);
      showList();
    });
    const [from, to] = a && list.indexOf(a) < list.indexOf(b) ? [b, a] : [a, b];
    const adjacent = !from || older(to) === from;
    // ← Older steps the pair one version back, Newer → one forward.
    const step = (by: number) => {
      const i = list.indexOf(to) + by;
      const j = from ? list.indexOf(from) + by : i + 1;
      if (i < 0 || i >= list.length) return null;
      return [list[j] ?? null, list[i]!] as const;
    };
    const stepBtn = (by: number, text: string) => {
      const target = step(by);
      const b2 = el("button", { type: "button", class: "tb-hi-btn", text, disabled: !target });
      b2.addEventListener("click", () => target && showDiff(target[0], target[1]));
      return b2;
    };
    const head = el("h2", {
      class: "tb-hi-head",
      text: from
        ? `Changes between ${day(from.date)} and ${day(to.date)}${to === list[0] ? " (the current version)" : ""}`
        : `The first published version, ${day(to.date)}`,
    });
    const box = el("div", { class: "tb-hi-diff" }, status("Loading what changed…"));
    const read = el("a", {
      class: "tb-hi-btn",
      href: versionHref(to.id),
      "data-router-ignore": "",
      text: "Read this version",
    });
    inner.append(
      back,
      head,
      el(
        "div",
        { class: "tb-hi-step" },
        stepBtn(1, "← Older change"),
        stepBtn(-1, "Newer change →"),
      ),
      el("p", { class: "tb-hi-readv" }, read),
      box,
    );
    main.scrollTop = 0;
    back.focus();
    setUrl(adjacent ? { changes: to.id } : { compare: `${from!.id}..${to.id}` });
    o.track(adjacent ? "page_changes_opened" : "page_versions_compared");
    const req = fresh();
    const toPath = pathOf(page!, to);
    const fromPath = from ? pathOf(page!, from) : toPath;
    getJson(
      revisionUrl(o.endpoint, {
        sha: to.sha,
        base: from?.sha ?? to.sha,
        path: toPath,
        ...(fromPath !== toPath ? { bpath: fromPath } : {}),
      }),
      req.signal,
    )
      .then((data) => {
        if (!req.current()) return;
        const d = data as { before?: unknown; after?: unknown };
        const after = typeof d.after === "string" ? d.after : "";
        box.textContent = "";
        box.append(
          renderRichDiff(from ? (typeof d.before === "string" ? d.before : "") : "", after),
        );
      })
      .catch((err) => {
        if (!req.current()) return;
        box.textContent = "";
        box.append(failure(err, "What changed couldn’t be loaded just now."));
      })
      .finally(req.done);
  };

  // --- the list ---
  const radio = (v: Version, col: "from" | "to") => {
    const input = el("input", {
      type: "radio",
      name: `tb-hi-${col}`,
      value: v.id,
      "aria-label": `${col === "from" ? "Compare from" : "Compare to"} the version of ${day(v.date)}`,
    }) as HTMLInputElement;
    input.checked = pick?.[col] === v.id;
    input.addEventListener("change", () => {
      if (pick) pick[col] = v.id;
    });
    return el("label", { class: "tb-vrow-radio" }, input);
  };

  const versionRow = (v: Version) => {
    const li = el("li", { class: "tb-vrow", ...(v.minor ? { "data-minor": "" } : {}) });
    li.hidden = !!v.minor && !showMinor;
    const changes = el("button", { type: "button", text: "Changes" });
    changes.addEventListener("click", () => showDiff(older(v), v));
    li.append(
      el("span", { class: "tb-vrow-pick" }, radio(v, "from"), radio(v, "to")),
      el(
        "span",
        { class: "tb-vrow-body" },
        el("span", { class: "tb-vrow-date", text: day(v.date) }),
        ...(peopleOf(v.changes).length ? [peopleLine(peopleOf(v.changes))] : []),
        ...changesLine(v.changes, summaryOf(v), repo),
        wordsLine(v),
        ...(v.minor ? [el("span", { class: "tb-vrow-minor", text: "minor" })] : []),
        el(
          "span",
          { class: "tb-vrow-act tb-hi-actions" },
          el("a", { href: versionHref(v.id), "data-router-ignore": "", text: "Read" }),
          changes,
        ),
      ),
    );
    return li;
  };

  const compareButton = () => {
    const b = el("button", {
      type: "button",
      class: "tb-hi-cmp",
      text: "Compare selected versions",
    });
    b.addEventListener("click", () => {
      const a = pick && byId(pick.from);
      const c = pick && byId(pick.to);
      if (!a || !c || a === c) {
        b.after(
          el("p", {
            class: "tb-ed-muted",
            role: "status",
            text: "Pick two different versions to compare.",
          }),
        );
        return;
      }
      showDiff(a, c);
    });
    return b;
  };

  const showList = () => {
    inner.textContent = "";
    if (!page) return;
    const n = notice();
    if (n) inner.append(...n);
    const tabs = el("div", { class: "tb-hi-tabs", role: "tablist", "aria-label": "Show" });
    const tabBtn = (id: typeof tab, text: string) => {
      const b = el("button", {
        type: "button",
        role: "tab",
        "aria-selected": String(tab === id || (id === "open" && tab === "declined")),
        text,
      });
      b.addEventListener("click", () => {
        tab = id;
        showList();
      });
      return b;
    };
    tabs.append(
      tabBtn("versions", "Versions"),
      tabBtn(
        "open",
        `Suggestions${open.length + declined.length ? ` (${open.length + declined.length})` : ""}`,
      ),
    );
    inner.append(tabs);

    if (tab !== "versions") {
      // Suggestions: Open or Declined, each with what was said about it.
      const sub = el("div", { class: "tb-hi-bar", role: "group", "aria-label": "Suggestions" });
      for (const [id, text] of [
        ["open", `Open (${open.length})`],
        ["declined", `Declined (${declined.length})`],
      ] as const) {
        const b = el("button", {
          type: "button",
          class: "tb-hi-btn",
          "aria-pressed": String(tab === id),
          text,
        });
        b.addEventListener("click", () => {
          tab = id;
          showList();
        });
        sub.append(b);
      }
      const list = el("ol", { class: "tb-hi-list" });
      if (tab === "open") for (const it of open) list.append(pendingItem(it));
      else
        for (const d of declined)
          list.append(
            el(
              "li",
              { class: "tb-hi-entry" },
              el("p", { class: "tb-hi-msg", text: d.summary || openKind(d) }),
              declinedDetails(d, o.endpoint),
            ),
          );
      inner.append(
        sub,
        list.childElementCount
          ? list
          : el("p", {
              class: "tb-hi-empty",
              text:
                tab === "open"
                  ? "No suggestions are waiting for the authors."
                  : "Nothing on this page has been declined.",
            }),
      );
      main.scrollTop = 0;
      return;
    }

    const list = versions();
    if (!list.length) {
      inner.append(
        el("p", { class: "tb-hi-empty", text: "This page has no published versions yet." }),
      );
      return;
    }
    // The newest version shown and the one before it, as Wikipedia picks them.
    const seen = list.filter((v) => showMinor || !v.minor);
    pick ??= { to: (seen[0] ?? list[0]!).id, from: (seen[1] ?? seen[0] ?? list[0]!).id };
    const minors = list.filter((v) => v.minor).length;
    const minor = el("label", { class: "tb-hi-minor" });
    const box = el("input", { type: "checkbox" }) as HTMLInputElement;
    box.checked = showMinor;
    minor.append(box, `Show minor changes${minors ? ` (${minors})` : ""}`);
    const ol = el("ol", { class: "tb-hi-list" });
    box.addEventListener("change", () => {
      showMinor = box.checked;
      for (const li of Array.from(ol.querySelectorAll<HTMLElement>(".tb-vrow[data-minor]")))
        li.hidden = !showMinor;
    });
    // Releases are milestones where they fall: above the versions they contain.
    const marks = [...releases].sort((a, b) => b.date.localeCompare(a.date));
    for (const v of list) {
      while (marks.length && marks[0]!.date >= v.date) {
        const r = marks.shift()!;
        ol.append(
          el("li", {
            class: "tb-hi-release",
            role: "separator",
            text: `${releaseLabel(r.tag)} · ${day(r.date)}`,
          }),
        );
      }
      ol.append(versionRow(v));
    }
    inner.append(
      el("div", { class: "tb-hi-bar" }, compareButton(), minor),
      ol,
      ...(list.length > 1 ? [el("div", { class: "tb-hi-bar" }, compareButton())] : []),
    );
    main.scrollTop = listScroll;
  };

  // --- closing ---
  const onKeydown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== "Tab") return;
    const items = Array.from(
      overlay.querySelectorAll<HTMLElement>("a[href], button, input, summary, [tabindex]"),
    ).filter(
      (n) => !(n as HTMLButtonElement).disabled && n.tabIndex >= 0 && !n.closest("[hidden]"),
    );
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement as HTMLElement);
    if (e.shiftKey ? idx <= 0 : idx === -1 || idx === items.length - 1) {
      e.preventDefault();
      items[e.shiftKey ? items.length - 1 : 0]!.focus();
    }
  };
  const close = () => {
    closeCurrent = null;
    controller?.abort();
    setUrl(null);
    document.removeEventListener("keydown", onKeydown, true);
    overlay.remove();
    document.body.style.overflow = previousOverflow;
    if (o.trigger.isConnected) o.trigger.focus();
  };
  xBtn.addEventListener("click", close);
  document.addEventListener("keydown", onKeydown, true);
  closeCurrent = close;

  document.body.style.overflow = "hidden";
  document.body.append(overlay);
  xBtn.focus();
  o.track("page_history_opened");

  inner.append(status("Loading this page’s history…"));
  const req = fresh();
  const api = historyApi(o.endpoint, o.path, { declined: "1" });
  const fromApi = api
    ? getJson(api, req.signal)
        .then((data) => {
          const d = data as { items?: OpenItem[]; declined?: unknown };
          return {
            items: (d?.items ?? []).filter((i) => i && typeof i.url === "string"),
            declined: Array.isArray(d?.declined) ? readDeclined(d.declined) : null,
          };
        })
        .catch(() => ({ items: [] as OpenItem[], declined: null }))
    : Promise.resolve({ items: [] as OpenItem[], declined: null });
  (o.bookHistoryUrl
    ? getJson(o.bookHistoryUrl, req.signal)
    : Promise.reject(new Error("no history"))
  )
    .then(async (data) => {
      const h = readBookHistory(data);
      const found = h?.pages.find((p) => p.source === o.path);
      if (!h || !found) throw new Error("not in the book's history");
      page = found;
      releases = h.releases;
      // "a reader": anonymous proposals whose commits predate the Proposed-by trailer
      // (the build has no GitHub access). One call asks for all their names; without
      // it, "a reader" stands.
      const readers = known().filter((c) => c.who === A_READER && c.sha);
      const shas = [...new Set(readers.map((c) => c.sha!))].slice(0, MAX_NAMES);
      const names = shas.length
        ? getJson(revisionUrl(o.endpoint, { shas: shas.join(",") }), req.signal)
            .then((d) => (d as { names?: Record<string, unknown> } | null)?.names ?? {})
            .catch(() => ({}) as Record<string, unknown>)
        : Promise.resolve({} as Record<string, unknown>);
      const [got, api2] = await Promise.all([names, fromApi]);
      for (const c of readers) {
        const name = got[c.sha!];
        if (typeof name === "string" && name.trim()) c.who = name.trim().slice(0, 80);
      }
      open = api2.items;
      declined = api2.declined ?? readDeclined(h.declined).filter((d) => d.files?.includes(o.path));
      if (!req.current()) return;
      const s = o.start;
      const pair = s?.compare?.map(byId);
      const one = s?.changes ? byId(s.changes) : null;
      if (pair?.[0] && pair[1]) showDiff(pair[0], pair[1]);
      else if (one) showDiff(older(one), one);
      else showList();
    })
    .catch((err) => {
      if (!req.current()) return;
      inner.textContent = "";
      inner.append(failure(err, "This page’s history couldn’t be loaded just now."));
    })
    .finally(req.done);
};
