/* eslint-disable no-restricted-syntax -- test pages are closed after each test */
import { afterEach, describe, expect, it } from "vitest";
import { Window } from "happy-dom";
import { createHash } from "node:crypto";
import { renderToString } from "preact-render-to-string";
import type { QuartzComponentProps } from "@quartz-community/types";
import EditOnGitHub, {
  encodePath,
  proposeEndpoint,
  repoPath,
} from "../src/components/EditOnGitHub";

// The page script as a browser gets it (vitest.config.ts bundles it the way
// tsup.config.ts does).
const script = EditOnGitHub({}).afterDOMLoaded as string;

const render = (
  opts: Record<string, unknown>,
  relativePath = "chapters/chapter-03.md",
  filePath: string | null = "book/" + relativePath,
  frontmatter: Record<string, unknown> = { title: "Chapter 3" },
) => {
  const Component = EditOnGitHub(opts);
  const slug = relativePath.replace(/\.md$/, "");
  const props = {
    fileData: { relativePath, filePath, slug, frontmatter },
    cfg: { pageTitle: "A Book" },
  } as unknown as QuartzComponentProps;
  return renderToString(Component(props) as never);
};

type Call = unknown[];
type Page = Window & { eval: (code: string) => unknown; calls: Call[]; [k: string]: unknown };
const opened: Page[] = [];
afterEach(async () => {
  while (opened.length) await opened.pop()!.happyDOM.close();
});

/** A page carrying the rendered row, a tbTrack spy, and the script, after "nav". */
const page = (row: string, fetchImpl?: (...a: unknown[]) => Promise<unknown>) => {
  const w = new Window({ url: "https://book.example.org/chapters/chapter-03" }) as unknown as Page;
  w.document.write(`<html><head></head><body><h1>T</h1>${row}<p>after</p></body></html>`);
  w.calls = [];
  w.eval("window.tbTrack = function () { window.calls.push([].slice.call(arguments)) }");
  w.localStorage.setItem("tb-contribute-explained", "1");
  if (fetchImpl) (w as unknown as { fetch: unknown }).fetch = fetchImpl;
  w.eval(script);
  w.document.dispatchEvent(new w.CustomEvent("nav"));
  opened.push(w);
  return w;
};
const $ = <T extends Element = HTMLElement>(w: Page, sel: string) =>
  w.document.querySelector(sel) as unknown as T;
/**
 * A key press. happy-dom doesn't move focus on Tab, so this does what a browser
 * does when the page doesn't prevent it: focus the next (or previous) tabbable
 * element in document order, leaving the page for the address bar at the end.
 */
const key = (w: Page, k: string, shiftKey = false) => {
  const target = (w.document.activeElement ?? w.document.body) as unknown as EventTarget;
  const e = new w.KeyboardEvent("keydown", { key: k, shiftKey, bubbles: true, cancelable: true });
  target.dispatchEvent(e as never);
  if (k !== "Tab" || e.defaultPrevented) return;
  const tabbable = [
    ...w.document.querySelectorAll("a[href], button, input, textarea, [tabindex]"),
  ].filter(
    (el) =>
      (el as unknown as HTMLElement).tabIndex >= 0 &&
      !el.closest("[hidden]") &&
      !(el as unknown as HTMLButtonElement).disabled,
  ) as unknown as HTMLElement[];
  const i = tabbable.indexOf(w.document.activeElement as unknown as HTMLElement);
  const next = tabbable[shiftKey ? i - 1 : i + 1];
  if (next) next.focus();
  else (w.document.activeElement as unknown as HTMLElement | null)?.blur();
};
const tick = (ms = 20) => new Promise((r) => setTimeout(r, ms));
const ENDPOINT = "https://fn.example/api/suggest-edit";
const withSuggest = { repo: "o/r", contentDir: "", suggestEndpoint: ENDPOINT };

/** Opens the modal and sends a suggestion, as a reader would. */
const fill = (w: Page, website = "") => {
  $<HTMLButtonElement>(w, "button.tb-suggest-btn").click();
  $<HTMLInputElement>(w, "#tb-sg-name").value = "A Reader";
  $<HTMLTextAreaElement>(w, "#tb-sg-suggestion").value = '"recieve" should be "receive"';
  $<HTMLInputElement>(w, "#tb-sg-website").value = website;
  $<HTMLFormElement>(w, "#tb-suggest-overlay form").requestSubmit();
};

