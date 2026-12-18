// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  anchorOf,
  changeAnchor,
  discussionUrl,
  followUrl,
  historyApi,
  itemState,
  openKind,
  itemSummary,
  openRole,
  pageKey,
  peopleOf,
  readBookHistory,
  readDeclined,
  releaseLabel,
  summaryOf,
  versionHref,
} from "../src/components/scripts/timeline";
import type { Change, OpenItem, Version } from "../src/components/scripts/timeline";
import {
  comingNext,
  hiddenTest,
  mountBookHistory,
  passes,
  readFilters,
} from "../src/components/scripts/book-history";

// quartz-book's own /history markup and the history.json it was made from
// (test/fixtures: written by its historyPageMarkdown).
const FIXTURES = `${__dirname}/fixtures`;
const PAGE = readFileSync(`${FIXTURES}/history-page.html`, "utf8");
const BUILT = JSON.parse(readFileSync(`${FIXTURES}/history.json`, "utf8"));

const ch = (
  who: string,
  role: Change["role"],
  summary: string,
  extra: Partial<Change> = {},
): Change => ({
  date: "2026-10-01",
  who,
  role,
  summary,
  ...extra,
});

describe("the version history's data", () => {
  it("reads only the book's history file, version 2", () => {
    expect(readBookHistory(BUILT)).toBe(BUILT);
    expect(readBookHistory({ version: 1, pages: [], releases: [] })).toBeNull();
    expect(readBookHistory([])).toBeNull();
    expect(readBookHistory(null)).toBeNull();
  });

  it("names releases as editions for a year, else by number", () => {
    expect(releaseLabel("v2026")).toBe("2026 edition");
    expect(releaseLabel("v0.1")).toBe("Release 0.1");
  });

  it("puts /api/history beside the configured page-revision endpoint, with its book", () => {
    expect(historyApi("https://fn.example/api/page-revision?book=b", "chapters/one.md")).toBe(
      "https://fn.example/api/history?book=b&path=chapters%2Fone.md",
    );
    expect(historyApi("/api/page-revision?book=b")).toBe("/api/history?book=b");
  });

  it("a version: its people once each, its first summary, what it was when nobody said", () => {
    const v = (changes: Change[], base?: string): Version => ({
      id: "2026-10-01",
      sha: "a",
      date: "2026-10-01",
      added: 1,
      removed: 0,
      changes,
      ...(base ? { base } : {}),
    });
    const changes = [
      ch("Ann", "author", "Tidy"),
      ch("ann", "author", "More"),
      ch("Bo", "contributor", "Typo"),
    ];
    expect(peopleOf(changes)).toEqual([
      { who: "Ann", role: "author" },
      { who: "Bo", role: "contributor" },
    ]);
    expect(peopleOf([ch("", null, "Housekeeping")])).toEqual([]);
    expect(summaryOf(v(changes))).toBe("Tidy");
    expect(summaryOf({ ...v(changes), summary: "Tidy and 2 more" })).toBe("Tidy and 2 more");
    expect(summaryOf(v([]))).toBe("First published");
    expect(summaryOf(v([], "x"))).toBe("Edits");
    expect(versionHref("2026-10-01-2")).toBe("?version=2026-10-01-2");
  });

  it("a change's discussion: its pull request or issue, and the anchor a follow link uses", () => {
    expect(discussionUrl(ch("A", null, "s", { pr: 7 }), "o/b")).toBe(
      "https://github.com/o/b/pull/7",
    );
    expect(discussionUrl(ch("A", null, "s", { issue: 9 }), "o/b")).toBe(
      "https://github.com/o/b/issues/9",
    );
    expect(discussionUrl(ch("A", null, "s"), "o/b")).toBe("");
    expect(changeAnchor(ch("A", null, "s", { pr: 7 }))).toBe("pr-7");
    expect(changeAnchor(ch("A", null, "s", { issue: 9 }))).toBe("issue-9");
  });

  it("gives an open item's person their role on the page, else contributor", () => {
    const item = { who: { name: "Ann", github: "ann-a" } } as OpenItem;
    expect(openRole(item, [ch("ann-a", "author", "x")])).toBe("author");
    expect(openRole(item, [ch("Bo", "editor", "x")])).toBe("contributor");
    expect(openKind({ kind: "note", paragraph: 4 })).toBe("Note on ¶ 4");
    expect(openKind({ kind: "edit" })).toBe("Proposed edit");
    // A note: "Note on ¶ n" and its words; never a title naming a file.
    expect(itemSummary({ kind: "note", paragraph: 1, summary: "Needs a date" })).toBe(
      "Note on ¶ 1: Needs a date",
    );
    expect(
      itemSummary({ kind: "note", paragraph: 1, summary: "Note on ¶1: chapters/chapter-01.md" }),
    ).toBe("Note on ¶ 1");
    expect(itemSummary({ kind: "suggestion", summary: "Suggested edit: chapters/x.md" })).toBe(
      "Suggestion",
    );
  });

  it("keeps only well-formed declined items with a GitHub link", () => {
    expect(
      readDeclined([{ ...BUILT.declined[0] }, { ...BUILT.declined[0], url: "javascript:x" }, null]),
    ).toHaveLength(1);
  });
});

