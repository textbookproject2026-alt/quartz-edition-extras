/**
 * The book's /history page (History v3, 18 Dec 2026): one grid of pages by months, which
 * quartz-book writes whole, so it works with no script. Every square and page name is a
 * link to the page as it was. With this script, old addresses go where they lead now,
 * without a tap:
 *
 *  - /history?page=<key> (History v2's page history): that page's newest version;
 *  - /history#v-<page>-<id> (a v2 row), #pr-<n> and #issue-<n> (a reader's follow link):
 *    the note the build wrote for it (shown with no script by :target) names where it
 *    leads: the version it was published in, at its paragraph, or its page on GitHub;
 *  - a follow link the build doesn't know (a suggestion sent since): its GitHub page.
 *
 * ?embed=1 (the author site's History tab frames this page): history-mode.ts's embed().
 */
import { embed } from "./history-mode";

/** Where an old /history address leads, or null to stay on the grid. */
export const oldTarget = (doc: Document, search: string, hash: string): string | null => {
  const page = new URLSearchParams(search).get("page");
  if (page && /^[a-z0-9-]{1,120}$/.test(page)) {
    const name = doc.querySelector<HTMLAnchorElement>(`.tb-hg-row[data-key="${page}"] .tb-hg-name`);
    if (name) return name.href;
  }
  const m = /^#((?:v|pr|issue)-[a-z0-9-]{1,160})$/.exec(hash);
  if (!m) return null;
  const note = doc.getElementById(m[1]!);
  if (note?.classList.contains("tb-hg-go") && note.dataset.href)
    return new URL(note.dataset.href, location.href).href;
  // A follow link the build hasn't seen: the item's own page, where the authors answer it.
  const f = /^(pr|issue)-(\d{1,7})$/.exec(m[1]!);
  const repo = doc.querySelector<HTMLElement>("[data-tb-book-history]")?.dataset.repo ?? "";
  if (f && /^[\w.-]+\/[\w.-]+$/.test(repo))
    return `https://github.com/${repo}/${f[1] === "pr" ? "pull" : "issues"}/${f[2]}`;
  return null;
};

export const mountBookHistory = (mount: HTMLElement) => {
  if (mount.dataset.tbWired) return;
  mount.dataset.tbWired = "1";
  if (new URLSearchParams(location.search).get("embed") === "1") embed();
  const go = () => {
    const to = oldTarget(document, location.search, location.hash);
    if (to) location.replace(to);
  };
  go();
  mountBookTimeline(mount);
  const onHash = () => (mount.isConnected ? go() : removeEventListener("hashchange", onHash));
  addEventListener("hashchange", onHash);
};

/**
 * The book's timeline above the grid (History v3b): a dot per publish day. A tap shows
 * that day's line ("Published 30 Nov 2026: Chapter 3, Glossary", each a link to the page
 * at that version) and outlines its pages' squares, without leaving the page; the address
 * becomes ?day=<day>, which opens the same. With no script the dot's link does it (:target).
 */
export const showDay = (mount: HTMLElement, day: string | null) => {
  mount.classList.add("tb-hg-js");
  mount.querySelectorAll(".tb-hg-hit").forEach((el) => el.classList.remove("tb-hg-hit"));
  mount.querySelectorAll(".tb-hg-day.tb-on").forEach((el) => el.classList.remove("tb-on"));
  mount.querySelectorAll(".tb-btl-dot.tb-on").forEach((el) => el.classList.remove("tb-on"));
  const note = day
    ? Array.from(mount.querySelectorAll<HTMLElement>(".tb-hg-day")).find((n) =>
        (n.dataset.days ?? "").split(" ").includes(day),
      )
    : null;
  if (!note) return null;
  note.classList.add("tb-on");
  const days = (note.dataset.days ?? "").split(" ");
  mount.querySelector(`.tb-btl-dot[data-day="${days[0]}"]`)?.classList.add("tb-on");
  for (const td of mount.querySelectorAll<HTMLElement>("td[data-days]"))
    if ((td.dataset.days ?? "").split(" ").some((d) => days.includes(d)))
      td.classList.add("tb-hg-hit");
  return note;
};

const mountBookTimeline = (mount: HTMLElement) => {
  const DAY = /^\d{4}-\d{2}-\d{2}$/;
  const start = new URLSearchParams(location.search).get("day");
  if (start && DAY.test(start)) showDay(mount, start);
  mount.addEventListener("click", (e) => {
    const dot = (e.target as Element).closest<SVGAElement>(".tb-btl-dot");
    const day = dot?.dataset.day;
    if (!dot || !day || !DAY.test(day)) return;
    e.preventDefault();
    const note = showDay(mount, day);
    const url = new URL(location.href);
    url.searchParams.set("day", day);
    url.hash = "";
    history.replaceState(history.state, "", url);
    note?.scrollIntoView({ block: "nearest" });
  });
};
