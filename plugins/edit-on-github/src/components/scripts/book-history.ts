/**
 * The book's History page, /history (History v2, 18 Dec 2026). quartz-book writes it
 * whole, so it works with no script: the timeline, the Filter button, "Coming next"
 * and every published version as a <details> row that opens on its changed
 * paragraphs. Without a script, a link's fragment filters through CSS, one filter at
 * a time. With this script:
 *
 *  - the address scopes and filters: ?page=<key> (the ⋯ menu's History on a page:
 *    that page's timeline and rows under its chip; ✕ shows the whole book),
 *    ?person=, ?state=, ?minor=1, combined and kept in the address;
 *  - the newest SHOWN rows, then "Show n older versions"; one row open at a time;
 *    #v-<page>-<id> opens its row;
 *  - Compare with (?compare=<a>..<b>) shows the two versions' differences in the row,
 *    from the function's texts (rich-diff.ts);
 *  - readers' open suggestions are added to Coming next from the function, and what
 *    was declined since the build, its comments fresh; nobody hidden is named;
 *  - a follow link (/history#issue-<n>, #pr-<n>, the only shape ever sent) lands on
 *    its item wherever it now is: opened, scrolled to and briefly highlighted. One the
 *    build hasn't drawn yet is asked for on its own (mode=item);
 *  - ?embed=1 (the author site's History tab frames this page): only the history,
 *    links that leave the page open in a new tab, and its height told to the frame.
 *
 * Server text goes in with textContent only.
 */
import { el } from "./editor";
import { declinedCss, declinedDetails } from "./declined";
import { day, diffCss, getJson } from "./history";
import { renderRichDiff } from "./rich-diff";
import {
  ALWAYS_HIDDEN,
  STATE_LABELS,
  anchorOf,
  filterKey,
  historyApi,
  itemState,
  itemSummary,
  nameKey,
  pageKey,
  pathOf,
  readBookHistory,
  readDeclined,
  revisionUrl,
} from "./timeline";
import type {
  BookHistory,
  DeclinedItem,
  ItemState,
  OpenItem,
  PageHistory,
  State,
} from "./timeline";

export { filterKey };

const STYLE_ID = "tb-bh-style";
const KEYS = ["page", "person", "state"] as const;
type Key = (typeof KEYS)[number];
type Filters = Partial<Record<Key, string>> & { minor: boolean; compare?: [string, string] };
const SAFE = /^[a-z0-9-]{1,120}$/;
/** Rows shown before "Show n older versions". */
export const SHOWN = 10;
const ID = /^\d{4}-\d{2}-\d{2}(?:-\d+)?$/;

/** The filters an address asks for. */
export const readFilters = (search: string): Filters => {
  const q = new URLSearchParams(search);
  const out: Filters = { minor: q.get("minor") === "1" };
  for (const k of KEYS) {
    const v = q.get(k);
    if (v && SAFE.test(v)) out[k] = v;
  }
  const c = q.get("compare")?.split("..");
  if (c?.length === 2 && ID.test(c[0]!) && ID.test(c[1]!)) out.compare = [c[0]!, c[1]!];
  return out;
};

/** Whether a row (its data-* attributes) passes the filters. */
export const passes = (
  f: Partial<Record<Key, string>>,
  row: { page?: string; person?: string; state?: string },
): boolean =>
  (!f.page || row.page === f.page) &&
  (!f.person || (row.person ?? "").split(" ").includes(f.person)) &&
  (!f.state || row.state === f.state);

/** "1 accepted change, 2 suggestions, 1 declined": Coming next's line. */
export const comingNext = (n: { waiting: number; suggestions: number; declined: number }) =>
  [
    n.waiting ? `${n.waiting} accepted change${n.waiting === 1 ? "" : "s"}` : "",
    n.suggestions ? `${n.suggestions} suggestion${n.suggestions === 1 ? "" : "s"}` : "",
    n.declined ? `${n.declined} declined` : "",
  ]
    .filter(Boolean)
    .join(", ");

/** "18 Dec": a row's date, as the builder writes it. */
const shortDay = (d: string) => day(d).replace(/ \d{4}$/, "");