describe("a note to the authors on one paragraph", () => {
  const LONG =
    "Consider a situation that will be familiar to anyone who has spent time in the literature of any contested field. Two research teams investigate the same phenomenon, and both seemingly do everything right, and more besides.";
  const notePage = (signed = false) => {
    const w = new Window({
      url: "https://book.example.org/chapters/chapter-03",
    }) as unknown as Page;
    w.document.write(
      `<html><head></head><body>${render(withSuggest)}<article><p data-pnum="1" id="p1">Short one.</p><p data-pnum="2" id="p2">${LONG}</p></article></body></html>`,
    );
    w.calls = [];
    w.eval("window.tbTrack = function () { window.calls.push([].slice.call(arguments)) }");
    w.localStorage.setItem("tb-contribute-explained", "1");
    if (signed)
      w.sessionStorage.setItem(
        "tb-gh-identity",
        JSON.stringify({ token: "tok", login: "ada-l", id: 42, name: "Ada", at: Date.now() }),
      );
    const posts: Record<string, unknown>[] = [];
    (w as unknown as { fetch: unknown }).fetch = async (_u: string, init: { body: string }) => {
      posts.push(JSON.parse(init.body));
      return {
        ok: true,
        status: 201,
        json: async () => ({ issueUrl: "https://github.com/o/r/issues/8" }),
      };
    };
    w.eval(script);
    w.document.dispatchEvent(new w.CustomEvent("nav"));
    opened.push(w);
    return { w, posts };
  };

  it("sits after each paragraph's pencil, out of the tab order like it", () => {
    const { w } = notePage();
    const b = $<HTMLButtonElement>(w, "#p2 > button.tb-pnote");
    expect(b.previousElementSibling?.className).toBe("tb-pedit");
    expect(b.tabIndex).toBe(-1);
    expect(b.getAttribute("aria-hidden")).toBe("true");
    expect(b.title).toBe("Note to the authors about ¶2");
    expect(b.textContent).toBe("");
  });

  it("opens the note form about that paragraph and files it with ¶, quote and page", async () => {
    const { w, posts } = notePage();
    $<HTMLButtonElement>(w, "#p2 > button.tb-pnote").click();
    expect($(w, "#tb-suggest-title").textContent).toBe("Note to the authors about ¶2");
    const quote = $(w, ".tb-sg-quote").textContent!;
    expect($(w, ".tb-sg-quote").hidden).toBe(false);
    expect(quote.length).toBeLessThanOrEqual(200);
    expect(quote.endsWith("…") && LONG.startsWith(quote.slice(0, -1))).toBe(true);
    $<HTMLInputElement>(w, "#tb-sg-name").value = "A Reader";
    $<HTMLTextAreaElement>(w, "#tb-sg-reasoning").value = "This needs a source.";
    $<HTMLFormElement>(w, "#tb-suggest-overlay form").requestSubmit();
    await tick();
    expect(posts[0]).toMatchObject({
      name: "A Reader",
      path: "chapters/chapter-03.md",
      paragraph: 2,
      quote,
      page: "/chapters/chapter-03",
      note: true,
      suggestion: "This needs a source.",
      reasoning: "",
    });
    expect(posts[0]).not.toHaveProperty("identity");
    expect(w.calls.map((c) => c[0])).toContain("section_note_opened");
    // A short paragraph is quoted whole.
    $<HTMLButtonElement>(
      w,
      "#tb-suggest-overlay .tb-sg-quiet, #tb-suggest-overlay button.tb-sg-close",
    ).click();
    $<HTMLButtonElement>(w, "#p1 > button.tb-pnote").click();
    expect($(w, ".tb-sg-quote").textContent).toBe("Short one.");
  });
  it("above Send: what is sent is published, linking the Privacy page's section; without a privacy URL, no line", () => {
    const { w } = notePage();
    $<HTMLButtonElement>(w, "#p2 > button.tb-pnote").click();
    expect(w.document.querySelector(".tb-sg-published")).toBeNull();
    const w2 = new Window({
      url: "https://book.example.org/chapters/chapter-03",
    }) as unknown as Page;
    w2.document.write(
      `<html><head></head><body>${render({ ...withSuggest, privacyUrl: "https://example.org/privacy" })}<article><p data-pnum="1" id="p1">Short one.</p></article></body></html>`,
    );
    w2.localStorage.setItem("tb-contribute-explained", "1");
    w2.eval(script);
    w2.document.dispatchEvent(new w2.CustomEvent("nav"));
    opened.push(w2);
    $<HTMLButtonElement>(w2, "#p1 > button.tb-pnote").click();
    const line = $(w2, ".tb-sg-published");
    expect(line.textContent).toContain("published openly");
    expect(line.querySelector("a")!.getAttribute("href")).toBe(
      "https://example.org/privacy#contributions",
    );
    const send = $(w2, "#tb-suggest-overlay button.tb-sg-btn");
    expect(line.compareDocumentPosition(send) & 4).toBeTruthy(); // above Send
  });

  it("is the note form: the words quoted read-only, the comment required, Send comment", () => {
    const { w } = notePage();
    $<HTMLButtonElement>(w, "#p2 > button.tb-pnote").click();
    expect(w.document.querySelector("#tb-sg-suggestion")).toBeNull();
    expect($(w, ".tb-sg-quote").tagName).toBe("BLOCKQUOTE");
    const label = $(w, 'label[for="tb-sg-reasoning"]');
    expect(label.textContent).toBe("Your comment");
    const comment = $<HTMLTextAreaElement>(w, "#tb-sg-reasoning");
    expect(comment.required).toBe(true);
    const send = $<HTMLButtonElement>(w, "#tb-suggest-overlay button.tb-sg-btn");
    const why = $(w, "#tb-sg-why-not");
    expect(send.textContent).toBe("Send comment");
    expect(send.disabled).toBe(true);
    expect(why.hidden).toBe(false);
    expect(why.textContent).toBe("Write your comment to send.");
    comment.value = "Which study?";
    comment.dispatchEvent(new w.Event("input"));
    expect(send.disabled).toBe(false);
    expect(why.hidden).toBe(true);
  });
  it("unchanged with a comment: filed as a note, the comment its text", async () => {
    const { w, posts } = notePage();
    $<HTMLButtonElement>(w, "#p2 > button.tb-pnote").click();
    $<HTMLInputElement>(w, "#tb-sg-name").value = "A Reader";
    const comment = $<HTMLTextAreaElement>(w, "#tb-sg-reasoning");
    comment.value = "This needs a source.";
    comment.dispatchEvent(new w.Event("input"));
    expect($<HTMLButtonElement>(w, "#tb-suggest-overlay button.tb-sg-btn").disabled).toBe(false);
    $<HTMLFormElement>(w, "#tb-suggest-overlay form").requestSubmit();
    await tick();
    expect(posts[0]).toMatchObject({
      suggestion: "This needs a source.",
      reasoning: "",
      paragraph: 2,
      page: "/chapters/chapter-03",
    });
    // A note keeps only the start of the paragraph.
    expect(posts[0]).toMatchObject({ quote: expect.stringMatching(/…$/) });
  });

  it("Suggest an edit is unchanged: the suggest form, Send suggestion", () => {
    const { w } = notePage();
    // The editor's "Suggest an edit" goes through Contribute's suggest(): with
    // nothing selected on a page without numbered paragraphs, the plain form.
    w.document.querySelector("article")!.innerHTML = "<p>No numbers here.</p>";
    $<HTMLButtonElement>(w, "button.tb-suggest-btn").click();
    expect($(w, "#tb-suggest-title").textContent).toBe("Suggest an edit");
    expect(w.document.querySelector("#tb-sg-suggestion")).not.toBeNull();
    expect($(w, "#tb-suggest-overlay button.tb-sg-btn").textContent).toBe("Send suggestion");
  });
  it("from Contribute with text selected in a paragraph: the note form quotes the selection", () => {
    const { w } = notePage();
    const text = $(w, "#p2").firstChild!;
    const range = w.document.createRange();
    range.setStart(text as never, 0);
    range.setEnd(text as never, 22);
    w.getSelection()!.removeAllRanges();
    w.getSelection()!.addRange(range);
    $<HTMLButtonElement>(w, "button.tb-suggest-btn").click();
    expect($(w, "#tb-suggest-title").textContent).toBe("Note to the authors about ¶2");
    expect($(w, ".tb-sg-quote").textContent).toBe("Consider a situation t");
    expect(w.document.querySelector("#tb-sg-suggestion")).toBeNull();
    expect($(w, "#tb-suggest-overlay button.tb-sg-btn").textContent).toBe("Send comment");
  });
  it("from Contribute with nothing selected: asks the reader to select words or use a paragraph's note", () => {
    const { w, posts } = notePage();
    $<HTMLButtonElement>(w, "button.tb-suggest-btn").click();
    expect(w.document.querySelector("#tb-suggest-overlay")).toBeNull();
    expect($(w, "dialog.tb-dialog").textContent).toContain("Select the words your note is about");
    expect(posts).toEqual([]);
  });

  it("from Contribute with words selected: the words, and their anchor, go with the note", async () => {
    const { w, posts } = notePage(true);
    const text = $(w, "#p2").firstChild!;
    const range = w.document.createRange();
    range.setStart(text, 11);
    range.setEnd(text, 20);
    w.getSelection()!.removeAllRanges();
    w.getSelection()!.addRange(range);
    $<HTMLButtonElement>(w, "button.tb-suggest-btn").click();
    expect($<HTMLInputElement>(w, "#tb-sg-name").value).toBe("Ada");
    expect($(w, "#tb-sg-who").textContent).toContain("@ada-l");
    expect($(w, ".tb-sg-quote").textContent).toBe("situation");
    $<HTMLTextAreaElement>(w, "#tb-sg-reasoning").value = "Which situation?";
    $<HTMLFormElement>(w, "#tb-suggest-overlay form").requestSubmit();
    await tick();
    expect(posts[0]).toMatchObject({
      identity: "tok",
      paragraph: 2,
      note: true,
      suggestion: "Which situation?",
      anchor: {
        start: 2,
        end: 2,
        exact: "situation",
        prefix: "Consider a ",
        suffix: " that will be familiar to anyone",
        text: LONG,
      },
    });
  });

  it("Comment on this opens the same note form on the selected words", async () => {
    const { w, posts } = notePage();
    const text = $(w, "#p2").firstChild!;
    const range = w.document.createRange();
    range.setStart(text as never, 11);
    range.setEnd(text as never, 20);
    w.getSelection()!.removeAllRanges();
    w.getSelection()!.addRange(range);
    // happy-dom has no layout, so the button never shows: call what its click calls.
    const btn = $<HTMLButtonElement>(w, "button.tb-sel-comment");
    expect(btn.textContent).toBe("Comment on this");
    const hook = (w as unknown as { tbSelectionComment: (a: unknown, t: unknown) => void })
      .tbSelectionComment;
    hook(
      {
        paragraph: 2,
        quote: "q",
        page: "/chapters/chapter-03",
        text: "situation",
        anchor: {
          start: 2,
          end: 2,
          exact: "situation",
          prefix: "Consider a ",
          suffix: "",
          text: LONG,
          commit: "",
        },
      },
      btn,
    );
    expect($(w, "#tb-suggest-title").textContent).toBe("Note to the authors about ¶2");
    expect($(w, ".tb-sg-quote").textContent).toBe("situation");
    expect(w.document.querySelector("#tb-sg-suggestion")).toBeNull();
    expect($(w, "#tb-suggest-overlay button.tb-sg-btn").textContent).toBe("Send comment");
    $<HTMLInputElement>(w, "#tb-sg-name").value = "A Reader";
    $<HTMLTextAreaElement>(w, "#tb-sg-reasoning").value = "Which situation?";
    $<HTMLFormElement>(w, "#tb-suggest-overlay form").requestSubmit();
    await tick();
    expect(posts[0]).toMatchObject({
      paragraph: 2,
      note: true,
      suggestion: "Which situation?",
      reasoning: "",
      anchor: { exact: "situation" },
    });
  });
  it("the ¶ margin's note anchors the whole paragraph", async () => {
    const { w, posts } = notePage();
    $<HTMLButtonElement>(w, "#p1 > button.tb-pnote").click();
    $<HTMLInputElement>(w, "#tb-sg-name").value = "A Reader";
    $<HTMLTextAreaElement>(w, "#tb-sg-reasoning").value = "Too short.";
    $<HTMLFormElement>(w, "#tb-suggest-overlay form").requestSubmit();
    await tick();
    expect(posts[0]).toMatchObject({
      paragraph: 1,
      note: true,
      anchor: { start: 1, end: 1, exact: "Short one.", prefix: "", suffix: "", text: "Short one." },
    });
  });
});

