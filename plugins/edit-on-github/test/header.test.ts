/* eslint-disable no-restricted-syntax -- test pages are closed after each test */
// The header (batches 2+3): A sticky header, C Appearance, D Contribute,
// E the explainer, F the ⋯ menu. B (the sidebar's width) is edition-integrations'.
import { afterEach, describe, expect, it } from "vitest";
import { Window } from "happy-dom";
import { renderToString } from "preact-render-to-string";
import type { QuartzComponentProps } from "@quartz-community/types";
import EditOnGitHub, { SUBTITLES, folderName, rootOf } from "../src/components/EditOnGitHub";
import {
  apa,
  apaName,
  attribution,
  bibtex,
  citeKey,
  creditNames,
  cslJson,
  plain,
  ris,
  scoped,
  splitAuthors,
} from "../src/components/scripts/cite";
import type { CiteData } from "../src/components/scripts/cite";
import { roleBadge } from "../src/components/scripts/roles";

const script = EditOnGitHub({}).afterDOMLoaded as string;
const ENDPOINT = "https://fn.example/api/suggest-edit";
const SHA = "c".repeat(40);
const BOOK = {
  repo: "o/r",
  contentDir: "",
  suggestEndpoint: ENDPOINT,
  sourceCommit: SHA,
  authors: "Brandon Sommer, Caroline Laschkolnig",
  licence: "CC-BY-SA-4.0",
};

const render = (
  opts: Record<string, unknown> = BOOK,
  relativePath = "chapters/chapter-03.md",
  frontmatter: Record<string, unknown> = { title: "Introduction" },
) =>
  renderToString(
    EditOnGitHub(opts)({
      fileData: {
        relativePath,
        filePath: "book/" + relativePath,
        slug: relativePath.replace(/\.md$/, ""),
        frontmatter,
      },
      cfg: { pageTitle: "Ontology for Social Research" },
    } as unknown as QuartzComponentProps) as never,
  );

type Page = Window & { eval: (code: string) => unknown; calls: unknown[][]; [k: string]: unknown };
const opened: Page[] = [];
afterEach(async () => {
  while (opened.length) await opened.pop()!.happyDOM.close();
});

/** A page with the header, Quartz's search and backlinks, optional prefs/annotations stubs. */
const page = (
  html = render(),
  {
    prefs = true,
    explained = false,
    backlinks = 1,
    storage = true,
    popover = false,
    quartzBar = false,
  } = {},
) => {
  const w = new Window({ url: "https://book.example.org/chapters/chapter-03" }) as unknown as Page;
  if (!storage)
    Object.defineProperty(w, "localStorage", {
      get: () => {
        throw new Error("denied");
      },
    });
  else if (explained) w.localStorage.setItem("tb-contribute-explained", "1");
  const links = Array.from(
    { length: backlinks },
    (_, i) => `<li><a class="internal" href="x${i}">X${i}</a></li>`,
  ).join("");
  w.document.write(
    `<html><head></head><body><div class="left sidebar"><div class="search"><button class="search-button"></button></div>` +
      (quartzBar
        ? `<button class="readermode"></button><div class="explorer collapsed"><button class="mobile-explorer"></button><div id="explorer-0" class="explorer-content"></div></div>`
        : "") +
      `</div>` +
      `${html}<article><p data-pnum="1" id="p1">One.</p></article>` +
      `<div class="backlinks"><h3>Backlinks</h3><ul>${links || "<li>No backlinks found</li>"}</ul></div></body></html>`,
  );
  w.calls = [];
  w.eval("window.tbTrack = function () { window.calls.push([].slice.call(arguments)) }");
  if (prefs)
    w.eval(`
      window.prefSets = []
      window.tbPrefs = { v: { text: "standard", width: "standard", theme: "auto", numbers: "on", annotations: "on" },
        get: function (n) { return this.v[n] }, set: function (n, x) { this.v[n] = x; window.prefSets.push([n, x]) } }
      window.annoCalls = []
      window.tbAnnotations = {
        open: function () { window.annoCalls.push("open"); return Promise.resolve(true) },
        close: function () { window.annoCalls.push("close") },
        enable: function () { window.annoCalls.push("enable") },
        disable: function () { window.annoCalls.push("disable"); return { reload: true } },
      }`);
  // happy-dom has no Popover API: a stand-in that records the top layer.
  if (popover)
    w.eval(`window.topLayer = []
      HTMLElement.prototype.showPopover = function () { window.topLayer.push(this) }
      HTMLElement.prototype.hidePopover = function () { window.topLayer.splice(window.topLayer.indexOf(this), 1) }`);
  // Quartz's explorer and reader-mode scripts, as far as the header relies on them.
  if (quartzBar)
    w.eval(`document.querySelector(".mobile-explorer").addEventListener("click", function () {
        document.querySelector(".explorer").classList.toggle("collapsed") })
      document.querySelector(".readermode").addEventListener("click", function () {
        var on = document.documentElement.getAttribute("reader-mode") === "on"
        document.documentElement.setAttribute("reader-mode", on ? "off" : "on")
        document.dispatchEvent(new CustomEvent("readermodechange")) })`);
  w.eval(script);
  w.document.dispatchEvent(new w.CustomEvent("nav"));
  opened.push(w);
  return w;
};
const $ = <T extends Element = HTMLElement>(w: Page, sel: string) =>
  w.document.querySelector(sel) as unknown as T;
const key = (w: Page, k: string, target?: Element) => {
  const e = new w.KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true });
  ((target ?? w.document.activeElement ?? w.document.body) as unknown as EventTarget).dispatchEvent(
    e as never,
  );
};
const tick = (ms = 20) => new Promise((r) => setTimeout(r, ms));
const items = (w: Page, menu: string) =>
  Array.from(w.document.querySelectorAll(`${menu} [role="menuitem"]`)).filter(
    (el) => !(el as unknown as HTMLElement).hidden,
  ) as unknown as HTMLElement[];

