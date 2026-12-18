/**
 * The book's /history page. quartz-book writes it whole, so it works with no script:
 * the activity bar (a bar per month), the filter links, and every change grouped by
 * day, newest first. Without a script, a filter link's fragment filters through CSS,
 * one at a time. With this script:
 *
 *  - filters combine and read from the address: ?page=, ?person=, ?state=, ?month=,
 *    ?minor=1 (the same links, kept in the address, so a filtered view is shareable);
 *  - readers' open suggestions are added from the function (/api/history), and what
 *    was declined since the build, with Show changes on a declined edit;
 *  - a follow link (/history#issue-<n>, #pr-<n>, the only shape ever sent) lands on
 *    its item wherever it now is (a suggestion, waiting, folded into a published
 *    version, declined): opened, scrolled to and briefly highlighted. One the build
 *    hasn't drawn yet is asked for on its own (mode=item).
 *
 * Server text goes in with textContent only.
 */
import { el } from "./editor";
import { declinedCss, declinedDetails } from "./declined";
import { day, diffCss, getJson, peopleLine } from "./history";
import {
  STATE_LABELS,
  anchorOf,
  historyApi,
  itemState,
  openKind,
  readBookHistory,
  readDeclined,
} from "./timeline";
import type { DeclinedItem, ItemState, OpenItem, PageHistory, State } from "./timeline";

const STYLE_ID = "tb-bh-style";
const KEYS = ["page", "person", "state", "month"] as const;
type Key = (typeof KEYS)[number];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** As the builder makes them (lib.mjs filterKey): an id, a query value and a CSS value. */
export const filterKey = (s: string): string =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "x";

/** The filters an address asks for. */
export const readFilters = (search: string): Partial<Record<Key, string>> & { minor: boolean } => {
  const q = new URLSearchParams(search);
  const out: Partial<Record<Key, string>> & { minor: boolean } = { minor: q.get("minor") === "1" };
  for (const k of KEYS) {
    const v = q.get(k);
    if (v && /^[a-z0-9-]{1,120}$/.test(v)) out[k] = v;
  }
  return out;
};

/** Whether a row (its data-* attributes) passes the filters. */
export const passes = (
  f: Partial<Record<Key, string>>,
  row: { page?: string; person?: string; state?: string; month?: string },
): boolean =>
  (!f.page || row.page === f.page) &&
  (!f.person || (row.person ?? "").split(" ").includes(f.person)) &&
  (!f.state || row.state === f.state) &&
  (!f.month || row.month === f.month);

const longDay = (d: string) => {
  const [y, m, n] = d.split("-").map(Number);
  return y && m && n ? `${n} ${MONTHS[m - 1]} ${y}` : d;
};