describe("the Edit and History links", () => {
  it("built from the repo root, point at the file's repo path", () => {
    const html = render({ repo: "o/r", contentDir: "" });
    expect(html).toContain('href="https://github.com/o/r/edit/main/chapters/chapter-03.md"');
    expect(html).toContain('href="https://github.com/o/r/commits/main/chapters/chapter-03.md"');
  });

  it("keep an edition's links as they were (content/ is Quartz's default -d)", () => {
    const html = render({ repo: "o/r" }, "chapters/01-intro.md");
    expect(html).toContain("/edit/main/content/chapters/01-intro.md");
  });

  it("encode each segment, keeping / as the separator", () => {
    expect(encodePath(repoPath("", "chapters/Chapter 3 & #1.md"))).toBe(
      "chapters/Chapter%203%20%26%20%231.md",
    );
    expect(repoPath("./book/", "a/b.md")).toBe("book/a/b.md");
  });

  it("keep class edit-on-github on the GitHub edit link, which the editor and edition-integrations find", () => {
    const w = page(render({ repo: "o/r", contentDir: "" }));
    expect($<HTMLAnchorElement>(w, "a.edit-on-github").getAttribute("href")).toBe(
      "https://github.com/o/r/edit/main/chapters/chapter-03.md",
    );
  });

  it("leave out what needs a source file on a virtual page, a page with none, a builder page or no repo", () => {
    for (const html of [
      render({ repo: "o/r" }, ""),
      render({ repo: "o/r" }, "tags/index.md", null), // a tag listing
      render({ repo: "" }),
      render({ repo: "o/r" }, "how-to-comment.md", "book/how-to-comment.md", {
        tbBuilderPage: true,
      }),
    ]) {
      expect(html).toContain('class="tb-header tb-page-controls"');
      for (const needsSource of [
        "edit-on-github",
        "tb-history-link",
        "data-tb-download",
        "View source",
        "data-source-path",
      ])
        expect(html, needsSource).not.toContain(needsSource);
      expect(html).toContain("data-tb-cite");
    }
  });
});

describe("Suggest an edit", () => {
  it("is absent with the default suggestEndpoint", () => {
    expect(render({ repo: "o/r" })).not.toContain("tb-suggest-btn");
  });

  it("is rendered hidden, and shown only once the script arms it", () => {
    const html = render(withSuggest);
    expect(html).toMatch(/<button[^>]*class="tb-mi tb-suggest-btn"[^>]*hidden/);
    const w = page(html);
    expect($<HTMLButtonElement>(w, "button.tb-suggest-btn").hidden).toBe(false);
  });

  it("keyboard only: opens, holds focus, and gives it back on Escape", () => {
    const w = page(render(withSuggest));
    const btn = $<HTMLButtonElement>(w, "button.tb-suggest-btn");
    btn.focus();
    btn.click();
    const dialog = $(w, '#tb-suggest-overlay [role="dialog"]');
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(w.document.activeElement?.id).toBe("tb-sg-name");
    // Tab forward past the last control wraps to the first; Shift+Tab back.
    const visits: string[] = [];
    for (let i = 0; i < 12; i++) {
      key(w, "Tab");
      const el = w.document.activeElement as unknown as HTMLElement;
      if (!dialog.contains(el as never)) throw new Error("focus left the dialog");
      visits.push(el.id || el.className);
    }
    expect(visits).not.toContain("tb-sg-website"); // the honeypot is never reached
    key(w, "Tab", true);
    expect(dialog.contains(w.document.activeElement as never)).toBe(true);
    key(w, "Escape");
    expect($(w, "#tb-suggest-overlay")).toBeNull();
    // Focus goes back to Contribute: the item itself is in a closed menu.
    expect(w.document.activeElement).toBe($(w, "[data-tb-contribute]"));
  });

  it("says, under the name, that an accepted suggestion is credited by it", () => {
    const w = page(render(withSuggest));
    $<HTMLButtonElement>(w, "button.tb-suggest-btn").click();
    expect($(w, "#tb-sg-credit").textContent).toBe(
      "If the authors accept your suggestion, you'll be credited by this name.",
    );
    expect($(w, "#tb-sg-name").getAttribute("aria-describedby")).toBe("tb-sg-credit");
  });

  it("has the four honeypot guards and a counter with no live region", () => {
    const w = page(render(withSuggest));
    $<HTMLButtonElement>(w, "button.tb-suggest-btn").click();
    const hp = $<HTMLInputElement>(w, "#tb-sg-website");
    expect(hp.name).toBe("website");
    expect(hp.closest(".tb-sg-hp")!.getAttribute("aria-hidden")).toBe("true");
    expect(hp.getAttribute("aria-hidden")).toBe("true");
    expect(hp.tabIndex).toBe(-1);
    expect($(w, 'label[for="tb-sg-website"]').textContent).toBe("Leave this field empty");
    const count = $(w, "#tb-sg-count");
    expect(count.hasAttribute("aria-live")).toBe(false);
    expect(count.getAttribute("role")).toBeNull();
    expect($(w, "#tb-sg-suggestion").getAttribute("aria-describedby")).toBe("tb-sg-count");
    expect($<HTMLInputElement>(w, "#tb-sg-path").value).toBe("chapters/chapter-03.md");
  });

  it("with the honeypot filled, answers as a success and sends nothing", async () => {
    const posts: unknown[] = [];
    const w = page(render(withSuggest), async (...a) => (posts.push(a), { ok: true }));
    fill(w, "https://spam.example");
    await tick();
    expect(posts).toEqual([]);
    expect($(w, ".tb-sg-pane-title").textContent).toBe("Thank you");
  });

  it("posts the contract's payload, and shows the issue link on 201", async () => {
    const posts: [string, { body: string }][] = [];
    const w = page(render(withSuggest), async (url, init) => {
      posts.push([url as string, init as { body: string }]);
      return {
        ok: true,
        status: 201,
        json: async () => ({ issueUrl: "https://github.com/o/r/issues/7" }),
      };
    });
    fill(w);
    await tick();
    const sent = new URL(String(posts[0]![0]));
    expect(sent.origin + sent.pathname).toBe(ENDPOINT);
    expect(sent.searchParams.get("write_key")).toMatch(/^[0-9a-f]{32}$/);
    // No email is asked for or sent: the issue shows the name only.
    expect(
      w.document.querySelector('#tb-suggest-overlay input[type="email"], #tb-sg-email'),
    ).toBeNull();
    expect(JSON.parse(posts[0]![1].body)).toEqual({
      name: "A Reader",
      suggestion: '"recieve" should be "receive"',
      reasoning: "",
      path: "chapters/chapter-03.md",
      website: "",
    });
    // The follow link (8a) first, to the item's entry on the book's /history; then GitHub.
    const follow = $<HTMLAnchorElement>(w, ".tb-sg-follow a");
    expect(follow.href).toMatch(/\/history#issue-7$/);
    expect($<HTMLElement>(w, ".tb-sg-follow").textContent).toBe(
      `Follow your suggestion: ${follow.href}`,
    );
    expect($<HTMLAnchorElement>(w, ".tb-sg-pane p:not(.tb-sg-follow) a").href).toBe(
      "https://github.com/o/r/issues/7",
    );
  });

  it("This is urgent: a labelled checkbox with its hint; ticked adds urgent: true, unticked leaves the key out", async () => {
    const posts: { body: string }[] = [];
    const w = page(render(withSuggest), async (_url, init) => {
      posts.push(init as { body: string });
      return {
        ok: true,
        status: 201,
        json: async () => ({ issueUrl: "https://github.com/o/r/issues/7" }),
      };
    });
    $<HTMLButtonElement>(w, "button.tb-suggest-btn").click();
    const box = $<HTMLInputElement>(w, "#tb-sg-urgent");
    expect(box.type).toBe("checkbox");
    expect(box.checked).toBe(false);
    expect(box.closest("label")!.textContent).toBe("This is urgent");
    expect(box.getAttribute("aria-describedby")).toBe("tb-sg-urgent-hint");
    expect($(w, "#tb-sg-urgent-hint").textContent).toMatch(/at once, not in their daily summary/);
    // The modal's full-width input rule leaves the checkbox to the book's stylesheet
    // (scripts/check-urgent-checkbox.mjs checks the drawn box on a built book).
    expect(w.document.head.innerHTML).toContain(
      'input:not([type="checkbox"]), #tb-suggest-overlay textarea',
    );
    expect(w.document.head.innerHTML).toMatch(
      /input\[type="checkbox"\] \{ width: 1rem; height: 1rem;/,
    );
    box.checked = true;
    $<HTMLInputElement>(w, "#tb-sg-name").value = "A Reader";
    $<HTMLTextAreaElement>(w, "#tb-sg-suggestion").value = '"recieve" should be "receive"';
    $<HTMLFormElement>(w, "#tb-suggest-overlay form").requestSubmit();
    await tick();
    expect(JSON.parse(posts[0]!.body).urgent).toBe(true);
  });

  it("shows userMessage as capped text, never `error`, and keeps the draft", async () => {
    const long = "<b>Slow down</b> " + "x".repeat(300);
    const w = page(render(withSuggest), async () => ({
      ok: false,
      status: 429,
      json: async () => ({ error: "ratelimit: internal detail", userMessage: long }),
    }));
    fill(w);
    await tick();
    const msg = $(w, ".tb-sg-pane p:nth-child(2)");
    expect(msg.textContent).toBe(long.slice(0, 200));
    expect(msg.children).toHaveLength(0);
    expect($(w, ".tb-sg-pane").textContent).not.toContain("internal detail");
    $<HTMLButtonElement>(w, ".tb-sg-pane button").click();
    expect($<HTMLTextAreaElement>(w, "#tb-sg-suggestion").value).toBe(
      '"recieve" should be "receive"',
    );
  });

  it("falls back to its own copy when there is no userMessage", async () => {
    const w = page(render(withSuggest), async () => ({
      ok: false,
      status: 502,
      json: async () => ({ error: "x" }),
    }));
    fill(w);
    await tick();
    expect($(w, ".tb-sg-pane").textContent).toContain("nothing was lost");
  });
});

describe("the three events", () => {
  it("fire exactly as §1a names them", async () => {
    let ok = true;
    const w = page(render(withSuggest), async () =>
      ok
        ? { ok: true, status: 201, json: async () => ({ issueUrl: "u" }) }
        : { ok: false, status: 500, json: async () => ({}) },
    );
    const edit = $<HTMLAnchorElement>(w, "a.edit-on-github");
    edit.addEventListener("click", (e) => e.preventDefault());
    // A modified click is still the GitHub link; a plain one opens the in-site editor.
    edit.dispatchEvent(
      new w.MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: true }) as never,
    );
    fill(w);
    await tick();
    key(w, "Escape");
    ok = false;
    fill(w);
    await tick();
    expect(w.calls).toEqual([
      ["edit_on_github_clicked"],
      ["suggest_edit_opened"],
      ["suggest_edit_submitted", { outcome: "success" }],
      ["suggest_edit_opened"],
      ["suggest_edit_submitted", { outcome: "error" }],
    ]);
  });

  it("are dropped silently where tbTrack doesn't exist (book two)", () => {
    const w = page(render(withSuggest));
    w.eval("delete window.tbTrack");
    expect(() => $<HTMLButtonElement>(w, "button.tb-suggest-btn").click()).not.toThrow();
    expect($(w, "#tb-suggest-overlay")).not.toBeNull();
  });
});

