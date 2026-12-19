import { afterEach, describe, expect, it } from "vitest";
import { Window } from "happy-dom";
import type { VNode } from "preact";
import { EditionIntegrations } from "../src/index";
import { createCtx } from "./helpers";

type ScriptProps = {
  src?: string;
  dangerouslySetInnerHTML?: { __html: string };
};

const headOf = (userOpts: Parameters<typeof EditionIntegrations>[0] = {}): VNode[] => {
  const plugin = EditionIntegrations(userOpts);
  const resources = plugin.externalResources?.(createCtx());
  return (resources?.additionalHead ?? []) as VNode[];
};

const inlineScripts = (head: VNode[]): string[] =>
  head
    .filter((node) => node.type === "script")
    .map((node) => (node.props as ScriptProps).dangerouslySetInnerHTML?.__html)
    .filter((html): html is string => typeof html === "string");

const srcs = (head: VNode[]): string[] =>
  head
    .map((node) => (node.props as ScriptProps).src)
    .filter((src): src is string => typeof src === "string");

/** The one inline script that boots the Hypothes.is client. */
const loader = (head: VNode[]): string => {
  const found = inlineScripts(head).filter((html) => html.includes("__editionIntegrations"));
  expect(found).toHaveLength(1);
  return found[0]!;
};

describe("EditionIntegrations head injection", () => {
  it("boots Hypothes.is exactly once per page load, from the loader alone", () => {
    const head = headOf();
    // A static tag alongside the loader's would be a second client, whose
    // connection the host frame refuses — leaving a present-but-dead sidebar.
    expect(srcs(head)).not.toContain("https://hypothes.is/embed.js");

    const runtime = loader(head);
    expect(runtime.match(/hypothes\.is\/embed\.js/g)).toHaveLength(1);
    expect(runtime).toContain("if (window.__editionIntegrations) return");
  });

  it("keeps no SPA-navigation machinery — editions run with enableSPA: false", () => {
    const runtime = loader(headOf());
    // Full page loads re-run this script from scratch, so there is nothing to
    // re-inject, persist across a route swap, or health-check.
    expect(runtime).not.toContain("addEventListener");
    expect(runtime).not.toContain("data-persist");
    expect(runtime).not.toContain("hypothesis-sidebar");
    expect(runtime).not.toContain("annotator+html");
  });

  it("ships no [edition-hyp] tracing", () => {
    for (const script of inlineScripts(headOf({ plausibleScriptSrc: "https://x/pa-t.js" }))) {
      expect(script).not.toContain("[edition-hyp]");
      expect(script).not.toContain("console.log");
    }
  });

  it("sets window.hypothesisConfig before loading the client", () => {
    // The loader runs during parse, so config must already be on window by then.
    const scripts = inlineScripts(headOf());
    const configAt = scripts.findIndex((html) => html.includes("window.hypothesisConfig"));
    const loaderAt = scripts.findIndex((html) => html.includes("__editionIntegrations"));
    expect(configAt).toBeGreaterThanOrEqual(0);
    expect(loaderAt).toBeGreaterThan(configAt);
  });

  it("preserves the first-party Hypothes.is flow", () => {
    const config = inlineScripts(headOf()).find((html) => html.includes("hypothesisConfig"));
    expect(config).toContain("openSidebar: false");
    expect(config).toContain("showHighlights: 'always'");
    expect(config).not.toContain("groupsAllowlist");
    expect(config).not.toContain("services");
  });
});