export const mountBookHistory = async (
  mount: HTMLElement,
  historyUrl: string,
  revisionEndpoint: string,
) => {
  if (mount.dataset.tbWired) return;
  mount.dataset.tbWired = "1";
  mount.classList.add("tb-rc-js");
  if (!document.getElementById(STYLE_ID))
    document.head.append(
      el("style", { id: STYLE_ID, text: diffCss(".tb-rc") + declinedCss(".tb-rc") }),
    );
  const minor = mount.querySelector<HTMLInputElement>("#tb-rc-minor");
  const active = el("p", { class: "tb-rc-active", role: "status" });
  mount.querySelector(".tb-rc-filters")?.after(active);

  const rows = () => Array.from(mount.querySelectorAll<HTMLElement>(".tb-vrow"));
  const label = (k: Key, v: string): string => {
    if (k === "state") return STATE_LABELS[v as State] ?? v;
    if (k === "month") return `${MONTHS[Number(v.slice(5)) - 1]} ${v.slice(0, 4)}`;
    const a = mount.querySelector<HTMLAnchorElement>(`.tb-rc-f a[href^="?${k}=${v}#"]`);
    return a?.textContent ?? v;
  };

  /** Shows what passes, hides the rest (and any day or month left empty); says what is on. */
  const apply = () => {
    const f = readFilters(location.search);
    if (minor && minor.checked !== f.minor) minor.checked = f.minor;
    for (const r of rows()) {
      const month = r.closest<HTMLElement>(".tb-rc-month")?.id.slice(2) ?? "";
      r.hidden = !passes(f, { ...r.dataset, month }) || (r.hasAttribute("data-minor") && !f.minor);
    }
    for (const g of Array.from(mount.querySelectorAll<HTMLElement>(".tb-rc-day, .tb-rc-month"))) {
      const any = g.querySelector(".tb-vrow:not([hidden])");
      const release = g.querySelector(".tb-rc-release");
      g.hidden = !any && !(release && !f.page && !f.person && !f.state);
    }
    active.textContent = "";
    const on = KEYS.filter((k) => f[k]);
    if (!on.length) return void (active.hidden = true);
    active.hidden = false;
    active.append("Showing only: ");
    on.forEach((k, i) => {
      if (i) active.append(" · ");
      const off = new URLSearchParams(location.search);
      off.delete(k);
      active.append(
        el("strong", { text: label(k, f[k]!) }),
        " ",
        el("a", {
          href: `?${off}`,
          class: "tb-rc-off",
          "data-tb-filter": "",
          "aria-label": `Stop showing only ${label(k, f[k]!)}`,
          text: "×",
        }),
      );
    });
    active.append(
      " · ",
      el("a", { href: "?", class: "tb-rc-off", "data-tb-filter": "", text: "Show everything" }),
    );
  };

  /** A filter link adds its filter to the ones on ("Show everything" clears them), kept in the address. */
  const go = (href: string) => {
    const link = new URLSearchParams(href.split("#")[0]!.replace(/^\?/, ""));
    const q = [...link.keys()].length
      ? new URLSearchParams(location.search)
      : new URLSearchParams();
    for (const [k, v] of link) q.set(k, v);
    const url = new URL(location.href);
    url.search = q.toString();
    url.hash = "";
    history.pushState(history.state, "", url.href);
    apply();
    mount.scrollIntoView({ block: "start" });
  };
  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a");
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = a.getAttribute("href") ?? "";
    const filterLink =
      a.matches(".tb-activity-month, .tb-rc-f a, .tb-rc-on a, [data-tb-filter]") &&
      (href.startsWith("?") || href === "");
    if (!filterLink) return;
    e.preventDefault();
    a.closest("details")?.removeAttribute("open");
    // The active-filter bar's links already hold the whole set; the others add to it.
    if (a.hasAttribute("data-tb-filter")) {
      const url = new URL(location.href);
      url.search = href.replace(/^\?/, "");
      url.hash = "";
      history.pushState(history.state, "", url.href);
      apply();
    } else go(href);
  });
  minor?.addEventListener("change", () => {
    const url = new URL(location.href);
    if (minor.checked) url.searchParams.set("minor", "1");
    else url.searchParams.delete("minor");
    history.replaceState(history.state, "", url.href);
    apply();
  });
  window.addEventListener("popstate", apply);
  apply();

  // What the build can't know: readers' open suggestions, and what was declined since.
  const c = new AbortController();
  setTimeout(() => c.abort(), 20000);
  const h = readBookHistory(await getJson(historyUrl, c.signal).catch(() => null));
  const pages = new Map((h?.pages ?? []).map((p) => [p.source, p]));
  const pageOf = (files?: string[]): PageHistory | undefined =>
    files?.map((f) => pages.get(f)).find(Boolean);
  let open: OpenItem[] = [];
  let declined: DeclinedItem[] | null = null;
  if (revisionEndpoint)
    await getJson(historyApi(revisionEndpoint, "", { declined: "1" }), c.signal)
      .then((d) => {
        const data = d as { items?: OpenItem[]; declined?: unknown };
        open = (data?.items ?? []).filter((i) => i && typeof i.url === "string");
        if (Array.isArray(data?.declined)) declined = readDeclined(data.declined);
      })
      .catch(() => {});

  /** A row in its day (and month), made if the build had none that day. */
  const place = (date: string, li: HTMLElement) => {
    const d = date.slice(0, 10);
    const m = d.slice(0, 7);
    let month = mount.querySelector<HTMLElement>(`#m-${m}`);
    if (!month) {
      month = el(
        "section",
        { class: "tb-rc-month", id: `m-${m}` },
        el("h2", { class: "tb-rc-mhead", text: label("month", m) }),
      );
      const after = Array.from(mount.querySelectorAll<HTMLElement>(".tb-rc-month")).find(
        (s) => s.id.slice(2) < m,
      );
      if (after) after.before(month);
      else mount.append(month);
    }
    let dayBox = Array.from(month.querySelectorAll<HTMLElement>(".tb-rc-day")).find(
      (g) => g.dataset.day === d || g.querySelector("h3")?.textContent === longDay(d),
    );
    if (!dayBox) {
      dayBox = el(
        "div",
        { class: "tb-rc-day", "data-day": d },
        el("h3", { text: longDay(d) }),
        el("ol"),
      );
      const later = Array.from(month.querySelectorAll<HTMLElement>(".tb-rc-day")).find(
        (g) => (g.dataset.day ?? "") < d && g.dataset.day,
      );
      if (later) later.before(dayBox);
      else month.append(dayBox);
    }
    dayBox.querySelector("ol")!.prepend(li);
  };
  const row = (o: {
    id: string;
    state: State;
    page?: PageHistory;
    who: string;
    summary: string;
    kind: string;
    url?: string;
    note?: string;
  }) => {
    const li = el("li", {
      class: "tb-vrow",
      id: o.id,
      "data-state": o.state,
      "data-page": o.page ? filterKey(o.page.source.replace(/\.md$/i, "")) : "",
      "data-person": filterKey(o.who),
    });
    if (o.page)
      li.append(el("a", { class: "tb-vrow-page", href: o.page.path, text: o.page.title }));
    li.append(
      peopleLine([{ who: o.who, role: "contributor" }]),
      el("span", { class: "tb-vrow-sum", text: o.summary }),
      el("span", { class: "tb-vrow-state", text: o.kind }),
    );
    if (o.url)
      li.append(
        el("a", {
          class: "tb-discussion",
          href: o.url,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "discussion",
        }),
      );
    if (o.note) li.append(el("p", { class: "tb-rc-note", text: o.note }));
    return li;
  };
  for (const it of open) {
    const id = anchorOf(it.kind, it.number);
    if (document.getElementById(id)) continue;
    place(
      it.date,
      row({
        id,
        state: "suggestions",
        page: pageOf(it.files),
        who: it.who?.name ?? "A reader",
        summary: it.summary || openKind(it),
        kind: openKind(it),
        url: it.url,
      }),
    );
  }
  for (const d of (declined ?? []) as DeclinedItem[]) {
    const id = anchorOf(d.kind, d.number);
    const was = document.getElementById(id);
    // Fresh from the function: its comments and Show changes, in place of the build's copy.
    if (was?.dataset.state === "declined") {
      was.querySelector(".tb-dc")?.replaceWith(declinedDetails(d, revisionEndpoint));
      continue;
    }
    if (was) continue;
    const li = row({
      id,
      state: "declined",
      page: pageOf(d.files),
      who: d.who?.name ?? "A reader",
      summary: d.summary || openKind(d),
      kind: "Declined",
    });
    li.append(declinedDetails(d, revisionEndpoint));
    place(d.date, li);
  }
  // People the build didn't know (a new suggestion's): in the Person filter too.
  const personList = mount.querySelector(".tb-rc-f:nth-of-type(2) ul");
  if (personList)
    for (const it of open) {
      const name = it.who?.name ?? "A reader";
      const k = filterKey(name);
      if (personList.querySelector(`a[href^="?person=${k}#"]`)) continue;
      personList.append(el("li", {}, el("a", { href: `?person=${k}#f-person-${k}`, text: name })));
    }
  apply();

  // A reader's follow link: to its entry, wherever it is now.
  const follow = async () => {
    const m = /^#((?:issue|pr)-(\d+))$/.exec(location.hash);
    if (!m) return;
    const anchor = m[1]!;
    if (!document.getElementById(anchor) && revisionEndpoint) {
      const url = new URL(revisionEndpoint, location.href);
      url.searchParams.set("mode", "item");
      url.searchParams.set("number", m[2]!);
      const it = (await getJson(url.toString(), AbortSignal.timeout(15000)).catch(
        () => null,
      )) as ItemState | null;
      if (it && it.number === Number(m[2]) && anchorOf(it.kind, it.number) === anchor) {
        const state = itemState(it);
        place(
          String((state === "suggestions" ? it.created : it.closed) ?? it.created),
          row({
            id: anchor,
            state,
            page: pageOf(it.files),
            who: it.who?.name ?? "A reader",
            summary: it.summary || openKind(it),
            kind: STATE_LABELS[state],
            url: it.url,
            note:
              state === "waiting"
                ? "The authors accepted this. It shows as published once the book is next published."
                : state === "declined"
                  ? "The authors declined this."
                  : undefined,
          }),
        );
      }
    }
    const target = document.getElementById(anchor);
    if (!target) return;
    // Shown whatever the filters: they are cleared, and a folded change is opened.
    if (target.closest("[hidden]") || target.closest(".tb-vrow[data-minor]")) {
      const url = new URL(location.href);
      url.search = target.closest(".tb-vrow[data-minor]") ? "minor=1" : "";
      history.replaceState(history.state, "", url.href);
      apply();
    }
    const details = target.closest("details");
    if (details) details.open = true;
    target.classList.add("tb-follow-hit");
    setTimeout(() => target.classList.remove("tb-follow-hit"), 2500);
    target.tabIndex = -1;
    target.scrollIntoView({ block: "center" });
    target.focus({ preventScroll: true });
  };
  window.addEventListener("hashchange", () => void follow());
  await follow();
};

export { day };