describe("the in-site editor", () => {
  const SOURCE = "# T\n\nFirst paragraph.\n\nSecond paragraph, recieve.\n";
  const SHA = "a".repeat(40);
  const rowAndParas = (opts: Record<string, string | boolean>) =>
    render(opts) +
    '<p data-pnum="1" id="p1">First paragraph.</p><p data-pnum="2" id="p2">Second paragraph, recieve.</p>';

  it("derives /api/propose-edit from the suggest endpoint", () => {
    expect(proposeEndpoint(ENDPOINT)).toBe("https://fn.example/api/propose-edit");
    expect(proposeEndpoint("not a url")).toBe("");
  });

  it("turns Edit into 'Edit this page', keeping the GitHub href as the no-script fallback", () => {
    const html = render(withSuggest);
    expect(html).toContain(">Edit this page</span>");
    expect(html).toContain('data-edit-endpoint="https://fn.example/api/propose-edit"');
    expect(html).toContain('href="https://github.com/o/r/edit/main/chapters/chapter-03.md"');
  });

  it("stays the plain GitHub link with no endpoint (editions), or with editor: false", () => {
    for (const html of [render({ repo: "o/r" }), render({ ...withSuggest, editor: false })]) {
      expect(html).toContain(">Edit on GitHub ↗</span>");
      expect(html).not.toContain("data-edit-endpoint");
    }
  });

  it("puts a text-free pencil on every numbered paragraph", () => {
    const w = page(rowAndParas(withSuggest));
    expect(w.document.querySelectorAll("[data-pnum] > button.tb-pedit").length).toBe(2);
    expect($(w, "#p2").textContent).toBe("Second paragraph, recieve.");
    expect($(w, "#p2 > button.tb-pedit").getAttribute("tabindex")).toBe("-1");
  });

  const ID = { token: "v1.tok.sig", login: "reader", id: 7, name: "A Reader" };
  const signedIn = (w: Page) =>
    w.sessionStorage.setItem("tb-gh-identity", JSON.stringify({ ...ID, at: Date.now() }));
  /** A page whose function serves SOURCE at SHA, and records every proposal. */
  const editorPage = (
    opts: Record<string, unknown> = withSuggest,
    url = "https://book.example.org/chapters/chapter-03",
    login = true,
  ) => {
    const sent: unknown[] = [];
    const gets: string[] = [];
    const w = new Window({ url }) as unknown as Page;
    if (login) signedIn(w);
    w.localStorage.setItem("tb-contribute-explained", "1");
    w.document.write(
      `<html><head></head><body><h1>T</h1>${render(opts as Record<string, string>)}<p data-pnum="1" id="p1">First paragraph.</p><p data-pnum="2" id="p2">Second paragraph, recieve.</p></body></html>`,
    );
    w.calls = [];
    w.eval("window.tbTrack = function () { window.calls.push([].slice.call(arguments)) }");
    (w as unknown as { fetch: unknown }).fetch = async (u: string, init?: { body?: string }) => {
      if (!init?.body && u.endsWith("&pending=1")) {
        gets.push(u);
        return {
          ok: true,
          status: 200,
          json: async () => ({ pending: (opts.pending as unknown[]) ?? [] }),
        };
      }
      if (!init?.body) {
        gets.push(u);
        return {
          ok: true,
          status: 200,
          json: async () => ({ content: SOURCE, sha: SHA, branch: "drafts" }),
        };
      }
      sent.push(JSON.parse(init.body));
      return {
        ok: true,
        status: 201,
        json: async () => ({ prUrl: "https://github.com/o/r/pull/1" }),
      };
    };
    w.eval(script);
    w.document.dispatchEvent(new w.CustomEvent("nav"));
    opened.push(w);
    return { w, sent, gets };
  };
  const propose = (w: Page) => {
    [...w.document.querySelectorAll("#tb-editor .tb-ed-primary")]
      .find((b) => b.textContent === "Propose changes…")!
      .dispatchEvent(new w.MouseEvent("click") as never);
  };
  /** The Propose dialog's "What did you change, and why?". */
  const summarise = (w: Page, text: string) => {
    const ta = $<HTMLTextAreaElement>(w, "#tb-ed-msg");
    ta.value = text;
    ta.dispatchEvent(new w.Event("input") as never);
  };
  const type = (w: Page, text: string) => {
    const ta = $<HTMLTextAreaElement>(w, "#tb-editor textarea.tb-ed-text");
    ta.value = text;
    ta.dispatchEvent(new w.Event("input") as never);
  };
  /** history.back(), and its popstate. */
  const back = async (w: Page) => {
    w.history.back();
    await tick();
  };

  it("says when a paragraph already has pending changes, with a link, and still lets the reader edit", async () => {
    const key = createHash("sha256")
      .update("Second paragraph, recieve.")
      .digest("hex")
      .slice(0, 16);
    const { w } = editorPage({
      ...withSuggest,
      pending: [
        { paragraph: 2, original: key, url: "https://github.com/o/r/pull/5" },
        { paragraph: 2, original: "0000000000000000", url: "https://github.com/o/r/pull/6" },
        { paragraph: 1, original: null, url: "https://github.com/o/r/pull/7" },
      ],
    });
    $<HTMLButtonElement>(w, "#p2 > button.tb-pedit").click();
    await tick();
    await tick();
    const note = $(w, "#tb-editor .tb-ed-pending");
    expect(note.hidden).toBe(false);
    expect(note.textContent).toBe("1 pending change on this paragraph · view it");
    expect(note.querySelector("a")!.getAttribute("href")).toBe("https://github.com/o/r/pull/5");
    expect($<HTMLTextAreaElement>(w, "#tb-editor textarea.tb-ed-text").disabled).toBe(false);
  });

  it("an older proposal (no key) counts by its ¶ number; none, no notice", async () => {
    const { w } = editorPage({
      ...withSuggest,
      pending: [{ paragraph: 2, original: null, url: "https://github.com/o/r/pull/8" }],
    });
    $<HTMLButtonElement>(w, "#p2 > button.tb-pedit").click();
    await tick();
    await tick();
    expect($(w, "#tb-editor .tb-ed-pending").textContent).toBe(
      "1 pending change on this paragraph · view it",
    );
    const other = editorPage(withSuggest).w;
    $<HTMLButtonElement>(other, "#p2 > button.tb-pedit").click();
    await tick();
    await tick();
    expect($(other, "#tb-editor .tb-ed-pending").hidden).toBe(true);
  });

  it("Propose changes has This is urgent: ticked, the proposal carries urgent: true", async () => {
    const { w, sent } = editorPage();
    $<HTMLButtonElement>(w, "#p2 > button.tb-pedit").click();
    await tick();
    type(w, "Second paragraph, receive.");
    propose(w);
    const box = $<HTMLInputElement>(w, "#tb-ed-urgent");
    expect(box.type).toBe("checkbox");
    expect(box.checked).toBe(false);
    expect(box.closest("label")!.textContent).toBe("This is urgent");
    expect(box.getAttribute("aria-describedby")).toBe("tb-ed-urgent-hint");
    expect($(w, "#tb-ed-urgent-hint").textContent).toMatch(/at once, not in their daily summary/);
    box.checked = true;
    summarise(w, "Fixed the spelling of receive.");
    $<HTMLFormElement>(w, "#tb-editor form").requestSubmit();
    await tick();
    expect((sent[0] as Record<string, unknown>).urgent).toBe(true);
  });

  it("a paragraph edit becomes a paragraph proposal, credited to the signed-in reader", async () => {
    const { w, sent } = editorPage();
    $<HTMLButtonElement>(w, "#p2 > button.tb-pedit").click();
    await tick();
    expect($<HTMLTextAreaElement>(w, "#tb-editor textarea.tb-ed-text").value).toBe(
      "Second paragraph, recieve.",
    );
    type(w, "Second paragraph, receive.");
    propose(w);
    expect($(w, "#tb-editor .tb-ed-who").textContent).toContain("@reader");
    expect(w.document.querySelector("#tb-ed-name, #tb-ed-email, #tb-ed-website")).toBeNull();
    // The summary is required: 10 to 500 characters, said before anything is sent.
    expect($(w, "label[for=tb-ed-msg]").textContent).toBe("What did you change, and why?");
    expect($(w, "#tb-ed-msg-hint").textContent).toMatch(/notified .* accept or decline/);
    $<HTMLFormElement>(w, "#tb-editor form").requestSubmit();
    summarise(w, "too short");
    $<HTMLFormElement>(w, "#tb-editor form").requestSubmit();
    await tick();
    expect(sent).toHaveLength(0);
    expect($(w, "#tb-ed-msg-err").textContent).toMatch(/at least 10 characters/);
    expect(w.document.activeElement).toBe($(w, "#tb-ed-msg"));
    summarise(w, "  Fixed the spelling of\n receive.  ");
    $<HTMLFormElement>(w, "#tb-editor form").requestSubmit();
    await tick();
    expect(sent[0]).toEqual({
      mode: "paragraph",
      path: "chapters/chapter-03.md",
      baseSha: SHA,
      startLine: 4,
      original: "Second paragraph, recieve.",
      replacement: "Second paragraph, receive.",
      paragraph: 2,
      title: "Edit ¶2 of chapter-03.md",
      summary: "Fixed the spelling of receive.",
      description: "",
      identity: ID.token,
    });
    expect(w.calls.map((c) => c[0])).toEqual(["page_editor_opened", "page_edit_submitted"]);
  });

  it("asks for GitHub sign-in before loading the source, and opens on the same paragraph after", async () => {
    const { w, gets } = editorPage(withSuggest, undefined, false);
    let popupUrl = "";
    (w as unknown as { open: unknown }).open = (u: string) => ((popupUrl = u), { close() {} });
    $<HTMLButtonElement>(w, "#p2 > button.tb-pedit").click();
    await tick();
    expect(gets).toEqual([]);
    expect(w.document.querySelector("#tb-editor textarea.tb-ed-text")).toBeNull();
    const gate = $(w, "#tb-editor .tb-ed-gate");
    expect(gate.textContent).toContain("Sign in to edit");
    expect(gate.textContent).toContain("No GitHub account?");
    const btn = [...gate.querySelectorAll("button")].find(
      (b) => b.textContent === "Sign in with GitHub",
    )!;
    expect(w.document.activeElement).toBe(btn);
    btn.click();
    expect(popupUrl).toBe(
      "https://fn.example/api/github-auth?origin=" + encodeURIComponent("https://book.example.org"),
    );
    // A message from anywhere but the function is ignored.
    w.dispatchEvent(
      new w.MessageEvent("message", {
        origin: "https://evil.example",
        data: { type: "tb-github-identity", ...ID },
      }) as never,
    );
    await tick();
    expect(gets).toEqual([]);
    w.dispatchEvent(
      new w.MessageEvent("message", {
        origin: "https://fn.example",
        data: { type: "tb-github-identity", ...ID },
      }) as never,
    );
    await tick();
    expect(gets[0]).toBe("https://fn.example/api/propose-edit?path=chapters%2Fchapter-03.md");
    expect(gets.slice(1)).toEqual([
      "https://fn.example/api/propose-edit?path=chapters%2Fchapter-03.md&pending=1",
    ]);
    expect($<HTMLTextAreaElement>(w, "#tb-editor textarea.tb-ed-text").value).toBe(
      "Second paragraph, recieve.",
    );
    expect(w.location.hash).toBe("#edit-2");
  });

  it("points a reader without GitHub at Suggest an edit, which needs no account", async () => {
    const { w } = editorPage(withSuggest, undefined, false);
    $<HTMLAnchorElement>(w, "a.edit-on-github").click();
    await tick();
    const link = [...w.document.querySelectorAll("#tb-editor .tb-ed-gate button")].find(
      (b) => b.textContent === "Suggest an edit",
    )!;
    link.click();
    await tick();
    expect(w.document.getElementById("tb-editor")).toBeNull();
    expect(w.document.getElementById("tb-suggest-overlay")).not.toBeNull();
  });

  it("is one history entry: Back, Escape and × return to the page where it was opened", async () => {
    const { w } = editorPage();
    const start = w.history.length;
    w.scrollTo(0, 640);
    for (const how of ["back", "escape", "x", "cancel"]) {
      $<HTMLButtonElement>(w, "#p2 > button.tb-pedit").click();
      await tick();
      expect(w.location.hash).toBe("#edit-2");
      expect(w.document.getElementById("tb-editor")).not.toBeNull();
      if (how === "back") await back(w);
      else if (how === "escape") {
        key(w, "Escape");
        await tick();
      } else {
        const sel = how === "x" ? "#tb-editor .tb-ed-x" : "#tb-editor .tb-ed-actions .tb-ed-btn";
        $<HTMLButtonElement>(w, sel).click();
        await tick();
      }
      expect(w.document.getElementById("tb-editor"), how).toBeNull();
      expect(w.location.href, how).toBe("https://book.example.org/chapters/chapter-03");
      expect(w.scrollY, how).toBe(640);
    }
    // Each open pushed one entry, and each close went back over it.
    expect(w.history.length).toBe(start + 1);
  });

  it("Back with unsaved text asks first, and keeps the text", async () => {
    const { w } = editorPage();
    $<HTMLAnchorElement>(w, "a.edit-on-github").click();
    await tick();
    expect(w.location.hash).toBe("#edit");
    type(w, "# T\n\nchanged\n");
    await back(w);
    expect(w.document.getElementById("tb-editor")).not.toBeNull();
    expect(w.location.hash).toBe("#edit");
    expect($(w, "#tb-editor .tb-ed-discard").hidden).toBe(false);
    expect($<HTMLTextAreaElement>(w, "#tb-editor textarea.tb-ed-text").value).toBe(
      "# T\n\nchanged\n",
    );
    [...w.document.querySelectorAll<HTMLButtonElement>("#tb-editor .tb-ed-discard button")]
      .find((b) => b.textContent === "Discard")!
      .click();
    await tick();
    expect(w.document.getElementById("tb-editor")).toBeNull();
    expect(w.location.hash).toBe("");
  });

  it("after a proposal, Back still returns to the page", async () => {
    const { w, sent } = editorPage();
    $<HTMLAnchorElement>(w, "a.edit-on-github").click();
    await tick();
    type(w, "# T\n\nchanged\n");
    propose(w);
    summarise(w, "Changed the body text.");
    $<HTMLFormElement>(w, "#tb-editor form").requestSubmit();
    await tick();
    expect(sent).toHaveLength(1);
    expect($(w, "#tb-editor .tb-ed-result").textContent).toContain("Proposal opened");
    await back(w);
    expect(w.document.getElementById("tb-editor")).toBeNull();
    expect(w.location.hash).toBe("");
  });

  it("reopens on a reload with #edit, with the page under it in history", async () => {
    const { w } = editorPage(withSuggest, "https://book.example.org/chapters/chapter-03#edit-2");
    await tick();
    expect($<HTMLTextAreaElement>(w, "#tb-editor textarea.tb-ed-text").value).toBe(
      "Second paragraph, recieve.",
    );
    expect(w.location.hash).toBe("#edit-2");
    await back(w);
    expect(w.document.getElementById("tb-editor")).toBeNull();
    expect(w.location.href).toBe("https://book.example.org/chapters/chapter-03");
    // Forward onto the entry opens it again.
    w.history.forward();
    await tick();
    expect(w.document.getElementById("tb-editor")).not.toBeNull();
  });

  it("a reload of its own entry reopens in place, with no second page entry", async () => {
    // The page, then the editor's entry on it (what a reload of #edit-2 finds).
    const w = new Window({
      url: "https://book.example.org/chapters/chapter-03",
    }) as unknown as Page;
    signedIn(w);
    w.history.pushState({ tbEditor: true }, "", "#edit-2");
    w.document.write(
      `<html><head></head><body>${render(withSuggest)}<p data-pnum="1">First paragraph.</p><p data-pnum="2">Second paragraph, recieve.</p></body></html>`,
    );
    (w as unknown as { fetch: unknown }).fetch = async () => ({
      ok: true,
      status: 200,
      json: async () => ({ content: SOURCE, sha: SHA, branch: "drafts" }),
    });
    w.eval(script);
    w.document.dispatchEvent(new w.CustomEvent("nav"));
    opened.push(w);
    await tick();
    expect($<HTMLTextAreaElement>(w, "#tb-editor textarea.tb-ed-text").value).toBe(
      "Second paragraph, recieve.",
    );
    expect(w.history.length).toBe(2);
    await back(w);
    expect(w.document.getElementById("tb-editor")).toBeNull();
    expect(w.location.href).toBe("https://book.example.org/chapters/chapter-03");
  });

  it("stamps what the page was built from, and says when drafts has moved on", async () => {
    const built = {
      ...withSuggest,
      sourceCommit: "c".repeat(40),
      sourceBlobs: { "chapters/chapter-03.md": "b".repeat(40) },
    };
    const html = render(built as unknown as Record<string, string>);
    expect(html).toContain('data-source-path="chapters/chapter-03.md"');
    expect(html).toContain(`data-source-commit="${"c".repeat(40)}"`);
    expect(html).toContain(`data-source-blob="${"b".repeat(40)}"`);

    const moved = editorPage(built);
    $<HTMLAnchorElement>(moved.w, "a.edit-on-github").click();
    await tick();
    const note = [...moved.w.document.querySelectorAll<HTMLElement>("#tb-editor .tb-ed-note")].find(
      (n) => n.textContent!.includes("waiting for review"),
    )!;
    expect(note.textContent).toBe(
      "This page has changes waiting for review; you’re editing the latest draft.",
    );
    expect(note.hidden).toBe(false);

    const same = editorPage({ ...built, sourceBlobs: { "chapters/chapter-03.md": SHA } });
    $<HTMLAnchorElement>(same.w, "a.edit-on-github").click();
    await tick();
    expect(
      [...same.w.document.querySelectorAll<HTMLElement>("#tb-editor .tb-ed-note")].every(
        (n) => n.hidden,
      ),
    ).toBe(true);
  });
});