const sha256 = async (s: string): Promise<string> => {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
};

/** A test that says whether a name is never shown: anything like Claude, a bot, or one the book hides (by hash). */
export const hiddenTest = async (
  hashes: string[],
  names: string[],
): Promise<(name?: string | null) => boolean> => {
  const set = new Set(hashes);
  const hidden = new Set<string>();
  if (set.size && globalThis.crypto?.subtle)
    for (const n of new Set(names.map((x) => nameKey(x.replace(/^@/, "")))))
      if (set.has(await sha256(n))) hidden.add(n);
  return (name) =>
    !!name && (ALWAYS_HIDDEN.test(name) || hidden.has(nameKey(name.replace(/^@/, ""))));
};

/** Framed by the author site: the history alone, its height posted to the frame (a number only). */
const embed = () => {
  document.documentElement.classList.add("tb-embed");
  const say = () =>
    parent !== window &&
    parent.postMessage({ tbHistoryHeight: document.documentElement.scrollHeight }, "*");
  new ResizeObserver(say).observe(document.body);
  say();
  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!a) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || u.pathname !== location.pathname) a.target = "_blank";
    },
    true,
  );
};

export const mountBookHistory = async (
  mount: HTMLElement,
  historyUrl: string,
  revisionEndpoint: string,
) => {
  if (mount.dataset.tbWired) return;
  mount.dataset.tbWired = "1";
  mount.classList.add("tb-rc-js");
  if (new URLSearchParams(location.search).get("embed") === "1") embed();
  if (!document.getElementById(STYLE_ID))
    document.head.append(
      el("style", { id: STYLE_ID, text: diffCss(".tb-rc") + declinedCss(".tb-rc") }),
    );
  const active = el("p", { class: "tb-rc-active", role: "status" });
  active.hidden = true;
  mount.querySelector(".tb-rc-filter")?.after(active);
  const next = mount.querySelector<HTMLDetailsElement>("#tb-next");
  const nextList = next?.querySelector<HTMLElement>(".tb-next-list");
  const declinedBox = next?.querySelector<HTMLElement>(".tb-next-declined");
  const declinedList = declinedBox?.querySelector<HTMLElement>(".tb-next-list");

  const rows = () =>
    Array.from(mount.querySelectorAll<HTMLElement>(".tb-vrow:not(.tb-rc-release)"));
  let showAll = false;
  const older = el("button", { type: "button", class: "tb-rc-older tb-btn-link" });
  older.hidden = true;
  older.addEventListener("click", () => {
    showAll = true;
    apply();
  });
  mount.append(older);
  const chipOf = (k: string) =>
    mount.querySelector<HTMLElement>(`.tb-chip[data-page-key="${CSS.escape(k)}"]`);
  const label = (k: Key, v: string): string => {
    if (k === "state") return STATE_LABELS[v as State] ?? v;
    if (k === "page") return chipOf(v)?.querySelector(".tb-chip-t")?.textContent ?? v;
    const a = mount.querySelector<HTMLAnchorElement>(`.tb-rc-filter a[href^="?${k}=${v}#"]`);
    return a?.textContent ?? v;
  };
  const setUrl = (q: URLSearchParams, hash = "", push = true) => {
    const url = new URL(location.href);
    url.search = q.toString();
    url.hash = hash;
    history[push ? "pushState" : "replaceState"](history.state, "", url.href);
  };

  /** Shows what passes, hides the rest (and any month left empty); the chip, the timeline, Coming next's line. */
  const apply = () => {
    const f = readFilters(location.search);
    if (f.page && !chipOf(f.page)) delete f.page;
    mount.classList.toggle("tb-rc-paged", !!f.page);
    mount.classList.toggle("tb-rc-minor-on", f.minor);
    for (const c of Array.from(mount.querySelectorAll<HTMLElement>(".tb-chip")))
      c.classList.toggle("tb-chip-on", c.dataset.pageKey === f.page);
    for (const t of Array.from(mount.querySelectorAll<HTMLElement>(".tb-tl-box")))
      t.hidden = t.dataset.scope !== (f.page ?? "*");
    const n = { waiting: 0, suggestions: 0, declined: 0 };
    for (const r of rows()) {
      r.hidden = !passes(f, r.dataset);
      if (!r.hidden && r.closest("#tb-next")) n[r.dataset.state as keyof typeof n]++;
    }
    // The newest SHOWN versions; the rest behind "Show n older versions".
    const listed = rows().filter(
      (r) => !r.hidden && !r.closest("#tb-next") && (f.minor || !r.hasAttribute("data-minor")),
    );
    const rest = showAll ? 0 : listed.length - SHOWN;
    if (rest > 0) for (const r of listed.slice(SHOWN)) r.hidden = true;
    older.hidden = rest <= 0;
    older.textContent = `Show ${rest} older version${rest === 1 ? "" : "s"}`;
    const filtered = !!(f.page || f.person || f.state);
    for (const r of Array.from(mount.querySelectorAll<HTMLElement>(".tb-rc-release")))
      r.hidden = filtered;
    for (const m of Array.from(mount.querySelectorAll<HTMLElement>(".tb-rc-month")))
      m.hidden = !Array.from(m.querySelectorAll<HTMLElement>(".tb-vrow")).some(
        (r) => !r.hidden && (f.minor || !r.hasAttribute("data-minor")),
      );
    if (next) {
      next.hidden = !(n.waiting + n.suggestions + n.declined);
      const say = next.querySelector(".tb-next-say");
      if (say) say.textContent = comingNext(n);
      if (declinedBox) declinedBox.hidden = !n.declined;
    }
    document.title = f.page
      ? `History of ${label("page", f.page)}`
      : document.title.replace(/^History of .*$/, "History");
    // Person and state filters: said, each with its ✕ (the page has its chip).
    active.textContent = "";
    const on = (["person", "state"] as const).filter((k) => f[k]);
    active.hidden = !on.length;
    if (!on.length) return;
    active.append("Showing only: ");
    on.forEach((k, i) => {
      if (i) active.append(" · ");
      const off = new URLSearchParams(location.search);
      off.delete(k);
      active.append(
        el("strong", { text: label(k, f[k]!) }),
        el("a", {
          href: `?${off}`,
          class: "tb-rc-off",
          "data-tb-filter": "",
          "aria-label": `Stop showing only ${label(k, f[k]!)}`,
          text: "✕",
        }),
      );
    });
  };

  // --- Compare with ---
  const loaded: Promise<BookHistory | null> = getJson(historyUrl, AbortSignal.timeout(20000))
    .then(readBookHistory)
    .catch(() => null);
  const restore = new Map<HTMLElement, Node[]>();
  const closeCompare = (body: HTMLElement) => {
    const was = restore.get(body);
    if (!was) return;
    body.querySelector(".tb-cmp-out")?.replaceWith(...was);
    restore.delete(body);
  };
  /** The two versions' differences, in the row the comparison was asked from. */
  const showCompare = async (key: string, pair: [string, string], rowId?: string) => {
    const page = (await loaded)?.pages.find((p) => pageKey(p.source) === key);
    const a = page?.versions.find((v) => v.id === pair[0]);
    const b = page?.versions.find((v) => v.id === pair[1]);
    const row =
      document.getElementById(rowId ?? "") ?? document.getElementById(`v-${key}-${pair[1]}`);
    const body = row?.querySelector<HTMLElement>(".tb-vrow-body");
    const details = row?.querySelector<HTMLDetailsElement>(".tb-vrow-d");
    if (!page || !a || !b || !body || !details || !revisionEndpoint) return;
    details.open = true;
    closeCompare(body);
    const old = Array.from(body.querySelectorAll(":scope > .tb-pd, :scope > .tb-pd-none"));
    const out = el("div", { class: "tb-cmp-out" });
    const newest = page.versions[0]!;
    out.append(
      el("p", {
        class: "tb-cmp-head",
        text: `Changes between ${day(a.date)} and ${b === newest ? `the current text (${day(b.date)})` : day(b.date)}`,
      }),
      el("p", { class: "tb-ed-muted", text: "Loading what changed…" }),
    );
    const back = el("button", {
      type: "button",
      class: "tb-cmp-back",
      text: "Back to this version’s changes",
    });
    back.addEventListener("click", () => {
      closeCompare(body);
      const q = new URLSearchParams(location.search);
      q.delete("compare");
      setUrl(q, location.hash);
    });
    restore.set(body, old);
    if (old.length) {
      old[0]!.before(out);
      for (const o of old) o.remove();
    } else body.prepend(out);
    row!.scrollIntoView({ block: "start" });
    try {
      const d = (await getJson(
        revisionUrl(revisionEndpoint, {
          sha: b.sha,
          base: a.sha,
          path: pathOf(page, b),
          ...(pathOf(page, a) !== pathOf(page, b) ? { bpath: pathOf(page, a) } : {}),
        }),
        AbortSignal.timeout(20000),
      )) as { before?: unknown; after?: unknown };
      out.lastChild?.remove();
      out.append(
        renderRichDiff(
          typeof d.before === "string" ? d.before : "",
          typeof d.after === "string" ? d.after : "",
        ),
        back,
      );
    } catch {
      out.lastChild!.textContent = "What changed couldn’t be loaded just now.";
      out.append(back);
    }
  };
  mount.addEventListener("submit", (e) => {
    const form = (e.target as HTMLElement).closest<HTMLFormElement>("form.tb-cmp");
    if (!form) return;
    e.preventDefault();
    const value = new FormData(form).get("compare");
    const pair = typeof value === "string" ? value.split("..") : [];
    const key = form.querySelector<HTMLInputElement>("input[name=page]")?.value ?? "";
    const rowId = form.closest<HTMLElement>(".tb-vrow")?.id;
    if (pair.length !== 2 || !ID.test(pair[0]!) || !ID.test(pair[1]!) || !SAFE.test(key) || !rowId)
      return;
    const q = new URLSearchParams(location.search);
    q.set("compare", `${pair[0]}..${pair[1]}`);
    setUrl(q, `#${rowId}`);
    void showCompare(key, [pair[0]!, pair[1]!], rowId);
  });
  // With a script, picking a version compares at once (the button is for no script).
  mount.addEventListener("change", (e) => {
    const select = (e.target as HTMLElement).closest("form.tb-cmp select");
    if (select) select.closest("form")!.requestSubmit();
  });

  // One row open at a time.
  mount.addEventListener(
    "toggle",
    (e) => {
      const d = e.target as HTMLDetailsElement;
      if (!d.matches?.(".tb-vrow-d") || !d.open) return;
      for (const o of Array.from(mount.querySelectorAll<HTMLDetailsElement>(".tb-vrow-d[open]")))
        if (o !== d) o.open = false;
    },
    true,
  );

  /** Filter links: a Filter link adds its filter, ✕ and "Show everything" take theirs off, the chip's ✕ the page. */
  const onClick = (e: MouseEvent) => {
    if (!mount.isConnected) return document.removeEventListener("click", onClick);
    const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a");
    if (!a || !mount.contains(a)) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = a.getAttribute("href") ?? "";
    if (!(href.startsWith("?") || href === "")) return;
    e.preventDefault();
    a.closest("details")?.removeAttribute("open");
    let q: URLSearchParams;
    if (a.closest(".tb-chip")) {
      q = new URLSearchParams(location.search);
      q.delete("page");
      q.delete("compare");
    } else if (a.hasAttribute("data-tb-filter") || a.matches(".tb-rc-off"))
      q = new URLSearchParams(href.split("#")[0]!.replace(/^\?/, ""));
    else {
      q = new URLSearchParams(location.search);
      for (const [k, v] of new URLSearchParams(href.split("#")[0]!.replace(/^\?/, ""))) q.set(k, v);
    }
    setUrl(q);
    apply();
    mount.scrollIntoView({ block: "start" });
  };
  document.addEventListener("click", onClick);
  apply();

  // What the build can't know: readers' open suggestions, and what was declined since.
  const h = await loaded;
  const files = new Map((h?.pages ?? []).map((p) => [p.source, p]));
  const pageOf = (f?: string[]): PageHistory | undefined =>
    f?.map((x) => files.get(x)).find(Boolean);
  let open: OpenItem[] = [];
  let declined: DeclinedItem[] | null = null;
  if (revisionEndpoint)
    await getJson(historyApi(revisionEndpoint, "", { declined: "1" }), AbortSignal.timeout(20000))
      .then((d) => {
        const data = d as { items?: OpenItem[]; declined?: unknown };
        open = (data?.items ?? []).filter((i) => i && typeof i.url === "string");
        if (Array.isArray(data?.declined)) declined = readDeclined(data.declined);
      })
      .catch(() => {});
  // "a reader": anonymous proposals from before the Proposed-by trailer (the build has
  // no GitHub access); the function gives the names they used, one call for up to 30.
  const readers = Array.from(mount.querySelectorAll<HTMLElement>("[data-reader-sha]"));
  const shas = [
    ...new Set(
      readers.map((r) => r.dataset.readerSha ?? "").filter((x) => /^[0-9a-f]{40}$/.test(x)),
    ),
  ].slice(0, 30);
  const given: Record<string, unknown> =
    shas.length && revisionEndpoint
      ? await getJson(
          revisionUrl(revisionEndpoint, { shas: shas.join(",") }),
          AbortSignal.timeout(15000),
        )
          .then((d) => (d as { names?: Record<string, unknown> } | null)?.names ?? {})
          .catch(() => ({}))
      : {};
  // A name the book merged into another (credit-overrides.yml merge:) shows as that one.
  const aliases = h?.aliases ?? {};
  const merged = (n: string) => aliases[nameKey(n.replace(/^@/, ""))] ?? n;
  const readerName = (sha: string) => {
    const n = given[sha];
    return typeof n === "string" ? merged(n.trim().slice(0, 80)) : "";
  };
  const hide = await hiddenTest(h?.hidden ?? [], [
    ...open.map((o) => o.who?.name ?? ""),
    ...((declined ?? []) as DeclinedItem[]).map((d) => d.who?.name ?? ""),
    ...shas.map(readerName),
  ]);
  for (const r of readers) {
    const n = readerName(r.dataset.readerSha ?? "");
    if (n && !hide(n)) r.textContent = n;
  }
  // A listed author's or editor's GitHub login (history.json `logins`) is shown as their name.
  const logins = h?.logins ?? {};
  const nameOf = (who?: { name?: string; github?: string } | null) => {
    if (!who?.name || hide(who.name)) return "";
    return (
      logins[(who.github ?? who.name).toLowerCase()] ??
      logins[who.name.toLowerCase()] ??
      merged(who.name)
    );
  };

  /** A Coming next row, as the builder draws one. */
  const nrow = (o: {
    id: string;
    state: State;
    date: string;
    page?: PageHistory;
    who: string;
    summary: string;
    url?: string;
    note?: string;
  }) => {
    const main = el("span", { class: "tb-vrow-main" });
    if (o.page) main.append(el("span", { class: "tb-vrow-page", text: o.page.title }));
    main.append(el("span", { class: "tb-vrow-sum", text: o.summary }));
    if (o.who) main.append(el("span", { class: "tb-vrow-people", text: o.who }));
    if (o.url)
      main.append(
        el("a", {
          class: "tb-discussion",
          href: o.url,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "discussion",
        }),
      );
    const li = el(
      "li",
      {
        class: "tb-vrow tb-nrow",
        id: o.id,
        "data-state": o.state,
        "data-page": o.page ? pageKey(o.page.source) : "",
        "data-person": o.who ? filterKey(o.who) : "",
      },
      el(
        "span",
        { class: "tb-vrow-date" },
        el("time", { datetime: o.date, text: shortDay(o.date) }),
      ),
      main,
      el("span", {
        class: "tb-nrow-state",
        text: { waiting: "Accepted", suggestions: "Suggestion", declined: "Declined" }[
          o.state as "waiting"
        ],
      }),
    );
    if (o.note) li.append(el("p", { class: "tb-rc-note", text: o.note }));
    return li;
  };
  for (const it of open) {
    const id = anchorOf(it.kind, it.number);
    if (document.getElementById(id) || !nextList) continue;
    nextList.append(
      nrow({
        id,
        state: "suggestions",
        date: it.date,
        page: pageOf(it.files),
        who: nameOf(it.who),
        summary: itemSummary(it),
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
    if (was || !declinedList) continue;
    const li = nrow({
      id,
      state: "declined",
      date: d.date.slice(0, 10),
      page: pageOf(d.files),
      who: nameOf(d.who),
      summary: itemSummary(d),
    });
    li.append(declinedDetails(d, revisionEndpoint));
    declinedList.append(li);
  }
  // People the build didn't know (a new suggestion's): in the Person filter too.
  const personList = mount.querySelector(".tb-rc-fbody ul");
  if (personList)
    for (const it of open) {
      const name = nameOf(it.who);
      const k = filterKey(name);
      if (!name || personList.querySelector(`a[href^="?person=${k}#"]`)) continue;
      personList.append(el("li", {}, el("a", { href: `?person=${k}#f-person-${k}`, text: name })));
    }
  apply();

  /** Where the address points: a compared pair, a row (#v-…), or a follow link (#pr-n, #issue-n). */
  const land = async () => {
    const f = readFilters(location.search);
    if (f.compare && f.page) {
      const rowId = /^#(v-[a-z0-9-]+)$/.exec(location.hash)?.[1];
      return showCompare(f.page, f.compare, rowId);
    }
    const m = /^#((?:issue|pr)-(\d+)|v-[a-z0-9-]+)$/.exec(location.hash);
    if (!m) return;
    const anchor = m[1]!;
    if (!document.getElementById(anchor) && m[2] && revisionEndpoint && nextList) {
      const url = new URL(revisionEndpoint, location.href);
      url.searchParams.set("mode", "item");
      url.searchParams.set("number", m[2]);
      const it = (await getJson(url.toString(), AbortSignal.timeout(15000)).catch(
        () => null,
      )) as ItemState | null;
      if (it && it.number === Number(m[2]) && anchorOf(it.kind, it.number) === anchor) {
        const state = itemState(it);
        (state === "declined" ? (declinedList ?? nextList) : nextList).append(
          nrow({
            id: anchor,
            state,
            date: String((state === "suggestions" ? it.created : it.closed) ?? it.created).slice(
              0,
              10,
            ),
            page: pageOf(it.files),
            who: nameOf(it.who),
            summary: itemSummary(it),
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
    // Shown whatever the filters: they are cleared (its page kept), and its row opened.
    const row = target.closest<HTMLElement>(".tb-vrow");
    if (!showAll && row?.hidden) {
      showAll = true;
      apply();
    }
    if (target.closest("[hidden]") || (row?.hasAttribute("data-minor") && !f.minor)) {
      const q = new URLSearchParams();
      if (f.page && row?.dataset.page === f.page) q.set("page", f.page);
      if (row?.hasAttribute("data-minor")) q.set("minor", "1");
      setUrl(q, location.hash, false);
      apply();
    }
    for (let d = target.closest("details"); d; d = d.parentElement?.closest("details") ?? null)
      d.open = true;
    target.querySelector<HTMLDetailsElement>(":scope > .tb-vrow-d")?.setAttribute("open", "");
    target.classList.add("tb-follow-hit");
    setTimeout(() => target.classList.remove("tb-follow-hit"), 2500);
    target.tabIndex = -1;
    target.scrollIntoView({ block: "center" });
    target.focus({ preventScroll: true });
  };
  // Window listeners outlive the page on a route swap: each stands down once its page is gone.
  const onHash = () =>
    mount.isConnected ? void land() : removeEventListener("hashchange", onHash);
  const onPop = () => {
    if (!mount.isConnected) return removeEventListener("popstate", onPop);
    apply();
    void land();
  };
  window.addEventListener("hashchange", onHash);
  window.addEventListener("popstate", onPop);
  await land();
};

export { day };
