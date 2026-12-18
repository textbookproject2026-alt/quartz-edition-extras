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
  peopleOf,
  readBookHistory,
  readDeclined,
  releaseLabel,
  summaryOf,
  versionHref,
} from "../src/components/scripts/timeline";
import type { Change, OpenItem, Version } from "../src/components/scripts/timeline";
import { mountBookHistory, oldTarget } from "../src/components/scripts/book-history";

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

const el = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T | null;

/** The built /history page at `url`; returns where the script sent the reader (location.replace). */
const mount = (url: string, html = PAGE) => {
  document.body.innerHTML = `<article>${html}</article>`;
  window.history.replaceState(null, "", url);
  const sent: string[] = [];
  const real = window.location.replace;
  Object.defineProperty(window.location, "replace", {
    configurable: true,
    value: (u: string) => sent.push(u),
  });
  try {
    mountBookHistory(document.querySelector<HTMLElement>("[data-tb-book-history]")!);
  } finally {
    Object.defineProperty(window.location, "replace", { configurable: true, value: real });
  }
  return sent;
};

describe("the book's /history page (History v3): one grid, every square a link", () => {
  it("rows are pages, columns months, squares link to the page as it was; no list, no counts", () => {
    mount("/history");
    const rows = [...document.querySelectorAll<HTMLElement>(".tb-hg-row")].map(
      (r) => r.dataset.key,
    );
    expect(rows).toEqual(["chapters-one", "chapters-two"]);
    const months = [...document.querySelectorAll(".tb-hg-mon")].map((m) => m.textContent);
    expect(months).toEqual(["Aug", "Sept", "Oct"]);
    const one = [...document.querySelectorAll('[data-key="chapters-one"] td')];
    expect(one.map((c) => c.querySelector("a")?.getAttribute("href") ?? "")).toEqual([
      "/chapters/one/v/2026-08-01",
      "",
      "/chapters/one/v/2026-10-14-2",
    ]);
    expect(document.querySelector(".tb-hg-reltag")!.textContent).toBe("2026 edition");
    expect(document.body.innerHTML).not.toMatch(/tb-vrow|tb-words|tb-next|tb-role/);
  });

  it("an old address goes where it leads now: ?page=, a v2 row, a follow link (published, waiting, declined, unknown)", () => {
    expect(mount("/history?page=chapters-two")).toEqual([
      `${location.origin}/chapters/two/v/latest`,
    ]);
    // A version folded into its day: the day's page.
    expect(mount("/history#v-chapters-one-2026-10-14")).toEqual([
      `${location.origin}/chapters/one/v/2026-10-14-2`,
    ]);
    // Published: the version it went live in, at its paragraph.
    expect(mount("/history#pr-75")).toEqual([`${location.origin}/chapters/one/v/2026-10-14-2#p1`]);
    // Accepted and waiting, or declined: its own page on GitHub, where the authors answer.
    expect(mount("/history#issue-77")).toEqual(["https://github.com/o/b/issues/77"]);
    expect(mount("/history#issue-81")).toEqual(["https://github.com/o/b/issues/81"]);
    // One the build never saw (sent since): GitHub too.
    expect(mount("/history#pr-912")).toEqual(["https://github.com/o/b/pull/912"]);
    // On /history/ and /history.html alike; nothing else moves.
    expect(mount("/history.html#pr-75")).toHaveLength(1);
    expect(mount("/history")).toEqual([]);
    expect(mount("/history?page=nope")).toEqual([]);
    expect(mount("/history#somewhere")).toEqual([]);
  });

  it("with no script, each old address is a note the fragment shows, with its link", () => {
    mount("/history");
    const note = el("pr-75")!;
    expect(note.classList.contains("tb-hg-go")).toBe(true);
    expect(note.querySelector("a")!.getAttribute("href")).toBe("/chapters/one/v/2026-10-14-2#p1");
    expect(note.textContent).toContain("Published on 14 Oct 2026 in Chapter 1.");
  });

  it("oldTarget alone: a ?page= with no such row, a malformed hash", () => {
    mount("/history");
    expect(oldTarget(document, "?page=chapters-one", "")).toBe(
      `${location.origin}/chapters/one/v/latest`,
    );
    expect(oldTarget(document, "?page=<x>", "")).toBeNull();
    expect(oldTarget(document, "", "#pr-")).toBeNull();
  });
});