describe("follow links (8a)", () => {
  it("an item's GitHub URL becomes its entry on the book's /history, as every link already sent has it", () => {
    expect(followUrl("https://github.com/o/b/issues/12", "https://b.example")).toBe(
      "https://b.example/history#issue-12",
    );
    expect(followUrl("https://github.com/o/b/pull/7", "https://b.example")).toBe(
      "https://b.example/history#pr-7",
    );
    expect(followUrl("https://evil.example/o/b/pull/7", "https://b.example")).toBeNull();
    expect(followUrl(undefined, "https://b.example")).toBeNull();
  });

  it("anchors: a proposal is pr-<n>, a note or suggestion issue-<n>", () => {
    expect(anchorOf("edit", 3)).toBe("pr-3");
    expect(anchorOf("note", 3)).toBe("issue-3");
    expect(anchorOf("suggestion", 3)).toBe("issue-3");
  });

  it("an item the build hasn't drawn: a suggestion while open, waiting once accepted, else declined", () => {
    const it0 = { number: 1, kind: "edit", url: "", summary: "", created: "2026-10-01" } as const;
    expect(itemState({ ...it0, state: "open" })).toBe("suggestions");
    expect(itemState({ ...it0, state: "open", accepted: true })).toBe("waiting");
    expect(itemState({ ...it0, state: "closed", merged: true })).toBe("waiting");
    expect(itemState({ ...it0, state: "closed", reason: "completed" })).toBe("waiting");
    expect(itemState({ ...it0, state: "closed", reason: "not_planned" })).toBe("declined");
  });
});

/** What the function says anonymous readers called themselves (?shas=). */
let readerNames: Record<string, string> = {};

/** The built /history page, with the script on it, the function answering as given. */
const mount = async (
  url: string,
  api: { items?: OpenItem[]; declined?: unknown[] } = {},
  item?: unknown,
  texts?: { before: string; after: string },
  html = PAGE,
) => {
  document.body.innerHTML = `<article>${html}</article>`;
  window.history.replaceState(null, "", url);
  const asked: string[] = [];
  const real = globalThis.fetch;
  globalThis.fetch = (async (u: string) => {
    asked.push(String(u));
    const body = String(u).includes("shas=")
      ? { names: readerNames }
      : String(u).includes("mode=item")
        ? item
      : String(u).includes("sha=")
        ? texts
        : String(u).includes("/api/history")
          ? { items: [], ...api }
          : BUILT;
    return new Response(JSON.stringify(body ?? {}), { status: body ? 200 : 404 });
  }) as typeof fetch;
  try {
    await mountBookHistory(
      document.querySelector<HTMLElement>("[data-tb-book-history]")!,
      "/.well-known/history.json",
      "/api/page-revision?book=b",
    );
    await new Promise((r) => setTimeout(r, 0));
  } finally {
    globalThis.fetch = real;
  }
  return asked;
};
/** The rows a reader sees: not hidden, not a minor one while minor changes are off, not a release. */
const shown = () =>
  [...document.querySelectorAll<HTMLElement>(".tb-vrow:not(.tb-rc-release)")]
    .filter(
      (r) =>
        !r.hidden &&
        !r.closest("[hidden]") &&
        !(r.hasAttribute("data-minor") && !r.closest(".tb-rc-minor-on")),
    )
    .map((r) => r.querySelector(".tb-vrow-sum")?.textContent);