describe("A. the sticky header", () => {
  it("has the book's title and the page's place on the left, and the five controls on the right", () => {
    const w = page(undefined, { explained: true });
    expect($(w, ".tb-hdr-title").textContent).toBe("Ontology for Social Research");
    expect($(w, ".tb-hdr-title").getAttribute("href")).toBe("../");
    expect($(w, ".tb-hdr-crumbs a").textContent).toBe("Chapters");
    expect($(w, ".tb-hdr-crumbs a").getAttribute("href")).toBe("../chapters/");
    const shown = Array.from(
      w.document.querySelectorAll(
        ".tb-hdr-actions > .tb-hdr-btn, .tb-hdr-actions > .tb-hdr-wrap > .tb-hdr-btn",
      ),
    )
      .filter((b) => !(b as unknown as HTMLElement).hidden)
      .map((b) => b.querySelector(".tb-hdr-label")!.textContent);
    expect(shown).toEqual(["Search", "Contribute ▾", "Annotate", "Appearance", "More"]);
  });

  it("is sticky, keeps Quartz's overlays above it, and shows only icons on a phone", () => {
    const css = EditOnGitHub({}).css as string;
    expect(css).toMatch(/\.tb-header \{\s*position: sticky;\s*top: 0;\s*z-index: 2;/);
    expect(css).toContain(".center > .page-header > .popover-hint { display: contents; }");
    expect(css).toContain(".page > #quartz-body > .sidebar.right { z-index: 1; }");
    expect(css).toMatch(
      /\.sidebar:has\(\.search-container\.active, \.global-graph-outer\.active\),\s*html\.mobile-no-scroll [^{]*\{ z-index: 3; \}/,
    );
    expect(css).toMatch(
      /@media \(max-width: 800px\) \{[^}]*\.sidebar\.right \{ position: relative; \}/,
    );
    // Icons only when the header itself is narrow: a phone, or beside the open sidebar.
    expect(css).toContain("container: tb-header / inline-size;");
    const narrow = css.slice(css.indexOf("@container tb-header (max-width: 640px)"));
    expect(narrow).toMatch(/\.tb-hdr-label \{[^}]*clip-path: inset\(50%\)/);
    expect(css).toMatch(
      /@media print \{ \.tb-header, \.tb-dialog \{ display: none !important; \} \}/,
    );
  });

  it("has Quartz's explorer menu and reader mode as its own buttons, pressing Quartz's", async () => {
    const w = page(undefined, { explained: true, quartzBar: true });
    const menu = $<HTMLButtonElement>(w, "[data-tb-menu]");
    const quartzMenu = $<HTMLButtonElement>(w, ".mobile-explorer");
    expect(menu.hidden).toBe(false);
    expect(menu.getAttribute("aria-controls")).toBe("explorer-0");
    expect(quartzMenu.tabIndex).toBe(-1);
    menu.click();
    await tick();
    expect($(w, ".explorer").classList.contains("collapsed")).toBe(false);
    // Close, in the same place: the drawer opens below the header.
    expect(menu.getAttribute("aria-expanded")).toBe("true");
    expect(menu.classList.contains("tb-closes")).toBe(true);
    expect(menu.querySelector(".tb-hdr-label")!.textContent).toBe("Close menu");
    expect(quartzMenu.tabIndex).toBe(-1);
    menu.click();
    await tick();
    expect(menu.getAttribute("aria-expanded")).toBe("false");
    expect(menu.querySelector(".tb-hdr-label")!.textContent).toBe("Menu");
    const reader = $<HTMLButtonElement>(w, "[data-tb-reader]");
    expect(reader.hidden).toBe(false);
    reader.click();
    expect(w.document.documentElement.getAttribute("reader-mode")).toBe("on");
    expect(reader.getAttribute("aria-pressed")).toBe("true");
  });

  it("without Quartz's explorer or reader mode, has neither button", () => {
    const w = page(undefined, { explained: true });
    expect($(w, "[data-tb-menu]").hidden).toBe(true);
    expect($(w, "[data-tb-reader]").hidden).toBe(true);
    expect($(w, "[data-tb-reader-item]").hidden).toBe(true);
  });

  it("Search opens Quartz's own search, and stays hidden where there is none", () => {
    const w = page(undefined, { explained: true });
    let opened = 0;
    $<HTMLButtonElement>(w, ".search .search-button").addEventListener("click", () => opened++);
    $<HTMLButtonElement>(w, "[data-tb-search]").click();
    expect(opened).toBe(1);
    expect($(w, "[data-tb-search]").getAttribute("aria-keyshortcuts")).toContain("Control+K");

    const bare = new Window({ url: "https://book.example.org/x" }) as unknown as Page;
    bare.document.write(`<html><body>${render()}</body></html>`);
    bare.eval(script);
    bare.document.dispatchEvent(new bare.CustomEvent("nav"));
    expect($<HTMLButtonElement>(bare, "[data-tb-search]").hidden).toBe(true);
    void bare.happyDOM.close();
  });

  it("never clips: goes to icons whenever its contents are wider than it, and back when they fit", async () => {
    const w = page(undefined, { explained: true });
    const header = $(w, ".tb-header");
    let content = 900;
    Object.defineProperty(header, "scrollWidth", {
      get: () => (header.classList.contains("tb-hdr-icons") ? 500 : content),
    });
    Object.defineProperty(header, "clientWidth", { get: () => 600 });
    w.dispatchEvent(new w.Event("resize"));
    await tick(40);
    expect(header.classList.contains("tb-hdr-icons")).toBe(true);
    content = 580; // the labels fit again
    w.dispatchEvent(new w.Event("resize"));
    await tick(40);
    expect(header.classList.contains("tb-hdr-icons")).toBe(false);
    const css = EditOnGitHub({}).css as string;
    expect(css).toMatch(/\.tb-header\.tb-hdr-icons \.tb-hdr-label \{[^}]*clip-path: inset\(50%\)/);
    expect(css).toMatch(/\.tb-hdr-crumbs \{[^}]*min-width: 0; overflow: hidden;/);
  });

  it("names folders as a reader would, and finds the root from any depth", () => {
    expect(folderName("further-reading")).toBe("Further reading");
    expect(rootOf("index")).toBe("./");
    expect(rootOf("a/b/c")).toBe("../../");
  });
});

describe("C. Appearance", () => {
  it("opens from the keyboard on the current choice, changes a setting, and Escape gives focus back", () => {
    const w = page(undefined, { explained: true });
    const aa = $<HTMLButtonElement>(w, "[data-tb-appearance]");
    aa.focus();
    aa.click();
    expect(aa.getAttribute("aria-expanded")).toBe("true");
    const legends = Array.from(w.document.querySelectorAll("#tb-appearance legend")).map(
      (l) => l.textContent,
    );
    expect(legends).toEqual([
      "Text size",
      "Width",
      "Theme",
      "Paragraph numbers",
      "Public annotations",
    ]);
    expect((w.document.activeElement as unknown as HTMLInputElement).value).toBe("standard");
    const large = $<HTMLInputElement>(w, 'input[name="tb-pref-text"][value="large"]');
    large.checked = true;
    large.dispatchEvent(new w.Event("change") as never);
    const off = $<HTMLInputElement>(w, 'input[name="tb-pref-numbers"][value="off"]');
    off.checked = true;
    off.dispatchEvent(new w.Event("change") as never);
    expect(w.prefSets).toEqual([
      ["text", "large"],
      ["numbers", "off"],
    ]);
    expect(w.calls).toContainEqual(["paragraph_numbers_toggled", { to: "off" }]);
    key(w, "Escape", large as unknown as Element);
    expect($(w, "#tb-appearance").hidden).toBe(true);
    expect(aa.getAttribute("aria-expanded")).toBe("false");
    expect(w.document.activeElement).toBe(aa);
  });

  it("opens in the top layer where there is one, placed under its button, and leaves it on close", () => {
    const w = page(undefined, { explained: true, popover: true });
    const aa = $<HTMLButtonElement>(w, "[data-tb-appearance]");
    const panel = $(w, "#tb-appearance");
    aa.click();
    expect(panel.getAttribute("popover")).toBe("manual");
    expect(w.topLayer).toEqual([panel]);
    expect(panel.style.top).toMatch(/px$/);
    $<HTMLButtonElement>(w, "[data-tb-more]").click();
    expect(w.topLayer).toEqual([$(w, "#tb-more-menu")]);
    key(w, "Escape", $(w, "#tb-more-menu"));
    expect(w.topLayer).toEqual([]);
    expect($(w, "#tb-more-menu").hidden).toBe(true);
  });

  it("annotations off mid-page says a reload finishes it, and offers one", () => {
    const w = page(undefined, { explained: true });
    $<HTMLButtonElement>(w, "[data-tb-appearance]").click();
    const off = $<HTMLInputElement>(w, 'input[name="tb-pref-annotations"][value="off"]');
    off.checked = true;
    off.dispatchEvent(new w.Event("change") as never);
    expect(w.annoCalls).toEqual(["disable"]);
    const note = $(w, "#tb-appearance .tb-panel-note");
    expect(note.textContent).toContain("goes away when the page reloads");
    expect(note.querySelector("button")!.textContent).toBe("Reload");
  });

  it("stays hidden without edition-integrations' settings", () => {
    const w = page(undefined, { prefs: false, explained: true });
    expect($<HTMLButtonElement>(w, "[data-tb-appearance]").hidden).toBe(true);
    expect($<HTMLButtonElement>(w, "[data-tb-annotate]").hidden).toBe(true);
  });
});

describe("D. Contribute", () => {
  it("has the four routes, each with its one-line subtitle, in order", () => {
    const w = page(undefined, { explained: true });
    const list = items(w, "#tb-contribute-menu").map((i) => [
      i.querySelector(".tb-mi-t")!.textContent,
      i.querySelector(".tb-mi-s")!.textContent,
    ]);
    expect(list).toEqual([
      ["Edit this page", "GitHub sign-in · reviewed before it's published"],
      [
        "Note to the authors",
        "No account · goes to the authors as a GitHub issue, visible on the book's repository, not on this page",
      ],
      ["Public comment", "Hypothes.is account · anyone reading the book can see it"],
      ["How contributing works", SUBTITLES.explain],
    ]);
  });

  it("an edition without an endpoint keeps its fallback in place of Edit and Note", () => {
    const html = render({ repo: "o/r" });
    expect(html).toContain(">Edit on GitHub ↗</span>");
    expect(html).not.toContain("tb-suggest-btn");
    expect(html).not.toContain("data-edit-endpoint");
  });

  it("is a menu by keyboard: arrows move, Escape closes it and gives focus back", () => {
    const w = page(undefined, { explained: true });
    const btn = $<HTMLButtonElement>(w, "[data-tb-contribute]");
    expect(btn.getAttribute("aria-haspopup")).toBe("menu");
    btn.focus();
    btn.click();
    expect(btn.getAttribute("aria-expanded")).toBe("true");
    const list = items(w, "#tb-contribute-menu");
    expect(w.document.activeElement).toBe(list[0]);
    key(w, "ArrowDown");
    expect(w.document.activeElement).toBe(list[1]);
    key(w, "ArrowUp");
    key(w, "ArrowUp");
    expect(w.document.activeElement).toBe(list.at(-1));
    key(w, "Escape");
    expect($(w, "#tb-contribute-menu").hidden).toBe(true);
    expect(w.document.activeElement).toBe(btn);
  });

  it("as Close on a narrow screen, a tap closes the sidebar even when the client closed it on the press", async () => {
    const w = page(undefined, { explained: true });
    w.eval("window.matchMedia = function () { return { matches: true } }");
    const root = w.document.documentElement;
    const annotate = $<HTMLButtonElement>(w, "[data-tb-annotate]");
    root.classList.add("tb-hypothesis-expanded");
    w.document.dispatchEvent(new w.CustomEvent("tb-hypothesis-layout") as never);
    expect(annotate.classList.contains("tb-closes")).toBe(true);
    expect(annotate.querySelector(".tb-hdr-label")!.textContent).toBe("Close annotations");
    // Hypothes.is closes its sidebar on any press in the page, before the click.
    annotate.dispatchEvent(new w.Event("pointerdown", { bubbles: true }) as never);
    root.classList.remove("tb-hypothesis-expanded");
    w.document.dispatchEvent(new w.CustomEvent("tb-hypothesis-layout") as never);
    annotate.click();
    await tick();
    expect(w.annoCalls).toEqual(["close"]);
    // Closed, the next tap opens it.
    annotate.dispatchEvent(new w.Event("pointerdown", { bubbles: true }) as never);
    annotate.click();
    await tick();
    expect(w.annoCalls).toContain("open");
  });

  it("Public comment opens the annotation sidebar", async () => {
    const w = page(undefined, { explained: true });
    $<HTMLButtonElement>(w, "[data-tb-comment]").click();
    await tick();
    expect(w.annoCalls).toEqual(["open"]);
  });
});

describe("E. the explainer", () => {
  it("isn't shown on page load; the first Contribute shows it, then never again", () => {
    const w = page();
    expect($(w, "dialog.tb-dialog")).toBeNull();
    const btn = $<HTMLButtonElement>(w, "[data-tb-contribute]");
    btn.click();
    const d = $(w, "dialog.tb-dialog");
    expect(d.getAttribute("aria-label")).toBe("How contributing works");
    expect($(w, "#tb-contribute-menu").hidden).toBe(true);
    const text = d.textContent!;
    for (const route of ["Edit this page", "Note to the authors", "Public comment"])
      expect(text).toContain(route);
    expect(text).toContain("Who sees it");
    const hrefs = Array.from(d.querySelectorAll("a")).map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual([
      "https://github.com/signup",
      "https://hypothes.is/signup",
      "https://hypothes.is/logout",
      "../how-to-comment",
    ]);
    // Continue carries on to the menu.
    const go = Array.from(d.querySelectorAll("button")).find(
      (b) => b.textContent === "Continue to Contribute",
    )!;
    go.click();
    expect($(w, "dialog.tb-dialog")).toBeNull();
    expect($(w, "#tb-contribute-menu").hidden).toBe(false);
    expect(w.localStorage.getItem("tb-contribute-explained")).toBe("1");
    key(w, "Escape");
    btn.click();
    expect($(w, "dialog.tb-dialog")).toBeNull();
    expect($(w, "#tb-contribute-menu").hidden).toBe(false);
  });

  it("comes first for a pencil and for Annotate too, and How contributing works reopens it", async () => {
    const w = page(render({ ...BOOK, editor: true }));
    $<HTMLButtonElement>(w, "[data-tb-annotate]").click();
    const go = Array.from(w.document.querySelectorAll("dialog.tb-dialog button")).find((b) =>
      b.textContent!.startsWith("Continue"),
    )!;
    expect(go.textContent).toBe("Continue: open annotations");
    go.click();
    await tick();
    expect(w.annoCalls).toEqual(["open"]);
    $<HTMLButtonElement>(w, "[data-tb-explain]").click();
    const again = $(w, "dialog.tb-dialog");
    expect(Array.from(again.querySelectorAll("button")).map((b) => b.textContent)).toEqual([
      "×",
      "Close",
    ]);
  });

  it("a book without the public layer: margin comments in groups, or none without a client", () => {
    const routes = (w: Page) => {
      $<HTMLButtonElement>(w, "[data-tb-explain]").click();
      const d = $(w, "dialog.tb-dialog");
      return {
        titles: [...d.querySelectorAll("h3")].map((h) => h.textContent),
        text: d.textContent!,
      };
    };
    const groups = page(undefined, { explained: true });
    groups.eval("window.tbAnnotations.groupsOnly = true");
    groups.document.dispatchEvent(new groups.CustomEvent("nav"));
    const g = routes(groups);
    expect(g.titles).toEqual(["Edit this page", "Note to the authors", "Comment in the margin"]);
    expect(g.text).toContain("Public comments are switched off on this book.");
    const sw = [...groups.document.querySelectorAll("dialog.tb-dialog a")].find(
      (a) => a.textContent === "Switch account ↗",
    );
    expect(sw?.getAttribute("href")).toBe("https://hypothes.is/logout");
    expect(g.text).not.toContain("Anyone on the internet");
    const none = page(undefined, { explained: true, prefs: false });
    expect(routes(none).titles).toEqual(["Edit this page", "Note to the authors"]);
    // An edition without comments: one way, said in the singular.
    const one = page(render({ repo: "o/r" }), { explained: true, prefs: false });
    $<HTMLButtonElement>(one, "[data-tb-explain]").click();
    expect($(one, "dialog.tb-dialog p").textContent).toBe(
      "There is one way to help with this edition: suggest a change on GitHub. Below: who sees what you write, and which account you need.",
    );
    expect(
      items(none, "#tb-contribute-menu").map((i) => i.querySelector(".tb-mi-t")!.textContent),
    ).not.toContain("Public comment");
  });

  it("every variant's opening sentence: books and editions, comments off, in groups and public", () => {
    const intro = (html: string, comments: "off" | "groups" | "public") => {
      const w = page(html, { explained: true, prefs: comments !== "off" });
      if (comments === "groups") w.eval("window.tbAnnotations.groupsOnly = true");
      $<HTMLButtonElement>(w, "[data-tb-explain]").click();
      const d = $(w, "dialog.tb-dialog");
      return [
        d.querySelector("p")!.textContent,
        [...d.querySelectorAll("h3")].map((h) => h.textContent),
      ];
    };
    const differ = "They differ in who sees what you write, and in which account you need.";
    const book = render({ ...BOOK, editor: true });
    const edition = render({ repo: "o/r" });
    expect(intro(book, "off")).toEqual([
      `There are two ways to help with this book. ${differ}`,
      ["Edit this page", "Note to the authors"],
    ]);
    expect(intro(book, "groups")).toEqual([
      `There are three ways to help with this book. ${differ}`,
      ["Edit this page", "Note to the authors", "Comment in the margin"],
    ]);
    expect(intro(book, "public")).toEqual([
      `There are three ways to help with this book. ${differ}`,
      ["Edit this page", "Note to the authors", "Public comment"],
    ]);
    expect(intro(edition, "off")).toEqual([
      "There is one way to help with this edition: suggest a change on GitHub. Below: who sees what you write, and which account you need.",
      ["Edit on GitHub"],
    ]);
    expect(intro(edition, "groups")).toEqual([
      `There are two ways to help with this edition. ${differ}`,
      ["Edit on GitHub", "Comment in the margin"],
    ]);
    expect(intro(edition, "public")).toEqual([
      `There are two ways to help with this edition. ${differ}`,
      ["Edit on GitHub", "Public comment"],
    ]);
  });

  it("a book waiting for its class group: Comment in the margin is in Contribute, greyed out, and does nothing", () => {
    const w = new Window({
      url: "https://book.example.org/chapters/chapter-03",
    }) as unknown as Page;
    w.localStorage.setItem("tb-contribute-explained", "1");
    w.document.write(
      `<html><head></head><body>${render()}<article><p data-pnum="1">One.</p></article></body></html>`,
    );
    w.calls = [];
    w.eval("window.tbTrack = function () {}; window.tbCommentsComing = true");
    w.eval(script);
    w.document.dispatchEvent(new w.CustomEvent("nav"));
    opened.push(w);
    const comment = $<HTMLButtonElement>(w, "[data-tb-comment]");
    expect(comment.hidden).toBe(false);
    expect(comment.getAttribute("aria-disabled")).toBe("true");
    expect(comment.querySelector(".tb-mi-t")!.textContent).toBe("Comment in the margin");
    expect(comment.querySelector(".tb-mi-s")!.textContent).toBe("Coming soon for classes");
    // Without the flag (an edition-integrations-less page), nothing is offered.
    const bare = page(undefined, { explained: true, prefs: false });
    expect($<HTMLButtonElement>(bare, "[data-tb-comment]").hidden).toBe(true);
  });

  it("says what this site has: a book's three routes, an edition's two, and the note's real masking", () => {
    const routes = (w: Page) => {
      $<HTMLButtonElement>(w, "[data-tb-explain]").click();
      const d = $(w, "dialog.tb-dialog");
      return {
        intro: d.querySelector("p")!.textContent,
        titles: [...d.querySelectorAll("h3")].map((h) => h.textContent),
        text: d.textContent!,
      };
    };
    const book = routes(page(undefined, { explained: true }));
    expect(book.intro).toBe(
      "There are three ways to help with this book. They differ in who sees what you write, and in which account you need.",
    );
    expect(book.titles).toEqual(["Edit this page", "Note to the authors", "Public comment"]);
    expect(book.text).toContain(
      "Who sees it: The authors. It becomes a public issue on the book's GitHub repository, showing your name. It doesn't appear on this page.",
    );
    expect(book.text).toContain("Account: None. You give your name.");
    expect(book.text).toContain(
      "Who sees it: Anyone on the internet, with your Hypothes.is username.",
    );
    expect(book.text).not.toMatch(/email/i);
    // An edition: no editor, no suggest form.
    const edition = routes(page(render({ repo: "o/r" }), { explained: true }));
    expect(edition.intro).toBe(
      "There are two ways to help with this edition. They differ in who sees what you write, and in which account you need.",
    );
    expect(edition.titles).toEqual(["Edit on GitHub", "Public comment"]);
    expect(edition.text).not.toContain("Note to the authors");
    expect(edition.text).toContain(
      "Who sees it: The edition's maintainers review it. The proposal is public on the edition's GitHub repository and shows your GitHub username.",
    );
    // The same on a page with no source file of its own.
    const listing = render(BOOK, "chapters/index.md", {});
    expect(listing).toContain('data-routes="edit note comment"');
  });

  it("works with no storage at all: shown once on the page", () => {
    const w = page(undefined, { storage: false });
    const btn = $<HTMLButtonElement>(w, "[data-tb-contribute]");
    btn.click();
    expect($(w, "dialog.tb-dialog")).not.toBeNull();
    ($(w, "dialog.tb-dialog") as unknown as HTMLDialogElement).close();
    btn.click();
    expect($(w, "dialog.tb-dialog")).toBeNull();
  });
});

describe("the type badge", () => {
  it("names what kind of text it is beside the title; nothing for an edition", () => {
    expect(
      page(render({ ...BOOK, type: "paper" })).document.querySelector(".tb-type-badge")
        ?.textContent,
    ).toBe("Paper");
    expect(page(render(BOOK)).document.querySelector(".tb-type-badge")).toBeNull();
  });
});

describe("F. the ⋯ menu", () => {
  it("has Cite, Print, History, What links here, Download and View source at the build's commit", () => {
    const w = page(undefined, { explained: true });
    const list = items(w, "#tb-more-menu");
    expect(list.map((i) => i.querySelector(".tb-mi-t")!.textContent)).toEqual([
      "Cite",
      "Print / save as PDF",
      "History ↗",
      "What links here",
      "Download as Markdown",
      "View source ↗",
    ]);
    expect(list[5]!.getAttribute("href")).toBe(
      `https://github.com/o/r/blob/${SHA}/chapters/chapter-03.md`,
    );
    expect(list[4]!.getAttribute("data-tb-download")).toBe(
      `https://raw.githubusercontent.com/o/r/${SHA}/chapters/chapter-03.md`,
    );
  });

  it("Book statistics on every page, opening on this page; no Page statistics", () => {
    const stats = {
      ...BOOK,
      statsUrl: "https://plausible.io/confused4now.org",
      statsHost: "book.example.org",
    };
    const w = page(render(stats), { explained: true });
    const list = items(w, "#tb-more-menu");
    expect(list.some((i) => /Page statistics/.test(i.textContent ?? ""))).toBe(false);
    const book = list.find((i) => i.textContent?.includes("Book statistics"))!;
    // The book's hostname and this page: removing the page filter there shows the whole book.
    expect(book.getAttribute("href")).toBe(
      "https://plausible.io/confused4now.org?f=is,hostname,book.example.org&f=is,page,/chapters/chapter-03",
    );
    expect(book.getAttribute("target")).toBe("_blank");
    // The front page: the book alone.
    const front = page(render(stats, "index.md"), { explained: true });
    const fb = items(front, "#tb-more-menu").filter((i) => /statistics/.test(i.textContent ?? ""));
    expect(fb.map((i) => i.getAttribute("href"))).toEqual([
      "https://plausible.io/confused4now.org?f=is,hostname,book.example.org",
    ]);
    // Directly under History.
    const titles = list.map((i) => i.querySelector(".tb-mi-t")!.textContent);
    expect(titles.indexOf("Book statistics ↗")).toBe(titles.indexOf("History ↗") + 1);
    // Not counted (a test book, a book not live yet): still there, greyed, saying why.
    const test = items(
      page(render({ ...stats, statsNote: "Test books aren’t counted" }), { explained: true }),
      "#tb-more-menu",
    ).find((i) => i.textContent?.includes("Book statistics"))!;
    expect(test.tagName).toBe("BUTTON");
    expect(test.getAttribute("aria-disabled")).toBe("true");
    expect(test.textContent).toBe("Book statisticsTest books aren’t counted");
    // No dashboard at all (a platform without public analytics): none.
    expect(
      items(page(render(BOOK), { explained: true }), "#tb-more-menu").some((i) =>
        /statistics/.test(i.textContent ?? ""),
      ),
    ).toBe(false);
  });

  it("Donate in ⋯ only with a donation link: PayPal, in a new tab, with no referrer", () => {
    const url = "https://www.paypal.com/donate/?hosted_button_id=TEST";
    const w = page(render({ ...BOOK, donateUrl: url }), { explained: true });
    const d = items(w, "#tb-more-menu").find((i) => i.textContent?.includes("Donate"))!;
    expect(d.getAttribute("href")).toBe(url);
    expect(d.getAttribute("target")).toBe("_blank");
    expect(d.getAttribute("rel")).toBe("noopener noreferrer");
    expect(d.getAttribute("aria-label")).toBe("Donate via PayPal (opens in a new tab)");
    const none = page(render(BOOK), { explained: true });
    expect(items(none, "#tb-more-menu").some((i) => i.textContent?.includes("Donate"))).toBe(false);
  });

  it("no statistics where the site isn't counted", () => {
    const w = page(render(BOOK), { explained: true });
    expect(items(w, "#tb-more-menu").some((i) => /statistics/.test(i.textContent ?? ""))).toBe(
      false,
    );
  });

  it("Cite gives APA 7 and the licence's attribution, each with a copy button", () => {
    const w = page(undefined, { explained: true });
    $<HTMLButtonElement>(w, "[data-tb-cite]").click();
    const d = $(w, "dialog.tb-dialog");
    const heads = Array.from(d.querySelectorAll("h3")).map((h) => h.textContent);
    expect(heads).toEqual(["APA 7", "Attribution (CC BY-SA 4.0)"]);
    const [ref, attr] = Array.from(d.querySelectorAll(".tb-cite-text")).map((p) => p.textContent);
    expect(ref).toMatch(
      /^Sommer, B\., & Laschkolnig, C\. \(n\.d\.\)\. Introduction\. In Ontology for Social Research\. Retrieved \w+ \d+, \d{4}, from https:\/\/book\.example\.org\/chapters\/chapter-03$/,
    );
    expect(d.querySelector(".tb-cite-text i")!.textContent).toBe("Ontology for Social Research");
    expect(attr).toBe(
      "“Introduction” by Brandon Sommer, Caroline Laschkolnig, from Ontology for Social Research, https://book.example.org/chapters/chapter-03, is licensed under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).",
    );
    expect(
      Array.from(d.querySelectorAll("button")).filter((b) => b.textContent === "Copy"),
    ).toHaveLength(2);
  });

  it("Cite, on a book with the builder's data: scope, style, copy, files; the attribution kept", async () => {
    const w = page(undefined, { explained: true });
    w.document.head.insertAdjacentHTML(
      "beforeend",
      `<script type="application/json" id="tb-cite">${JSON.stringify(CITE)}</script>`,
    );
    $<HTMLButtonElement>(w, "[data-tb-cite]").click();
    const d = $(w, "dialog.tb-dialog");
    const radios = (name: string) =>
      Array.from(d.querySelectorAll<HTMLInputElement>(`input[name=${name}]`));
    const labels = (name: string) => radios(name).map((r) => r.parentElement!.textContent);
    expect(labels("tb-cite-scope")).toEqual(["This paragraph (¶1)", "This page", "Whole book"]);
    expect(labels("tb-cite-style")).toEqual(["APA 7", "Chicago", "MLA", "Harvard"]);
    expect(radios("tb-cite-scope").find((r) => r.checked)!.value).toBe("chapter");
    const text = () => d.querySelector(".tb-cite-text")!.textContent;
    expect(text()).toBe(
      "Sommer, B. (2026). Introduction. In Ontology. Confused for Now. https://book.example.org/chapters/chapter-03",
    );
    expect(d.querySelector(".tb-cite-text i")!.textContent).toBe("Ontology");
    const pick = (name: string, value: string) => {
      const r = radios(name).find((x) => x.value === value)!;
      r.checked = true;
      r.dispatchEvent(new w.Event("change") as never);
    };
    pick("tb-cite-style", "harvard");
    const today = new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    expect(text()).toBe(
      `Sommer, B. (2026) ‘Introduction’, Ontology. Available at: https://book.example.org/chapters/chapter-03 (Accessed: ${today}).`,
    );
    expect(w.localStorage.getItem("tb-cite-style")).toBe("harvard");
    pick("tb-cite-scope", "paragraph");
    expect(text()).toContain(
      "https://book.example.org/chapters/chapter-03#p1 (para. 1) (Accessed:",
    );
    pick("tb-cite-scope", "book");
    expect(text()).toMatch(
      /^Sommer, B\. \(2026\) Ontology\. Available at: https:\/\/book\.example\.org\/ /,
    );
    // Files, made here from the CSL-JSON, named by the page and scope.
    const saved: string[] = [];
    const create = w.document.createElement.bind(w.document);
    (w.document as unknown as { createElement: unknown }).createElement = (t: string) => {
      const n = create(t);
      if (t === "a")
        n.addEventListener(
          "click",
          (e: Event) => (saved.push((n as HTMLAnchorElement).download), e.preventDefault()),
        );
      return n;
    };
    const files = Array.from(
      d.querySelectorAll(".tb-cite-files button"),
    ) as unknown as HTMLButtonElement[];
    expect(files.map((b) => b.textContent)).toEqual(["BibTeX", "RIS", "CSL-JSON"]);
    pick("tb-cite-scope", "paragraph");
    for (const b of files) b.click();
    expect(saved).toEqual(["chapter-03-p1.bib", "chapter-03-p1.ris", "chapter-03-p1.json"]);
    expect(Array.from(d.querySelectorAll("h3")).map((h) => h.textContent)).toEqual([
      "Attribution (CC BY-SA 4.0)",
    ]);
  });

  it("Cite opens on the paragraph the address names; the front page has only the book", () => {
    const w = page(undefined, { explained: true });
    w.history.replaceState(null, "", "#p1");
    w.document.head.insertAdjacentHTML(
      "beforeend",
      `<script type="application/json" id="tb-cite">${JSON.stringify(CITE)}</script>`,
    );
    $<HTMLButtonElement>(w, "[data-tb-cite]").click();
    const checked = (
      w.document.querySelector(
        "dialog input[name=tb-cite-scope]:checked",
      ) as unknown as HTMLInputElement
    ).value;
    expect(checked).toBe("paragraph");
    const front = page(undefined, { explained: true });
    front.document.head.insertAdjacentHTML(
      "beforeend",
      `<script type="application/json" id="tb-cite">${JSON.stringify({ ...CITE, chapter: null, styles: { book: CITE.styles.book } })}</script>`,
    );
    $<HTMLButtonElement>(front, "[data-tb-cite]").click();
    const scopes = Array.from(
      front.document.querySelectorAll("dialog input[name=tb-cite-scope]"),
    ).map((r) => (r as unknown as HTMLInputElement).value);
    expect(scopes).toEqual(["book"]);
  });

  it("Cite this page under the title opens on the page, even when the address names a paragraph; hidden in print", () => {
    const title = `<div class="page-header"><div class="popover-hint"><h1 class="article-title">Introduction</h1><p class="tb-byline">By B</p><p class="content-meta"><span>3 min read</span></p></div></div>`;
    const w = page(title + render(), { explained: true });
    w.history.replaceState(null, "", "#p1");
    w.document.head.insertAdjacentHTML(
      "beforeend",
      `<script type="application/json" id="tb-cite">${JSON.stringify(CITE)}</script>`,
    );
    const btn = $<HTMLButtonElement>(w, ".page-header .content-meta + button.tb-cite-page");
    expect(btn.textContent).toBe("Cite this page");
    btn.click();
    const d = $(w, "dialog.tb-dialog");
    const radios = Array.from(d.querySelectorAll<HTMLInputElement>("input[name=tb-cite-scope]"));
    expect(radios.map((r) => r.value)).toEqual(["paragraph", "chapter", "book"]);
    expect(radios.find((r) => r.checked)!.value).toBe("chapter");
    expect(w.document.querySelectorAll(".tb-cite-page")).toHaveLength(1);
    expect(EditOnGitHub({}).css).toMatch(/@media print \{[^}]*\.tb-cite-page[^}]*display: none/);
  });

  it("Download, on a book with the builder's files: this page's PDF and EPUB, the book's three, and the Markdown", () => {
    const files = {
      chapter: {
        pdf: "/downloads/b-chapter-03-2026-10-08.pdf",
        epub: "/downloads/b-chapter-03-2026-10-08.epub",
      },
      book: {
        pdf: "/downloads/b-2026-10-08.pdf",
        epub: "/downloads/b-2026-10-08.epub",
        odt: "/downloads/b-2026-10-08.odt",
      },
    };
    const w = page(
      `<script type="application/json" id="tb-downloads">${JSON.stringify(files)}</script>${render()}`,
      { explained: true },
    );
    const item = $<HTMLButtonElement>(w, "[data-tb-download]");
    expect(item.textContent).toBe("Download…");
    item.click();
    const d = $(w, "dialog.tb-dialog");
    expect(Array.from(d.querySelectorAll("h3")).map((h) => h.textContent)).toEqual([
      "This page",
      "Whole book",
      "Source",
    ]);
    const links = Array.from(d.querySelectorAll("a.tb-btn")).map((a) => [
      a.textContent,
      a.getAttribute("href"),
      a.hasAttribute("download"),
    ]);
    expect(links).toEqual([
      ["PDF", files.chapter.pdf, true],
      ["EPUB", files.chapter.epub, true],
      ["PDF", files.book.pdf, true],
      ["EPUB", files.book.epub, true],
      ["ODT (Word, LibreOffice)", files.book.odt, true],
    ]);
    expect(Array.from(d.querySelectorAll("button.tb-btn")).map((b) => b.textContent)).toEqual([
      "Markdown",
    ]);
  });

  it("Print prints; What links here scrolls to the backlinks, and is disabled with none", () => {
    const w = page(undefined, { explained: true });
    let printed = 0;
    (w as unknown as { print: () => void }).print = () => printed++;
    $<HTMLButtonElement>(w, "[data-tb-print]").click();
    expect(printed).toBe(1);
    let scrolled = 0;
    $(w, ".backlinks").scrollIntoView = () => void scrolled++;
    $<HTMLButtonElement>(w, "[data-tb-backlinks]").click();
    expect(scrolled).toBe(1);
    expect(w.document.activeElement).toBe($(w, ".backlinks h3"));

    const none = page(undefined, { explained: true, backlinks: 0 });
    expect($(none, "[data-tb-backlinks]").getAttribute("aria-disabled")).toBe("true");
  });

  it("Download fetches the file at the build's commit and saves it as a .md", async () => {
    const w = page(undefined, { explained: true });
    const asked: string[] = [];
    (w as unknown as { fetch: unknown }).fetch = async (u: string) => {
      asked.push(u);
      return { ok: true, blob: async () => new w.Blob(["# Hi"], { type: "text/markdown" }) };
    };
    let saved = "";
    const create = w.document.createElement.bind(w.document);
    (w.document as unknown as { createElement: unknown }).createElement = (t: string) => {
      const n = create(t);
      if (t === "a")
        n.addEventListener(
          "click",
          (e: Event) => ((saved = (n as HTMLAnchorElement).download), e.preventDefault()),
        );
      return n;
    };
    $<HTMLButtonElement>(w, "[data-tb-download]").click();
    await tick(50);
    expect(asked).toEqual([`https://raw.githubusercontent.com/o/r/${SHA}/chapters/chapter-03.md`]);
    expect(saved).toBe("chapter-03.md");
  });
});

const R = (text: string, italic = false) => (italic ? { text, italic } : { text });
const CHAPTER_URL = "https://book.example.org/chapters/chapter-03";
const CITE: CiteData = {
  version: 1,
  chapter: {
    id: CHAPTER_URL,
    type: "chapter",
    title: "Introduction",
    URL: CHAPTER_URL,
    author: [{ family: "Sommer", given: "Brandon" }],
    publisher: "Confused for Now",
    issued: { "date-parts": [[2026, 10, 8]] },
    language: "en",
    "container-title": "Ontology",
    keyword: "realism, ontology",
    license: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  book: {
    id: "https://book.example.org/",
    type: "book",
    title: "Ontology",
    URL: "https://book.example.org/",
    author: [{ family: "Sommer", given: "Brandon" }],
    publisher: "Confused for Now",
    issued: { "date-parts": [[2026, 10, 8]] },
  },
  styles: {
    chapter: {
      apa: [
        R("Sommer, B. (2026). Introduction. In "),
        R("Ontology", true),
        R(`. Confused for Now. ${CHAPTER_URL}`),
      ],
      chicago: [
        R("Sommer, Brandon. 2026. “Introduction.” In "),
        R("Ontology", true),
        R(`. Confused for Now. ${CHAPTER_URL}.`),
      ],
      mla: [
        R("Sommer, Brandon. “Introduction.” "),
        R("Ontology", true),
        R(`, Confused for Now, 2026, ${CHAPTER_URL}.`),
      ],
      harvard: [
        R("Sommer, B. (2026) ‘Introduction’, "),
        R("Ontology", true),
        R(`. Available at: ${CHAPTER_URL} (Accessed: {accessed}).`),
      ],
    },
    book: {
      apa: [
        R("Sommer, B. (2026). "),
        R("Ontology", true),
        R(". Confused for Now. https://book.example.org/"),
      ],
      chicago: [
        R("Sommer, Brandon. 2026. "),
        R("Ontology", true),
        R(". Confused for Now. https://book.example.org/."),
      ],
      mla: [
        R("Sommer, Brandon. "),
        R("Ontology", true),
        R(". Confused for Now, 2026, https://book.example.org/."),
      ],
      harvard: [
        R("Sommer, B. (2026) "),
        R("Ontology", true),
        R(". Available at: https://book.example.org/ (Accessed: {accessed})."),
      ],
    },
  },
};

describe("Cite's files and scopes (the builder's data)", () => {
  const day = new Date(2026, 9, 9);
  it("a paragraph is the chapter at #p<n>, with (para. n); the access date filled in", () => {
    const p = scoped(CITE, "paragraph", day, 4);
    expect(p.item.URL).toBe(`${CHAPTER_URL}#p4`);
    expect(p.item.note).toBe("para. 4");
    expect(p.item.accessed).toEqual({ "date-parts": [[2026, 10, 9]] });
    expect(plain(p.styles.harvard)).toBe(
      `Sommer, B. (2026) ‘Introduction’, Ontology. Available at: ${CHAPTER_URL}#p4 (para. 4) (Accessed: 9 October 2026).`,
    );
    expect(plain(scoped(CITE, "book", day).styles.apa)).toBe(
      "Sommer, B. (2026). Ontology. Confused for Now. https://book.example.org/",
    );
    // No chapter (the front page): every scope is the book.
    expect(scoped({ ...CITE, chapter: null }, "paragraph", day, 4).item.URL).toBe(
      "https://book.example.org/",
    );
  });
  it("BibTeX: an incollection Zotero imports as a book section; values escaped, the url verbatim", () => {
    const item = { ...scoped(CITE, "paragraph", day, 4).item, title: "Costs & 50% of {it}_" };
    expect(bibtex(item)).toBe(
      [
        "@incollection{sommer2026costs,",
        "  author = {Sommer, Brandon},",
        "  title = {Costs \\& 50\\% of \\{it\\}\\_},",
        "  booktitle = {Ontology},",
        "  publisher = {Confused for Now},",
        "  year = {2026},",
        "  date = {2026-10-08},",
        `  url = {${CHAPTER_URL}#p4},`,
        "  urldate = {2026-10-09},",
        "  language = {en},",
        "  note = {para. 4},",
        "  keywords = {realism, ontology}",
        "}",
        "",
      ].join("\n"),
    );
    expect(bibtex(CITE.book)).toMatch(/^@book\{sommer2026ontology,\n/);
    expect(
      citeKey({
        ...CITE.book,
        author: [{ literal: "UNESCO" }],
        issued: undefined,
        title: "Ä über",
      }),
    ).toBe("unescouber");
  });
  it("RIS: CHAP with the book as T2, one AU and KW each, CRLF, ER last", () => {
    const text = ris(scoped(CITE, "chapter", day).item);
    expect(text.split("\r\n")).toEqual([
      "TY  - CHAP",
      "TI  - Introduction",
      "AU  - Sommer, Brandon",
      "T2  - Ontology",
      "PB  - Confused for Now",
      "PY  - 2026",
      "DA  - 2026/10/08",
      `UR  - ${CHAPTER_URL}`,
      "Y2  - 2026/10/09",
      "LA  - en",
      "KW  - realism",
      "KW  - ontology",
      "ER  - ",
      "",
    ]);
    expect(ris(CITE.book)).toMatch(/^TY {2}- BOOK\r\n/);
  });
  it("an edited volume: editors in BibTeX and RIS; APA/Chicago access dates in US form", () => {
    const edited = {
      ...CITE,
      chapter: null,
      book: { ...CITE.book, author: undefined, editor: [{ family: "Carberry", given: "Josiah" }] },
      styles: {
        book: {
          ...CITE.styles.book,
          apa: [
            R(
              "Carberry, J. (Ed.). (2026). Retrieved {accessed-us}, from https://book.example.org/",
            ),
          ],
        },
      },
    };
    const s = scoped(edited, "book", day);
    expect(bibtex(s.item)).toMatch(/\n {2}editor = \{Carberry, Josiah\},\n/);
    expect(bibtex(s.item)).not.toMatch(/author =/);
    expect(ris(s.item)).toMatch(/\r\nED {2}- Carberry, Josiah\r\n/);
    expect(plain(s.styles.apa)).toBe(
      "Carberry, J. (Ed.). (2026). Retrieved October 9, 2026, from https://book.example.org/",
    );
    expect(citeKey(s.item)).toBe("carberry2026ontology");
    // The attribution's names come from the same item, not the registry's authors.
    expect(creditNames(s.item)).toBe("Josiah Carberry (ed.)");
    expect(creditNames(CITE.chapter!)).toBe("Brandon Sommer");
  });
  it("CSL-JSON: the item, as an array", () => {
    const item = scoped(CITE, "book", day).item;
    expect(JSON.parse(cslJson(item))).toEqual([item]);
  });
});

describe("credit (batch 2a)", () => {
  it("the explainer links How credit works where the book has a contributors page", () => {
    const html = renderToString(
      EditOnGitHub(BOOK)({
        fileData: {
          relativePath: "chapters/chapter-03.md",
          filePath: "book/chapters/chapter-03.md",
          slug: "chapters/chapter-03",
          frontmatter: {},
        },
        cfg: { pageTitle: "Ontology" },
        allFiles: [{ slug: "community/contributors" }],
      } as unknown as QuartzComponentProps) as never,
    );
    expect(html).toContain('data-credits="../community/contributors"');
    const w = page(html);
    $<HTMLButtonElement>(w, "[data-tb-contribute]").click();
    const link = Array.from($(w, "dialog.tb-dialog").querySelectorAll("a")).find(
      (a) => a.textContent === "How credit works",
    )!;
    expect(link.getAttribute("href")).toBe("../community/contributors#how-credit-works");
    expect(render()).not.toContain("data-credits");
  });

  it("the role badge: one shape for each role", () => {
    const w = page(undefined, { explained: true });
    const real = (globalThis as { document?: unknown }).document;
    (globalThis as { document?: unknown }).document = w.document;
    const make = (role: string) => roleBadge(role);
    const b = make("editor")!;
    expect([b.className, b.dataset.role, b.textContent]).toEqual(["tb-role", "editor", "Editor"]);
    expect(make("nobody")).toBeNull();
    (globalThis as { document?: unknown }).document = real;
  });
});

describe("Cite's formats", () => {
  const base = {
    authors: "Brandon Sommer and Caroline Laschkolnig",
    bookTitle: "A Book",
    pageTitle: "Chapter One",
    licence: "CC-BY-SA-4.0",
    url: "https://b.example/c1",
    accessed: new Date("2026-10-06T12:00:00Z"),
  };
  it("APA names: surname and initials, an organisation as given, & before the last", () => {
    expect(splitAuthors("A B, C D & E F and G H")).toEqual(["A B", "C D", "E F", "G H"]);
    expect(apaName("Mary Ann Smith")).toBe("Smith, M. A.");
    expect(apaName("UNESCO")).toBe("UNESCO");
    expect(plain(apa({ ...base, authors: "Ann Lee, Bo Wu, Cy Ng" }))).toMatch(
      /^Lee, A\., Wu, B\., & Ng, C\. \(n\.d\.\)/,
    );
  });
  it("drops a missing field cleanly", () => {
    expect(plain(apa({ ...base, authors: "" }))).toBe(
      "Chapter One. (n.d.). In A Book. Retrieved October 6, 2026, from https://b.example/c1",
    );
    expect(plain(apa({ ...base, pageTitle: "" }))).toBe(
      "Sommer, B., & Laschkolnig, C. (n.d.). A Book. Retrieved October 6, 2026, from https://b.example/c1",
    );
    expect(plain(attribution({ ...base, authors: "", licence: "" }))).toBe(
      "“Chapter One”, from A Book, https://b.example/c1.",
    );
  });
});
