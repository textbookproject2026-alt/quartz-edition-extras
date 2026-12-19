/**
 * A page as it was (History v3): quartz-book writes each version's page whole,
 * <page>/v/<id>, with the history bar and the changes in the text, so it reads with no
 * script. With this script:
 *
 *  - Next change ↓ goes to the change after the one in view, and from the last back to
 *    the first (without a script it is a link to the first);
 *  - a link to a paragraph or change inside a folded unchanged stretch opens it first,
 *    and the paragraph a follow link names is briefly highlighted;
 *  - picking a date in Compare with… compares at once (the button is for no script).
 *
 * And on a page's normal address, the old ways in: ?version=<id> and ?changes=<id> go to
 * that version's page, ?compare=<a>..<b> to /compare. Ids are history.json's; a version
 * folded into its day (several publishes that day) goes to the day's page.
 */
import { mountPageTimeline } from "./page-timeline";
import { pageKey, readBookHistory } from "./timeline";
import type { PageHistory } from "./timeline";

const ID = /^\d{4}-\d{2}-\d{2}(?:-\d+)?$/;

/** Where a page's versions live, as the builder writes them (history-pages.mjs versionBase). */
export const versionBase = (path: string): string =>
  path === "/" ? "/index" : path.endsWith("/") ? `${path}index` : path;

/** The version a (possibly folded) id is shown in: its own, or its day's last. */
export const headId = (page: PageHistory, id: string): string | null => {
  const v = page.versions.find((x) => x.id === id);
  if (!v) return null;
  return v.folded ? (page.versions.find((x) => !x.folded && x.date === v.date)?.id ?? null) : v.id;
};

/** Where an old address on a page leads: its version's page, or /compare; null when none. */
export const oldVersionTarget = (page: PageHistory, search: string): string | null => {
  const q = new URLSearchParams(search);
  const one = q.get("version") ?? q.get("changes");
  const base = versionBase(page.path);
  if (one && ID.test(one)) {
    const h = headId(page, one);
    return h ? `${base}/v/${h}` : null;
  }
  const pair = q.get("compare")?.split("..");
  if (pair?.length === 2 && ID.test(pair[0]!) && ID.test(pair[1]!)) {
    const a = headId(page, pair[0]!);
    const b = headId(page, pair[1]!);
    if (a && b) return `/compare${base}?from=${a}&to=${b}`;
  }
  return null;
};

/** On a page's normal address: send ?version=, ?changes= and ?compare= to History v3's pages. */
export const followOldVersionLink = async (historyUrl: string, source: string) => {
  const q = new URLSearchParams(location.search);
  if (!q.has("version") && !q.has("changes") && !q.has("compare")) return;
  try {
    const res = await fetch(historyUrl, { headers: { Accept: "application/json" } });
    const h = readBookHistory(await res.json());
    const page = h?.pages.find((p) => p.source === source);
    const to = page && oldVersionTarget(page, location.search);
    if (to) location.replace(to);
  } catch {
    /* stays on today's page */
  }
};

/** The change after the one at the top of the view, or the first: what Next change goes to. */
export const nextChange = (anchors: HTMLElement[], viewTop: number): HTMLElement | null =>
  anchors.find((a) => a.getBoundingClientRect().top > viewTop + 32) ?? anchors[0] ?? null;

/** Open the folded stretches around an element. */
const reveal = (el: Element | null) => {
  for (let d = el?.closest("details"); d; d = d.parentElement?.closest("details") ?? null)
    d.open = true;
};

/**
 * Framed by the author site's History tab (?embed=1): the history alone, links that leave
 * the page open in a new tab, and the page's height told to the frame (a number only).
 */
export const embed = () => {
  document.documentElement.classList.add("tb-embed");
  const say = () =>
    parent !== window &&
    parent.postMessage({ tbHistoryHeight: document.documentElement.scrollHeight }, "*");
  new ResizeObserver(say).observe(document.body);
  say();
  for (const a of Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href]"))) {
    const u = new URL(a.href, location.href);
    if (u.pathname !== location.pathname) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  }
};

export const mountHistoryMode = () => {
  const root = document.documentElement;
  if (!root.classList.contains("tb-history-mode") || root.dataset.tbHistoryWired) return;
  root.dataset.tbHistoryWired = "1";
  if (new URLSearchParams(location.search).get("embed") === "1") embed();
  const bar = document.getElementById("tb-vbar");
  // Where the bar's bottom is once it sticks (its sticky top and its height), whether or not it has yet.
  const offset = () =>
    bar ? (parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight + 8 : 0;

  const landOnHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    reveal(target);
    target.classList.add("tb-follow-hit");
    setTimeout(() => target.classList.remove("tb-follow-hit"), 2500);
    target.scrollIntoView({ block: "center" });
  };
  landOnHash();
  addEventListener("hashchange", landOnHash);

  bar?.querySelector<HTMLAnchorElement>(".tb-vbar-next")?.addEventListener("click", (e) => {
    const anchors = Array.from(document.querySelectorAll<HTMLElement>(".tb-v-chg"));
    const to = nextChange(anchors, offset());
    if (!to) return;
    e.preventDefault();
    const block = (to.nextElementSibling as HTMLElement | null) ?? to;
    reveal(block);
    block.classList.add("tb-follow-hit");
    setTimeout(() => block.classList.remove("tb-follow-hit"), 1500);
    window.scrollTo({
      top: scrollY + to.getBoundingClientRect().top - offset(),
      behavior: "smooth",
    });
    history.replaceState(history.state, "", `#${to.id}`);
  });

  if (bar) mountPageTimeline(bar);

  // Compare with…: a date picked compares at once.
  const form = bar?.querySelector<HTMLFormElement>(".tb-vbar-cmp form");
  form?.querySelector("select")?.addEventListener("change", () => form.requestSubmit());
  form?.classList.add("tb-js");
};

export { pageKey };