describe("Hypothes.is without the public layer (books)", () => {
  const configOf = (opts: Record<string, unknown>) =>
    inlineScripts(headOf(opts)).find((html) => html.includes("hypothesisConfig"));

  it("with the anchor group: that group and the class groups only, highlights off", () => {
    const config = configOf({
      publicAnnotations: false,
      hypothesisGroupId: "  anchor1  ",
      hypothesisGroups: ["class1", "", "__CLASS__"],
    })!;
    // `group` only takes effect from the JSON config (window.hypothesisConfig's is ignored).
    expect(config).not.toContain("group:");
    const json = headOf({ publicAnnotations: false, hypothesisGroupId: "  anchor1  " }).filter(
      (n) => (n.props as { class?: string }).class === "js-hypothesis-config",
    );
    expect(json.map((n) => (n.props as { type?: string }).type)).toEqual(["application/json"]);
    expect(inlineScripts(json)).toEqual(['{"group":"anchor1"}']);
    // Editions (the public layer): no JSON config.
    expect(headOf({}).some((n) => (n.props as { class?: string }).class === "js-hypothesis-config")).toBe(false);
    expect(config).toContain('groupsAllowlist: ["anchor1","class1"]');
    expect(config).toContain("showHighlights: 'never'");
    expect(config).not.toContain("services");
    expect(srcs(headOf({ publicAnnotations: false, hypothesisGroupId: "anchor1" })).length).toBe(
      srcs(headOf()).length,
    );
  });

  it("without it: no client, nothing that drives or counts one", () => {
    for (const hypothesisGroupId of ["", "   ", "__GROUP_ID__"]) {
      const scripts = inlineScripts(headOf({ publicAnnotations: false, hypothesisGroupId }));
      for (const marker of ["hypothesisConfig", "embed.js", "tbAnnotations =", "api.hypothes.is"])
        expect(scripts.some((html) => html.includes(marker)), marker).toBe(false);
    }
  });

  it("waiting for the group: Contribute is told margin comments are coming; never on a book with the group or an edition", () => {
    const flag = (opts: Record<string, unknown>) => inlineScripts(headOf(opts)).includes("window.tbCommentsComing = true");
    expect(flag({ publicAnnotations: false })).toBe(true);
    expect(flag({ publicAnnotations: false, hypothesisGroupId: "anchor1" })).toBe(false);
    expect(flag({})).toBe(false);
  });

  it("an edition's group id alone changes nothing: the public layer stays", () => {
    expect(configOf({ hypothesisGroupId: "abc123" })).not.toContain("groupsAllowlist");
  });
});

describe("Plausible", () => {
  it("is omitted entirely when unconfigured", () => {
    const head = headOf();
    expect(srcs(head).some((src) => src.includes("plausible"))).toBe(false);
    expect(inlineScripts(head).some((html) => html.includes("plausible"))).toBe(false);
  });

  it("records one pageview per full page load via the script's own autocapture", () => {
    const head = headOf({ plausibleScriptSrc: "https://plausible.io/js/pa-test.js" });
    const init = inlineScripts(head).find((html) => html.includes("plausible.init("));

    expect(srcs(head)).toContain("https://plausible.io/js/pa-test.js");
    // Stock init: autoCapturePageviews defaults to true, and pa-*.js fires a
    // pageview when it loads. With enableSPA: false that is exactly one per
    // navigation, so nothing fires pageviews by hand any more.
    expect(init).toContain("window.plausible.init()");
    expect(init).not.toContain("autoCapturePageviews");
    for (const script of inlineScripts(head)) {
      expect(script).not.toContain('plausible("pageview")');
    }
  });

  it("queues calls made before pa-*.js lands", () => {
    const head = headOf({ plausibleScriptSrc: "https://plausible.io/js/pa-test.js" });
    const init = inlineScripts(head).find((html) => html.includes("plausible.init("));
    expect(init).toContain("window.plausible.q = window.plausible.q || []");
  });

  it("puts design.yaml's fonts and stylesheet first in the head", () => {
    const head = headOf();
    // The text face preloaded, then the book's own fonts.css (no Google Fonts).
    expect(head[0]?.props).toMatchObject({
      rel: "preload",
      href: "/static/fonts/source-serif-4-latin-opsz-normal.woff2",
      as: "font",
      type: "font/woff2",
    });
    expect(head[1]?.props).toMatchObject({ rel: "stylesheet", href: "/static/fonts/fonts.css" });
    expect(head[2]?.type).toBe("style");
    const css = (head[2]?.props as ScriptProps).dangerouslySetInnerHTML?.__html ?? "";
    expect(css).toContain("--secondary: #52562F;");
    expect(css).toContain("@media print");
  });
});

