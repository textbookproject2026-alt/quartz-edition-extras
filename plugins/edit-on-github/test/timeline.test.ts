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
  openRole,
  peopleOf,
  readBookHistory,
  readDeclined,
  releaseLabel,
  summaryOf,
  versionHref,
} from "../src/components/scripts/timeline";
import type { Change, OpenItem, Version } from "../src/components/scripts/timeline";
import { mountBookHistory, passes, readFilters } from "../src/components/scripts/book-history";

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
    expect(summaryOf(v([]))).toBe("First published");
    expect(summaryOf(v([], "x"))).toBe("Text changed");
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
    expect(openKind({ kind: "note", paragraph: 4 })).toBe("Note on ¶4");
    expect(openKind({ kind: "edit" })).toBe("Proposed edit");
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

/** The built /history page, with the script on it, the function answering as given. */
const mount = async (
  url: string,
  api: { items?: OpenItem[]; declined?: unknown[] } = {},
  item?: unknown,
) => {
  document.body.innerHTML = `<article>${PAGE}</article>`;
  window.history.replaceState(null, "", url);
  const asked: string[] = [];
  const real = globalThis.fetch;
  globalThis.fetch = (async (u: string) => {
    asked.push(String(u));
    const body = String(u).includes("mode=item")
      ? item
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
const shown = () =>
  [...document.querySelectorAll<HTMLElement>(".tb-vrow")]
    .filter((r) => !r.hidden && !r.closest("[hidden]"))
    .map((r) => r.querySelector(".tb-vrow-sum")?.textContent);
const el = (id: string) => document.getElementById(id);

describe("the book's /history page", () => {
  it("reads its filters from the address, and they combine", () => {
    expect(readFilters("?page=chapters-one&person=ann-author&minor=1&state=<x>")).toEqual({
      page: "chapters-one",
      person: "ann-author",
      minor: true,
    });
    expect(passes({ page: "a", person: "b" }, { page: "a", person: "x b" })).toBe(true);
    expect(passes({ page: "a", state: "declined" }, { page: "a", state: "published" })).toBe(false);
  });

  it("everything, newest first, minor changes hidden until asked for", async () => {
    await mount("/history");
    expect(shown()).toEqual([
      "A reader's suggestion, accepted",
      "missing word",
      "Needs a source",
      "New section",
      "First draft",
    ]);
    // The minor version is there, behind the checkbox.
    const minor = document.querySelector<HTMLElement>(".tb-vrow[data-minor]")!;
    expect(minor.hidden).toBe(true);
    const box = document.querySelector<HTMLInputElement>("#tb-rc-minor")!;
    box.checked = true;
    box.dispatchEvent(new Event("change"));
    expect(minor.hidden).toBe(false);
    expect(location.search).toBe("?minor=1");
    // A row: page, people with roles, summary, words, Changes on the page itself.
    const row = el("pr-75")!.closest(".tb-vrow")!;
    expect(row.querySelector(".tb-vrow-page")!.getAttribute("href")).toBe("/chapters/one");
    expect(row.querySelector(".tb-vrow-people")!.textContent).toBe(
      "Dee Contributor, Ann Author Author",
    );
    expect(row.querySelector(".tb-words")!.textContent).toBe("+3 / −1 words");
    expect(row.querySelector(".tb-vrow-act a")!.getAttribute("href")).toBe(
      "/chapters/one?changes=2026-10-14",
    );
    expect(row.querySelector(".tb-vrow-more summary")!.textContent).toBe("+1 more");
    expect(document.querySelector(".tb-rc-release")!.textContent).toContain(
      "2026 edition · 1 September 2026",
    );
  });

  it("page, person, state and month filters: from the address, combined, cleared", async () => {
    await mount("/history?page=chapters-one&person=ann-author");
    expect(shown()).toEqual(["missing word", "First draft"]);
    const active = document.querySelector(".tb-rc-active")!;
    expect(active.textContent).toMatch(
      /^Showing only: Chapter 1 × · Ann Author × · Show everything$/,
    );
    // A month on the activity bar adds to what is on, and the address keeps it.
    document
      .querySelector<HTMLAnchorElement>('.tb-activity-month[href^="?month=2026-08"]')!
      .dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 }));
    expect(new URLSearchParams(location.search).get("month")).toBe("2026-08");
    expect(location.hash).toBe("");
    expect(shown()).toEqual(["First draft"]);
    expect(el("m-2026-10")!.hidden).toBe(true);
    // Show everything.
    [...active.querySelectorAll("a")].at(-1)!.click();
    expect(location.search).toBe("");
    expect(shown()).toHaveLength(5);

    await mount("/history?state=declined");
    expect(shown()).toEqual(["Needs a source"]);
    await mount("/history?state=waiting");
    expect(shown()).toEqual(["A reader's suggestion, accepted"]);
  });

  it("adds open suggestions and what was declined since the build; a declined edit can show its change", async () => {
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
    expect(shown()).toEqual(["Explain the term"]);
    const q = el("issue-90")!;
    expect(q.closest(".tb-rc-day")!.querySelector("h3")!.textContent).toBe("16 October 2026");
    expect(q.querySelector(".tb-vrow-page")!.textContent).toBe("Chapter 2");
    // The Person filter knows the new name.
    expect(document.querySelector('.tb-rc-f a[href^="?person=reader-q#"]')).not.toBeNull();
    expect(el("issue-81")!.textContent).toContain("Fine by me.");
    expect([...el("pr-93")!.querySelectorAll("button")].map((b) => b.textContent)).toContain(
      "Show changes",
    );
    expect(el("pr-93")!.textContent).toContain("No reason was recorded.");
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

  it("folded into a published version: the version's changes open on it", async () => {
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

  it("accepted and waiting, declined, or still open", async () => {
    await mount("/history#issue-77");
    expect(hit("issue-77").dataset.state).toBe("waiting");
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