const click = (a: Element) =>
  a.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 }));
const el = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T | null;

describe("the book's /history page", () => {
  it("reads its filters from the address, and they combine", () => {
    expect(
      readFilters(
        "?page=chapters-one&person=ann-author&minor=1&state=<x>&compare=2026-08-01..2026-10-14",
      ),
    ).toEqual({
      page: "chapters-one",
      person: "ann-author",
      minor: true,
      compare: ["2026-08-01", "2026-10-14"],
    });
    expect(readFilters("?compare=a..b").compare).toBeUndefined();
    expect(passes({ page: "a", person: "b" }, { page: "a", person: "x b" })).toBe(true);
    expect(passes({ page: "a", state: "declined" }, { page: "a", state: "published" })).toBe(false);
    expect(comingNext({ waiting: 1, suggestions: 2, declined: 0 })).toBe(
      "1 accepted change, 2 suggestions",
    );
    expect(pageKey("chapters/Definitions/Example concept.md")).toBe(
      "chapters-definitions-example-concept",
    );
  });

  it("the whole book: Coming next, then every version newest first under months; minor ones on asking", async () => {
    await mount("/history");
    expect(shown()).toEqual([
      "¶ 2: “teh” → “the”",
      "Needs a source",
      "missing word and 1 more",
      "New section",
      "First draft",
    ]);
    expect(document.querySelector(".tb-next summary")!.textContent).toBe(
      "Coming next: 1 accepted change, 1 declined",
    );
    // The book's timeline, not a page's; no chip.
    const tl = [...document.querySelectorAll<HTMLElement>(".tb-tl-box")];
    expect(tl.filter((t) => !t.hidden).map((t) => t.dataset.scope)).toEqual(["*"]);
    expect(document.querySelector(".tb-chip-on")).toBeNull();
    // A row: date · page, summary, people (only Author or Editor badged) · words; no buttons, no radios.
    const row = el("v-chapters-one-2026-10-14")!;
    expect(row.querySelector(".tb-vrow-date")!.textContent).toBe("14 Oct");
    expect(row.querySelector(".tb-vrow-page")!.textContent).toBe("Chapter 1");
    expect(row.querySelector(".tb-vrow-people")!.textContent).toBe("Dee, Ann Author Author");
    expect(row.querySelector(".tb-words")!.textContent).toBe("+3 −1");
    expect(row.querySelector("summary button, summary input")).toBeNull();
    // Minor changes, from the Filter button.
    click(document.querySelector('.tb-rc-filter a[href^="?minor=1"]')!);
    expect(location.search).toBe("?minor=1");
    expect(shown()).toContain("Bold a term");
    expect(document.querySelector(".tb-rc-release")!.textContent).toContain("2026 edition");
  });

  it("?page=: that page's rows and timeline under its chip; ✕ shows the whole book", async () => {
    await mount("/history?page=chapters-two");
    expect(shown()).toEqual(["New section"]);
    expect(document.querySelector(".tb-chip-on")!.textContent).toContain("Chapter 2");
    expect(document.querySelector(".tb-rc")!.classList.contains("tb-rc-paged")).toBe(true);
    const tl = [...document.querySelectorAll<HTMLElement>(".tb-tl-box")];
    expect(tl.filter((t) => !t.hidden).map((t) => t.dataset.scope)).toEqual(["chapters-two"]);
    expect(el("tb-next")!.hidden).toBe(true);
    expect(el("m-2026-10")!.hidden).toBe(true);
    click(document.querySelector(".tb-chip-on .tb-rc-off")!);
    expect(location.search).toBe("");
    expect(shown()).toHaveLength(5);
    // Person and state: said, each with its ✕.
    await mount("/history?page=chapters-one&person=ann-author");
    expect(shown()).toEqual(["missing word and 1 more", "First draft"]);
    expect(document.querySelector(".tb-rc-active")!.textContent).toBe("Showing only: Ann Author✕");
    await mount("/history?state=declined");
    expect(shown()).toEqual(["Needs a source"]);
  });

  it("an anonymous reader's change: the name they gave, from the function (never a hidden one)", async () => {
    const r = (c: string) => c.repeat(40);
    readerNames = { [r("1")]: "Caroline", [r("2")]: "Claude (test)", [r("3")]: "Caz" };
    const page = `<div class="tb-rc" id="tb-rc" data-tb-book-history><section class="tb-rc-month" id="m-2026-01"><ol><li class="tb-vrow" id="v-a-1" data-state="published" data-page="a"><span class="tb-vrow-sum">s</span><span class="tb-vrow-people"><span class="tb-person" data-reader-sha="${r("1")}">a reader</span>, <span class="tb-person" data-reader-sha="${r("2")}">a reader</span>, <span class="tb-person" data-reader-sha="${r("3")}">a reader</span></span></li></ol></section></div>`;
    BUILT.aliases = { caz: "Caroline Laschkolnig" };
    try {
      const asked = await mount("/history", {}, undefined, undefined, page);
      expect(asked.filter((u) => u.includes("shas=")).length).toBe(1);
      // "Caz" merged into "Caroline Laschkolnig" (history.json aliases).
      expect(document.querySelector(".tb-vrow-people")!.textContent).toBe(
        "Caroline, a reader, Caroline Laschkolnig",
      );
    } finally {
      readerNames = {};
      delete BUILT.aliases;
    }
  });

  it("a reader item signed in with a listed author's login shows the author's name", async () => {
    BUILT.logins = { "ann-a": "Ann Author" };
    try {
      await mount("/history", {
        items: [
          {
            kind: "note",
            number: 95,
            url: "https://github.com/o/b/issues/95",
            date: "2026-10-16",
            summary: "Check this date",
            paragraph: 2,
            who: { name: "ann-a", github: "ann-a" },
            files: ["chapters/one.md"],
          },
        ],
      });
      expect(el("issue-95")!.querySelector(".tb-vrow-people")!.textContent).toBe("Ann Author");
    } finally {
      delete BUILT.logins;
    }
  });

  it("the newest 10 rows, then Show n older versions; a link to an older one shows them all", async () => {
    const li = (i: number) =>
      `<li class="tb-vrow" id="v-a-2026-01-${String(i).padStart(2, "0")}" data-state="published" data-page="a"><details class="tb-vrow-d"><summary><span class="tb-vrow-sum">${i}</span></summary><div class="tb-vrow-body"><span id="v-a-old-${i}" class="tb-vrow-alias"></span></div></details></li>`;
    const many = `<div class="tb-rc" id="tb-rc" data-tb-book-history><section class="tb-rc-month" id="m-2026-01"><ol>${Array.from({ length: 13 }, (_, i) => li(13 - i)).join("")}</ol></section></div>`;
    await mount("/history", {}, undefined, undefined, many);
    expect(shown()).toEqual(["13", "12", "11", "10", "9", "8", "7", "6", "5", "4"]);
    const more = document.querySelector<HTMLButtonElement>(".tb-rc-older")!;
    expect(more.textContent).toBe("Show 3 older versions");
    more.click();
    expect(shown()).toHaveLength(13);
    expect(more.hidden).toBe(true);
    // An old address of a day's folded version: shown, its row opened.
    await mount("/history#v-a-old-2", {}, undefined, undefined, many);
    expect(el("v-a-2026-01-02")!.hidden).toBe(false);
    expect(el("v-a-2026-01-02")!.querySelector("details")!.open).toBe(true);
  });

  it("a row opens on its changed paragraphs; one at a time; #v-… opens its row", async () => {
    await mount("/history#v-chapters-one-2026-10-14");
    const row = el("v-chapters-one-2026-10-14")!;
    const d = row.querySelector<HTMLDetailsElement>("details")!;
    expect(d.open).toBe(true);
    expect(row.querySelector(".tb-pd")!.textContent).toBe("¶1One missing word.");
    expect(row.querySelector("a.tb-btn-link")!.getAttribute("href")).toBe(
      "/chapters/one?version=2026-10-14",
    );
    const options = [...row.querySelectorAll("select option")].map((o) => [
      (o as HTMLOptionElement).value,
      o.textContent,
    ]);
    expect(options).toEqual([
      ["", "a version…"],
      ["2026-10-14..2026-10-14-2", "the current text (14 October 2026)"],
      ["2026-08-01..2026-10-14", "1 August 2026"],
    ]);
    const other = el("v-chapters-two-2026-09-20")!.querySelector<HTMLDetailsElement>("details")!;
    other.open = true;
    other.dispatchEvent(new Event("toggle"));
    expect(d.open).toBe(false);
  });

  it("Compare with: the two versions' differences in the row, from the function's texts", async () => {
    const asked = await mount(
      "/history?page=chapters-one&compare=2026-08-01..2026-10-14#v-chapters-one-2026-08-01",
      {},
      undefined,
      { before: "One word.", after: "One missing word." },
    );
    await new Promise((r) => setTimeout(r, 0));
    expect(
      asked.some(
        (u) => u.includes(`sha=${"b".repeat(40)}`) && u.includes(`base=${"a".repeat(40)}`),
      ),
    ).toBe(true);
    const row = el("v-chapters-one-2026-08-01")!;
    expect(row.querySelector(".tb-cmp-head")!.textContent).toBe(
      "Changes between 1 Aug 2026 and 14 Oct 2026",
    );
    expect(row.querySelector(".tb-rd ins")!.textContent).toContain("missing");
    row.querySelector<HTMLButtonElement>(".tb-cmp-back")!.click();
    expect(row.querySelector(".tb-cmp-out")).toBeNull();
    expect(location.search).toBe("?page=chapters-one");
  });

  it("adds open suggestions and what was declined since the build; nobody hidden is named", async () => {
    await mount("/history?state=suggestions", {
      items: [
        {
          kind: "suggestion",
          number: 90,
          url: "https://github.com/o/b/issues/90",
          date: "2026-10-16",
          summary: "Explain the term",
          who: { name: "Reader Q" },
          files: ["chapters/two.md"],
        },
        {
          kind: "note",
          number: 14,
          url: "https://github.com/o/b/issues/14",
          date: "2026-12-18",
          summary: "Note on ¶1: chapters/one.md",
          paragraph: 1,
          who: { name: "Claude (test)" },
          files: ["chapters/one.md"],
        },
        {
          kind: "suggestion",
          number: 15,
          url: "https://github.com/o/b/issues/15",
          date: "2026-12-18",
          summary: "Shorter",
          who: { name: "hidden  tester" },
          files: ["chapters/one.md"],
        },
      ],
      declined: [
        {
          ...BUILT.declined[0],
          comments: [
            ...BUILT.declined[0].comments,
            { id: 2, member: "m-2", name: "Ed", date: "2026-10-14", text: "Fine by me." },
          ],
        },
        {
          kind: "edit",
          number: 93,
          url: "https://github.com/o/b/pull/93",
          date: "2026-10-16",
          proposed: "2026-10-15",
          summary: "Shorter intro",
          who: { name: "Reader S" },
          files: ["chapters/one.md"],
          reason: null,
          decliner: "Alec Gordon",
          comments: [],
        },
      ],
    });
    expect(shown()).toEqual(["Explain the term", "Note on ¶ 1", "Shorter"]);
    const q = el("issue-90")!;
    expect(q.closest("#tb-next")).not.toBeNull();
    expect(q.querySelector(".tb-vrow-page")!.textContent).toBe("Chapter 2");
    expect(q.querySelector(".tb-vrow-people")!.textContent).toBe("Reader Q");
    expect(el("issue-14")!.querySelector(".tb-vrow-people")).toBeNull();
    expect(el("issue-15")!.querySelector(".tb-vrow-people")).toBeNull();
    expect(document.body.textContent).not.toMatch(/Claude|hidden {2}tester/i);
    expect(document.querySelector('.tb-rc-fbody a[href^="?person=reader-q#"]')).not.toBeNull();
    expect(el("issue-81")!.textContent).toContain("Fine by me.");
    expect([...el("pr-93")!.querySelectorAll("button")].map((b) => b.textContent)).toContain(
      "Show changes",
    );
    expect(el("pr-93")!.textContent).toContain("No reason was recorded.");
    const hide = await hiddenTest(BUILT.hidden, ["Hidden Tester"]);
    expect(hide("hidden tester")).toBe(true);
    expect(hide("claude")).toBe(true);
    expect(hide("Reader Q")).toBe(false);
  });
});