describe("Hypothes.is loads on page load at every width", () => {
  type Win = Window & { eval: (code: string) => unknown; [k: string]: unknown };
  const wins: Win[] = [];
  afterEach(async () => {
    while (wins.length) await wins.pop()!.happyDOM.close();
  });

  it("loads the client once, collapsed, and marks the page so phones keep room for it", () => {
    const w = new Window({
      url: "https://book.example.org/x",
      settings: { disableJavaScriptFileLoading: true, disableIframePageLoading: true },
    }) as unknown as Win;
    wins.push(w);
    w.document.write("<html><head></head><body></body></html>");
    const scripts = inlineScripts(headOf());
    w.eval(scripts.find((html) => html.includes("window.hypothesisConfig"))!);
    w.eval(loader(headOf()));
    w.eval(loader(headOf())); // a second evaluation must not add a second client
    expect(w.document.querySelectorAll("script[data-edition-hypothesis]")).toHaveLength(1);
    expect((w.hypothesisConfig as () => { openSidebar: boolean })().openSidebar).toBe(false);
    expect(w.document.documentElement.classList.contains("tb-hypothesis-on")).toBe(true);
  });

  it("loads no client at all for a reader who turned public annotations off (C)", () => {
    const w = new Window({
      url: "https://book.example.org/x",
      settings: { disableJavaScriptFileLoading: true, disableIframePageLoading: true },
    }) as unknown as Win;
    wins.push(w);
    w.document.write("<html><head></head><body></body></html>");
    w.localStorage.setItem("tb-annotations", "off");
    const scripts = inlineScripts(headOf());
    // The phone layout's width, then the settings, first in the head.
    expect(scripts[0]).toContain("800px");
    expect(scripts[1]).toContain("window.tbPrefs");
    w.eval(scripts[1]!);
    w.eval(loader(headOf()));
    expect(w.document.querySelectorAll("script[data-edition-hypothesis]")).toHaveLength(0);
    expect(w.document.documentElement.classList.contains("tb-hypothesis-on")).toBe(false);
    expect(typeof w.tbLoadHypothesis).toBe("function");
  });

  it("loads no client on an old version of the page (?version=<id>): its comments are on today's text", () => {
    const w = new Window({
      url: "https://book.example.org/x?version=2026-04-12",
      settings: { disableJavaScriptFileLoading: true, disableIframePageLoading: true },
    }) as unknown as Win;
    wins.push(w);
    w.document.write("<html><head></head><body></body></html>");
    w.eval(loader(headOf()));
    expect(w.document.querySelectorAll("script[data-edition-hypothesis]")).toHaveLength(0);
  });

  it("reports the open sidebar's width as --tb-hypothesis-width (B)", () => {
    const w = new Window({ url: "https://book.example.org/x" }) as unknown as Win;
    wins.push(w);
    w.document.write("<html><head></head><body></body></html>");
    w.eval(inlineScripts(headOf()).find((html) => html.includes("window.hypothesisConfig"))!);
    const cfg = (w.hypothesisConfig as () => { onLayoutChange: (l: object) => void })();
    cfg.onLayoutChange({ expanded: true, width: 428.4, height: 900 });
    const root = w.document.documentElement;
    expect(root.style.getPropertyValue("--tb-hypothesis-width")).toBe("428px");
    expect(root.classList.contains("tb-hypothesis-expanded")).toBe(true);
    cfg.onLayoutChange({ expanded: false, width: 33, height: 900 });
    expect(root.style.getPropertyValue("--tb-hypothesis-width")).toBe("0px");
    expect(root.classList.contains("tb-hypothesis-expanded")).toBe(false);
  });
});

describe("the explorer's order", () => {
  it("with no order (the default), still adds the script, for folder titles only", () => {
    const found = inlineScripts(headOf()).filter((html) => html.includes("mapFn"));
    expect(found).toHaveLength(1);
    expect(found[0]).toContain("var ORDER = []");
  });

  it("adds the script carrying the order when one is set", () => {
    const head = headOf({ explorerOrder: ["chapters/introduction"] });
    const found = inlineScripts(head).filter((html) => html.includes("sortFn"));
    expect(found).toHaveLength(1);
    expect(found[0]).toContain('["chapters/introduction"]');
  });
});