describe("the History panel", () => {
  const REVISIONS = "https://fn.example/api/page-revision?book=b";
  const withHistory = { ...withSuggest, revisionEndpoint: REVISIONS };
  const renderPage = (opts: Record<string, string | boolean>) =>
    renderToString(
      EditOnGitHub(opts)({
        fileData: {
          relativePath: "chapters/chapter-03.md",
          filePath: "x",
          slug: "chapters/chapter-03",
        },
      } as unknown as QuartzComponentProps) as never,
    );
  const LIST = [
    {
      sha: "b".repeat(40),
      date: "2026-09-03T10:00:00Z",
      who: "a reader",
      reader: true,
      message: "Clearer",
      path: "chapters/chapter-03.md",
    },
    {
      sha: "a".repeat(40),
      date: "2026-09-01T10:00:00Z",
      who: "ann",
      message: "First",
      path: "chapters/ch3.md",
    },
  ];

  it("is 'Page history' with an endpoint, keeping GitHub's history as the no-script href", () => {
    const html = renderPage(withHistory);
    expect(html).toMatch(
      /class="tb-mi tb-history-link" href="https:\/\/github\.com\/o\/r\/commits\/main\/chapters\/chapter-03\.md"[^>]*><span class="tb-mi-t">Page history</,
    );
    expect(html).not.toContain("data-history=");
  });

  it("stays GitHub's history without an endpoint (editions) or with editor: false", () => {
    expect(renderPage(withSuggest)).toContain("Page history ↗");
    expect(renderPage({ ...withHistory, editor: false })).toContain("Page history ↗");
  });

  it("without scripts links the book's /history page, never GitHub", () => {
    const noscript = (html: string) => /<noscript>(.*?)<\/noscript>/.exec(html)?.[1] ?? "";
    const props = (allFiles: unknown[]) =>
      ({
        fileData: {
          relativePath: "chapters/chapter-03.md",
          filePath: "x",
          slug: "chapters/chapter-03",
        },
        allFiles,
      }) as unknown as QuartzComponentProps;
    const html = renderToString(EditOnGitHub(withHistory)(props([{ slug: "history" }])) as never);
    expect(noscript(html)).toBe('<a class="tb-hdr-plain" href="../history">Book history</a>');
    // No /history page: nothing, rather than a GitHub link.
    expect(renderToString(EditOnGitHub(withHistory)(props([])) as never)).not.toContain(
      "<noscript>",
    );
  });

  const ok = (body: unknown) => ({ ok: true, status: 200, json: async () => body });
  const btn = (w: Page, text: string, i = 0) =>
    [...w.document.querySelectorAll<HTMLButtonElement>("#tb-editor button")].filter(
      (b) => b.textContent === text,
    )[i]!;
  const rows = (w: Page) =>
    [...w.document.querySelectorAll<HTMLElement>("#tb-editor .tb-vrow")].filter((r) => !r.hidden);
  const V = (id: string, sha: string, extra: Record<string, unknown> = {}) => ({
    id,
    sha: sha.repeat(40),
    date: id.slice(0, 10),
    added: 2,
    removed: 1,
    changes: [],
    ...extra,
  });
  const HISTORY = {
    version: 2,
    releases: [{ tag: "v2026", date: "2026-09-02" }],
    declined: [],
    pages: [
      {
        path: "/chapters/chapter-03",
        source: "chapters/chapter-03.md",
        title: "Three",
        versions: [
          V("2026-09-05-2", "e", {
            base: "d".repeat(40),
            minor: true,
            added: 0,
            removed: 0,
            changes: [{ date: "2026-09-05", who: "Ann", role: "author", summary: "Bold a term" }],
          }),
          V("2026-09-05", "d", {
            base: "c".repeat(40),
            added: 12,
            removed: 3,
            changes: [
              {
                date: "2026-09-04",
                who: "a reader",
                role: "contributor",
                summary: "Clearer",
                sha: "r".repeat(40),
                pr: 7,
              },
              { date: "2026-09-04", who: "Ann", role: "author", summary: "Tidy" },
            ],
          }),
          V("2026-09-03", "c", {
            base: "a".repeat(40),
            changes: [{ date: "2026-09-03", who: "Cy", role: "editor", summary: "A section" }],
          }),
          V("2026-09-01", "a", { added: 40, removed: 0, path: "chapters/ch3.md" }),
        ],
        waiting: [
          { date: "2026-09-06", who: "Bo", role: "contributor", summary: "A typo", issue: 11 },
        ],
      },
    ],
  };
  const OPEN = {
    kind: "edit",
    number: 9,
    url: "https://github.com/o/r/pull/9",
    date: "2026-09-06",
    summary: "Fix a date",
    who: { name: "Dee" },
  };
  const withBook = (opts: Record<string, string | boolean>) =>
    renderToString(
      EditOnGitHub(opts)({
        fileData: {
          relativePath: "chapters/chapter-03.md",
          filePath: "x",
          slug: "chapters/chapter-03",
        },
        allFiles: [{ slug: "history" }],
      } as unknown as QuartzComponentProps) as never,
    );
  /** The page at `url` (an address the reader opened), with the function answering. */
  const at = (
    url: string,
    fetchImpl: (u: string) => Promise<unknown>,
    article = "<article><p>Today's text.</p></article>",
  ) => {
    const w = new Window({ url }) as unknown as Page;
    w.document.write(
      `<html><head></head><body>${withBook(withHistory)}<h1 class="article-title">Three</h1>${article}</body></html>`,
    );
    w.calls = [];
    w.eval("window.tbTrack = function () { window.calls.push([].slice.call(arguments)) }");
    w.localStorage.setItem("tb-contribute-explained", "1");
    (w as unknown as { fetch: unknown }).fetch = (u: unknown) => fetchImpl(String(u));
    w.eval(script);
    w.document.dispatchEvent(new w.CustomEvent("nav"));
    opened.push(w);
    return w;
  };
  const answers =
    (urls: string[], diff = { before: "One.\n\nOld two.\n", after: "One.\n\nNew two.\n" }) =>
    async (u: string) => {
      urls.push(u);
      if (u.endsWith("/.well-known/history.json")) return ok(HISTORY);
      if (u.includes("shas=")) return ok({ names: { ["r".repeat(40)]: "Jo Reader" } });
      if (u.includes("/api/history"))
        return ok({
          items: [OPEN],
          declined: [
            {
              kind: "suggestion",
              number: 6,
              url: "https://github.com/o/r/issues/6",
              date: "2026-09-04",
              proposed: "2026-09-03",
              summary: "Make it weirder",
              who: { name: "Ann R" },
              files: ["chapters/chapter-03.md"],
              reason: "Not this edition.",
              decliner: "Alec Gordon",
              comments: [
                {
                  id: 3,
                  member: "m-0a1b2c3d4e",
                  name: "Mo",
                  date: "2026-09-05T00:00:00Z",
                  text: "Agreed.",
                },
              ],
            },
          ],
        });
      if (u.includes("mode=version"))
        return ok({ html: "<p>Then one.</p><h2>References</h2><p>A ref.</p><script>x()</script>" });
      return ok({ ...diff, status: "compared" });
    };
  const PAGE_URL = "https://book.example.org/chapters/chapter-03";

  it("one row per published version: date, people with roles, summary, words, Read and Changes; minor hidden until asked", async () => {
    const urls: string[] = [];
    const w = at(PAGE_URL, answers(urls));
    $<HTMLAnchorElement>(w, "a.tb-history-link").click();
    await tick();
    // Dressed for readers: the page, not the repo, the file or the branch.
    const top = $(w, "#tb-editor .tb-hi-top").textContent ?? "";
    expect(top).toContain("Page history");
    expect(top).not.toMatch(/chapter-03\.md|\bmain\b|\bo\/r\b/);
    const shown = rows(w);
    expect(shown.map((r) => r.querySelector(".tb-vrow-date")!.textContent)).toEqual([
      "5 Sept 2026",
      "3 Sept 2026",
      "1 Sept 2026",
    ]);
    const first = shown[0]!;
    // "a reader" named from the function, one call for every such row.
    expect(first.querySelector(".tb-vrow-people")!.textContent).toBe(
      "Jo Reader Contributor, Ann Author",
    );
    expect(first.querySelector(".tb-vrow-sum")!.textContent).toBe("Clearer");
    expect(first.querySelector(".tb-words")!.textContent).toBe("+12 / −3 words");
    expect(first.querySelector(".tb-vrow-more summary")!.textContent).toBe("+1 more");
    expect(first.querySelector(".tb-vrow-more .tb-discussion")!.getAttribute("href")).toBe(
      "https://github.com/o/r/pull/7",
    );
    expect([...first.querySelectorAll(".tb-vrow-act > *")].map((a) => a.textContent)).toEqual([
      "Read",
      "Changes",
    ]);
    expect(first.querySelector(".tb-vrow-act a")!.getAttribute("href")).toBe("?version=2026-09-05");
    // Nothing else: no hashes, branches, file paths or counts of commits.
    const text = $(w, "#tb-editor").textContent ?? "";
    expect(text).not.toMatch(/[0-9a-f]{40}|\bdrafts\b|\.md\b|commits?/);
    expect(shown[2]!.querySelector(".tb-vrow-sum")!.textContent).toBe("First published");
    // The release between the versions it falls between.
    expect(
      [...$(w, "#tb-editor .tb-hi-list:not(.tb-hi-pending)").children].map((li) => li.className),
    ).toEqual(["tb-vrow", "tb-vrow", "tb-vrow", "tb-hi-release", "tb-vrow"]);
    // Show minor changes.
    const minor = $<HTMLInputElement>(w, "#tb-editor .tb-hi-minor input");
    minor.click();
    expect(rows(w)).toHaveLength(4);
    expect(rows(w)[0]!.querySelector(".tb-vrow-minor")!.textContent).toBe("minor");
    const names = new URL(urls.find((u) => u.includes("shas="))!);
    expect(names.searchParams.get("shas")).toBe("r".repeat(40));
    expect(w.calls.map((c) => c[0])).toEqual(["page_history_opened"]);
  });

  it("the notice: what is accepted and waiting, and what readers suggested, opening inline", async () => {
    const w = at(PAGE_URL, answers([]));
    $<HTMLAnchorElement>(w, "a.tb-history-link").click();
    await tick();
    const notice = $<HTMLButtonElement>(w, "#tb-editor .tb-hi-notice");
    expect(notice.textContent).toBe(
      "1 accepted change will appear in the next publish · 1 suggestion waiting for the authors",
    );
    const list = $(w, "#tb-editor .tb-hi-pending");
    expect(list.hidden).toBe(true);
    notice.click();
    expect(list.hidden).toBe(false);
    const items = [...list.querySelectorAll("li")].map((li) => li.textContent);
    expect(items[0]).toMatch(/A typo.*Accepted.*Bo Contributor.*6 Sept 2026.*discussion/);
    expect(items[1]).toMatch(/Fix a date.*Proposed edit.*Dee Contributor.*6 Sept 2026.*discussion/);
    expect(list.querySelector("a")!.getAttribute("href")).toBe("https://github.com/o/r/issues/11");
  });

  it("Changes: the diff against the version before, with ← Older / Newer → stepping, in the address", async () => {
    const urls: string[] = [];
    const w = at(PAGE_URL, answers(urls));
    $<HTMLAnchorElement>(w, "a.tb-history-link").click();
    await tick();
    btn(w, "Changes", 2).click(); // 3 Sept, after the 1 Sept version at its old path (0 is the hidden minor one)
    await tick();
    expect($(w, "#tb-editor .tb-hi-head").textContent).toBe(
      "Changes between 1 Sept 2026 and 3 Sept 2026",
    );
    expect(Object.fromEntries(new URL(urls.at(-1)!).searchParams)).toEqual({
      book: "b",
      sha: "c".repeat(40),
      base: "a".repeat(40),
      path: "chapters/chapter-03.md",
      bpath: "chapters/ch3.md",
    });
    expect(w.location.search).toBe("?changes=2026-09-03");
    // Only the changed paragraph, numbered, with its neighbour greyed.
    expect(
      [...w.document.querySelectorAll("#tb-editor .tb-rd-lines > .tb-rd-line")].map(
        (l) => l.textContent,
      ),
    ).toEqual(["¶1One.", "¶2OldNew two."]);
    btn(w, "Newer change →").click();
    await tick();
    expect($(w, "#tb-editor .tb-hi-head").textContent).toBe(
      "Changes between 3 Sept 2026 and 5 Sept 2026",
    );
    btn(w, "Newer change →").click();
    await tick();
    expect($(w, "#tb-editor .tb-hi-head").textContent).toBe(
      "Changes between 5 Sept 2026 and 5 Sept 2026 (the current version)",
    );
    expect(btn(w, "Newer change →").disabled).toBe(true);
    btn(w, "← Older change").click();
    btn(w, "← Older change").click();
    btn(w, "← Older change").click();
    await tick();
    expect($(w, "#tb-editor .tb-hi-head").textContent).toBe(
      "The first published version, 1 Sept 2026",
    );
    expect(btn(w, "← Older change").disabled).toBe(true);
    btn(w, "← Page history").click();
    expect(w.location.search).toBe("");
    expect(rows(w)).toHaveLength(3);
  });

  it("Compare: the newest and the one before by default; any two picked with the radios", async () => {
    const urls: string[] = [];
    const w = at(PAGE_URL, answers(urls));
    $<HTMLAnchorElement>(w, "a.tb-history-link").click();
    await tick();
    const radios = (col: string) => [
      ...w.document.querySelectorAll<HTMLInputElement>(`#tb-editor input[name="tb-hi-${col}"]`),
    ];
    expect(radios("to").find((r) => r.checked)!.value).toBe("2026-09-05");
    expect(radios("from").find((r) => r.checked)!.value).toBe("2026-09-03"); // the minor one is hidden
    expect(w.document.querySelectorAll("#tb-editor .tb-hi-cmp")).toHaveLength(2); // above and below
    const oldest = radios("from").find((r) => r.value === "2026-09-01")!;
    oldest.checked = true;
    oldest.dispatchEvent(new w.Event("change") as never);
    $<HTMLButtonElement>(w, "#tb-editor .tb-hi-cmp").click();
    await tick();
    expect($(w, "#tb-editor .tb-hi-head").textContent).toBe(
      "Changes between 1 Sept 2026 and 5 Sept 2026",
    );
    expect(new URL(urls.at(-1)!).searchParams.get("base")).toBe("a".repeat(40));
    expect(w.location.search).toBe("?compare=2026-09-01..2026-09-05");
    // Show whole page.
    $<HTMLButtonElement>(w, "#tb-editor .tb-rd-whole").click();
    expect($(w, "#tb-editor .tb-rd-whole").textContent).toBe("Show only what changed");
    // Stepping keeps the gap: one version back each.
    btn(w, "Newer change →").click();
    await tick();
    expect(w.location.search).toBe("?compare=2026-09-03..2026-09-05-2");
    expect($(w, "#tb-editor .tb-hi-head").textContent).toBe(
      "Changes between 3 Sept 2026 and 5 Sept 2026 (the current version)",
    );
  });

  it("Suggestions: open ones, and declined ones with who declined them, why and the comments", async () => {
    const w = at(PAGE_URL, answers([]));
    $<HTMLAnchorElement>(w, "a.tb-history-link").click();
    await tick();
    const tab = [...w.document.querySelectorAll<HTMLButtonElement>('#tb-editor [role="tab"]')];
    expect(tab.map((t) => t.textContent)).toEqual(["Versions", "Suggestions (2)"]);
    tab[1]!.click();
    expect($(w, "#tb-editor .tb-hi-list:not(.tb-hi-pending)").textContent).toContain("Fix a date");
    btn(w, "Declined (1)").click();
    const d = $(w, "#tb-editor .tb-hi-list:not(.tb-hi-pending)").textContent ?? "";
    expect(d).toContain("Make it weirder");
    expect(d).toContain("Declined by Alec Gordon");
    expect(d).toContain("Why it was declined: Not this edition.");
    expect(d).toContain("Agreed.");
  });

  it("?changes=<id> opens Page history on that diff; ?compare=<a>..<b> on those two", async () => {
    const w = at(`${PAGE_URL}?changes=2026-09-05`, answers([]));
    await tick();
    expect($(w, "#tb-editor .tb-hi-head").textContent).toBe(
      "Changes between 3 Sept 2026 and 5 Sept 2026",
    );
    const w2 = at(`${PAGE_URL}?compare=2026-09-01..2026-09-05`, answers([]));
    await tick();
    expect($(w2, "#tb-editor .tb-hi-head").textContent).toBe(
      "Changes between 1 Sept 2026 and 5 Sept 2026",
    );
  });

  it("?version=<id>: the old version in the page itself, under a banner that steps through time", async () => {
    const urls: string[] = [];
    const w = at(`${PAGE_URL}?version=2026-09-03`, answers(urls));
    expect(w.document.documentElement.classList.contains("tb-old-version")).toBe(true);
    await tick();
    expect($(w, "#tb-version-banner .tb-version-say").textContent).toBe(
      "You are reading this page as it was on 3 Sept 2026",
    );
    const nav = [...w.document.querySelectorAll<HTMLAnchorElement>("#tb-version-banner a")].map(
      (a) => [a.textContent, a.getAttribute("href")],
    );
    expect(nav).toEqual([
      ["← Older", "?version=2026-09-01"],
      ["Newer →", "?version=2026-09-05"],
      ["Show changes", "?changes=2026-09-03"],
      ["Back to current version", "/chapters/chapter-03"],
    ]);
    // Full loads: the old version is read from the address.
    expect(
      w.document
        .querySelector<HTMLAnchorElement>("#tb-version-banner a")!
        .hasAttribute("data-router-ignore"),
    ).toBe(true);
    const article = $(w, "article");
    expect(article.textContent).not.toContain("Today's text.");
    expect(article.querySelector("script")).toBeNull();
    // Paragraph numbers as the page numbers them: none in a reference list.
    expect([...article.querySelectorAll("[data-pnum]")].map((p) => [p.textContent, p.id])).toEqual([
      ["Then one.", "p1"],
    ]);
    expect(
      Object.fromEntries(new URL(urls.find((u) => u.includes("mode=version"))!).searchParams),
    ).toEqual({
      book: "b",
      mode: "version",
      sha: "c".repeat(40),
      path: "chapters/chapter-03.md",
    });
    expect(w.calls.map((c) => c[0])).toContain("page_version_read");
  });

  it("a version that isn't there, or can't be loaded, says so and keeps today's text", async () => {
    const w = at(`${PAGE_URL}?version=1999-01-01`, answers([]));
    await tick();
    expect($(w, "#tb-version-banner").textContent).toContain(
      "That version isn’t in this page’s history.",
    );
    expect($(w, "article").textContent).toContain("Today's text.");
    expect(w.document.documentElement.classList.contains("tb-old-version")).toBe(false);
    const w2 = at(`${PAGE_URL}?version=2026-09-03`, async (u) =>
      u.endsWith("history.json")
        ? ok(HISTORY)
        : {
            ok: false,
            status: 429,
            json: async () => ({ userMessage: "Too many versions opened." }),
          },
    );
    await tick();
    expect($(w2, "#tb-version-banner").textContent).toContain("Too many versions opened.");
    expect($(w2, "article").textContent).toContain("Today's text.");
  });

  it("says so, with GitHub's history as the way on, when the history can't be loaded", async () => {
    const w = at(PAGE_URL, async () => ({ ok: false, status: 500, json: async () => ({}) }));
    $<HTMLAnchorElement>(w, "a.tb-history-link").click();
    await tick();
    const alert = $(w, '#tb-editor [role="alert"]');
    expect(alert.textContent).toContain("This page’s history couldn’t be loaded just now.");
    expect(alert.querySelector("a")?.getAttribute("href")).toBe(
      "https://github.com/o/r/commits/main/chapters/chapter-03.md",
    );
    key(w, "Escape");
    expect($(w, "#tb-editor")).toBeNull();
  });
});