describe("the follow link on /history (8a): every link already sent lands on its item", () => {
  const hit = (id: string) => {
    const t = el(id)!;
    expect(t.classList.contains("tb-follow-hit")).toBe(true);
    expect(t.closest("[hidden]")).toBeNull();
    expect(document.activeElement).toBe(t);
    return t;
  };

  it("folded into a published version: the version's row opens on it", async () => {
    await mount("/history#pr-75");
    const t = hit("pr-75");
    expect(t.closest("details")!.open).toBe(true);
    expect(t.textContent).toContain("missing word");
  });

  it("whatever filters the address had, and on /history/ or /history.html", async () => {
    await mount("/history/?state=declined#pr-75");
    hit("pr-75");
    expect(location.search).toBe("");
    await mount("/history.html#issue-81");
    hit("issue-81");
  });

  it("accepted and waiting, declined, or still open: in Coming next, opened", async () => {
    await mount("/history#issue-77");
    expect(hit("issue-77").dataset.state).toBe("waiting");
    expect(el<HTMLDetailsElement>("tb-next")!.open).toBe(true);
    await mount("/history#issue-81");
    expect(hit("issue-81").textContent).toContain("We cite it in chapter 2.");
    await mount("/history#issue-90", {
      items: [
        {
          kind: "note",
          number: 90,
          url: "https://github.com/o/b/issues/90",
          date: "2026-10-16",
          summary: "Needs a date",
          who: { name: "Reader Q" },
          paragraph: 2,
        },
      ],
    });
    expect(hit("issue-90").dataset.state).toBe("suggestions");
  });

  it("one the build hasn't drawn yet: asked for on its own, said as it is now", async () => {
    const asked = await mount(
      "/history#pr-91",
      {},
      {
        number: 91,
        kind: "edit",
        url: "https://github.com/o/b/pull/91",
        summary: "A better word",
        state: "closed",
        merged: true,
        created: "2026-10-15T09:00:00Z",
        closed: "2026-10-16T09:00:00Z",
        who: { name: "Reader T" },
        files: ["chapters/one.md"],
      },
    );
    expect(asked.some((u) => u.includes("mode=item") && u.includes("number=91"))).toBe(true);
    const t = hit("pr-91");
    expect(t.dataset.state).toBe("waiting");
    expect(t.textContent).toContain(
      "The authors accepted this. It shows as published once the book is next published.",
    );

    await mount(
      "/history#issue-92",
      {},
      {
        number: 92,
        kind: "suggestion",
        url: "https://github.com/o/b/issues/92",
        summary: "Spelling",
        state: "closed",
        reason: "not_planned",
        created: "2026-10-15T09:00:00Z",
        closed: "2026-10-16T09:00:00Z",
        who: null,
      },
    );
    expect(hit("issue-92").textContent).toContain("The authors declined this.");
  });

  it("an answer for some other item is never drawn", async () => {
    await mount(
      "/history#issue-94",
      {},
      {
        number: 5,
        kind: "suggestion",
        url: "x",
        summary: "s",
        state: "open",
        created: "2026-10-01",
      },
    );
    expect(el("issue-94")).toBeNull();
  });
});
