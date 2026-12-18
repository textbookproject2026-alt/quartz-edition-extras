/**
 * Read an old version, as the Wayback Machine does: the page at ?version=<id> shows
 * that version's text in the book's own layout, under a sticky banner that steps
 * through time ("You are reading this page as it was on 12 Apr 2026 · ← Older ·
 * Newer → · Show changes · Back to current version"). The address is shareable; a
 * direct load works. Paragraph numbers are drawn as the page draws them; Edit this
 * page, Suggest an edit and the margin comments are hidden (html.tb-old-version,
 * EditOnGitHub.tsx's CSS; edition-integrations never loads Hypothes.is here).
 *
 * The version list is quartz-book's history.json; the text, rendered, is the
 * function's /api/page-revision?mode=version, sanitised again here.
 */
import { el, sanitise } from "./editor";
import { day, getJson } from "./history";
import { pageKey, readBookHistory, revisionUrl, pathOf, versionHref } from "./timeline";

/** A version's row on /history, opened: the History link's address with #v-<page>-<id>. */
export const changesHref = (historyHref: string, source: string, id: string): string => {
  const u = new URL(historyHref, "https://x.invalid");
  u.hash = `#v-${pageKey(source)}-${id}`;
  return u.origin === "https://x.invalid" ? u.pathname + u.search + u.hash : u.href;
};

export const OLD_CLASS = "tb-old-version";
const BANNER_ID = "tb-version-banner";

/** The ?version=<id> this address asks for, or "". */
export const versionParam = (search: string): string =>
  new URLSearchParams(search).get("version")?.trim() ?? "";

const REFERENCE_HEADING =
  /^(?:[\d.]+\s+)?(?:references|reference list|bibliography|works cited|literature cited)\s*:?$/i;

/**
 * Paragraph numbers on the old text, as edition-integrations numbers the page:
 * top-level paragraphs with text, not in a reference list. GitHub wraps headings in
 * <div class="markdown-heading">.
 */
export const numberParagraphs = (root: HTMLElement): number => {
  let n = 0;
  let refsRank = 0;
  for (const node of Array.from(root.children) as HTMLElement[]) {
    const h = /^H[1-6]$/.test(node.tagName)
      ? node
      : node.classList.contains("markdown-heading")
        ? node.querySelector<HTMLElement>("h1,h2,h3,h4,h5,h6")
        : null;
    if (h) {
      const rank = Number(h.tagName[1]);
      if (refsRank && rank <= refsRank) refsRank = 0;
      if (REFERENCE_HEADING.test((h.textContent ?? "").replace(/\s+/g, " ").trim()))
        refsRank = rank;
      continue;
    }
    if (node.tagName !== "P" || refsRank || !(node.textContent ?? "").trim()) continue;
    n++;
    node.dataset.pnum = String(n);
    if (!node.id) node.id = `p${n}`;
  }
  return n;
};

/** Undo an old version on this page (a route swap to the current one). */
export const leaveVersion = () => {
  document.documentElement.classList.remove(OLD_CLASS);
  document.getElementById(BANNER_ID)?.remove();
};

export const mountVersion = async (o: {
  endpoint: string;
  bookHistoryUrl: string;
  path: string;
  /** This page's History (/history?page=<key>#…): where Show changes goes. */
  historyHref: string;
  track: (name: string) => void;
}) => {
  const id = versionParam(location.search);
  if (!id) return leaveVersion();
  const article = document.querySelector<HTMLElement>("article");
  if (!article || document.getElementById(BANNER_ID)) return;
  document.documentElement.classList.add(OLD_CLASS);
  const here = location.pathname;
  const link = (href: string, text: string, cls = "") =>
    el("a", { href, class: cls, "data-router-ignore": "", text });
  const banner = el("div", {
    id: BANNER_ID,
    class: "tb-version-banner",
    role: "region",
    "aria-label": "An old version",
  });
  const say = el("p", { class: "tb-version-say", text: "Loading this version…" });
  const nav = el("p", { class: "tb-version-nav" });
  banner.append(say, nav);
  article.before(banner);
  // Nothing of the current text shows under the banner while the old one loads.
  const current = Array.from(article.childNodes);
  for (const n of current) n.remove();
  const fail = (text: string) => {
    say.textContent = text;
    nav.textContent = "";
    nav.append(link(here, "Back to current version"));
    article.replaceChildren(...current);
    document.documentElement.classList.remove(OLD_CLASS);
  };
  try {
    const signal = AbortSignal.timeout(20000);
    const h = readBookHistory(await getJson(o.bookHistoryUrl, signal));
    const page = h?.pages.find((p) => p.source === o.path);
    const versions = page?.versions ?? [];
    const i = versions.findIndex((v) => v.id === id);
    if (!page || i < 0) return fail("That version isn’t in this page’s history.");
    const v = versions[i]!;
    const newer = versions[i - 1];
    const older = versions[i + 1];
    say.textContent = "";
    say.append(
      "You are reading this page as it was on ",
      el("strong", { text: day(v.date) }),
      i === 0 ? " (the current version)" : "",
    );
    const sep = () => el("span", { class: "tb-version-sep", "aria-hidden": "true", text: " · " });
    nav.append(
      older
        ? link(versionHref(older.id), "← Older")
        : el("span", { class: "tb-version-off", text: "← Older" }),
      sep(),
      newer
        ? link(versionHref(newer.id), "Newer →")
        : el("span", { class: "tb-version-off", text: "Newer →" }),
      sep(),
      link(changesHref(o.historyHref, page.source, v.id), "Show changes"),
      sep(),
      link(here, "Back to current version", "tb-version-back"),
    );
    const data = (await getJson(
      revisionUrl(o.endpoint, { mode: "version", sha: v.sha, path: pathOf(page, v) }),
      signal,
    )) as { html?: unknown };
    const html = typeof data?.html === "string" ? data.html : "";
    const box = html ? sanitise(html) : null;
    if (!box) return fail("The page wasn’t there in that version.");
    const text = el("div", { class: "tb-version-text" });
    text.append(...Array.from(box.childNodes));
    numberParagraphs(text);
    article.replaceChildren(text);
    o.track("page_version_read");
  } catch (err) {
    fail(
      (err as { userMessage?: string })?.userMessage || "This version couldn’t be loaded just now.",
    );
  }
};
