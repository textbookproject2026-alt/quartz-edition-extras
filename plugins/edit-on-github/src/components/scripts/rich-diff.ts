/**
 * What changed, as a reader sees it: the History panel's diff with the front
 * matter dropped and each line's Markdown shown as formatting (headings, bold,
 * italics, links, lists, quotes) instead of its marks. Lines are compared as
 * source (so a bold line turned into a heading still counts as changed); words
 * within a changed line are compared as the text a reader sees, and the removed
 * and added words are <del> and <ins>.
 *
 * Only the changed paragraphs show, numbered as the page numbers them, with a greyed
 * neighbour either side; "Show whole page" shows the rest.
 *
 * Line-by-line on purpose: a block that spans lines (a table, a fenced code
 * block) shows line by line as text, not as the rendered block.
 */
import { el } from "./editor";
import { diff, pairs, splitBlocks, tokens } from "./source";

/** The page's text without its front matter (the --- block at the top). */
export const body = (md: string): string => {
  const m = /^---\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/.exec(md);
  return m ? md.slice(m[0].length) : md;
};

interface Style {
  b?: boolean;
  i?: boolean;
  code?: boolean;
  link?: boolean;
  sup?: boolean;
}
/** A word or a run of spaces, with its formatting. */
export interface Run {
  v: string;
  s: Style;
}
export interface Line {
  kind: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "li" | "quote" | "note" | "rule" | "blank";
  /** A list item's or a footnote's marker: "•", "3.", "1". */
  marker?: string;
  runs: Run[];
}

const wordRuns = (text: string, s: Style): Run[] => tokens(text).map((v) => ({ v, s: { ...s } }));

/** Inline Markdown to runs: the marks go, their formatting stays. */
export const inline = (text: string, base: Style = {}): Run[] => {
  const out: Run[] = [];
  const s: Style = { ...base };
  let buf = "";
  const flush = () => {
    if (buf) out.push(...wordRuns(buf, s));
    buf = "";
  };
  const wordChar = (c: string | undefined) => !!c && /[\p{L}\p{N}]/u.test(c);
  for (let i = 0; i < text.length; ) {
    const rest = text.slice(i);
    let m: RegExpExecArray | null;
    if (rest[0] === "\\" && rest.length > 1) {
      buf += rest[1];
      i += 2;
    } else if ((m = /^`([^`]+)`/.exec(rest))) {
      flush();
      out.push(...wordRuns(m[1]!, { ...s, code: true }));
      i += m[0].length;
    } else if ((m = /^!?\[\[([^\]|#]*)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]/.exec(rest))) {
      flush();
      const shown = m[2] ?? m[1]!.split("/").pop() ?? m[1]!;
      out.push(...wordRuns(shown, { ...s, link: true }));
      i += m[0].length;
    } else if ((m = /^!\[([^\]]*)\]\([^)]*\)/.exec(rest))) {
      flush();
      out.push(...wordRuns(`(image${m[1] ? `: ${m[1]}` : ""})`, { ...s, i: true }));
      i += m[0].length;
    } else if ((m = /^\[\^([^\]]+)\]/.exec(rest))) {
      flush();
      out.push({ v: m[1]!, s: { ...s, sup: true } });
      i += m[0].length;
    } else if ((m = /^\[([^\]]+)\]\([^)]*\)/.exec(rest))) {
      flush();
      out.push(...inline(m[1]!, { ...s, link: true }));
      i += m[0].length;
    } else if ((m = /^<\/?[a-zA-Z][^>]*>/.exec(rest))) {
      flush(); // HTML tags: the text between them stays
      i += m[0].length;
    } else if (rest.startsWith("**") || rest.startsWith("__")) {
      const mark = rest.slice(0, 2);
      if (s.b || text.indexOf(mark, i + 2) > i + 2) {
        flush();
        s.b = !s.b;
      } else buf += mark;
      i += 2;
    } else if (
      (rest[0] === "*" || rest[0] === "_") &&
      // _ inside a word (snake_case) is a letter, not a mark
      !(rest[0] === "_" && wordChar(text[i - 1]) && wordChar(text[i + 1]))
    ) {
      if (s.i || text.indexOf(rest[0], i + 1) > i + 1) {
        flush();
        s.i = !s.i;
      } else buf += rest[0];
      i += 1;
    } else {
      buf += rest[0];
      i += 1;
    }
  }
  flush();
  return out;
};

/** One source line: its block kind from the leading mark, the rest as runs. */
export const parseLine = (line: string): Line => {
  let m: RegExpExecArray | null;
  if (!line.trim()) return { kind: "blank", runs: [] };
  if (/^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(line)) return { kind: "rule", runs: [] };
  if ((m = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line)))
    return { kind: `h${m[1]!.length}` as Line["kind"], runs: inline(m[2]!) };
  if ((m = /^\s*([-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?(.*)$/.exec(line)))
    return {
      kind: "li",
      marker: /\d/.test(m[1]!) ? m[1]!.replace(")", ".") : "•",
      runs: inline(m[2]!),
    };
  if ((m = /^\s{0,3}>\s?(.*)$/.exec(line))) return { kind: "quote", runs: inline(m[1]!) };
  if ((m = /^\[\^([^\]]+)\]:\s*(.*)$/.exec(line)))
    return { kind: "note", marker: m[1]!, runs: inline(m[2]!) };
  return { kind: "p", runs: inline(line) };
};

/** A run as DOM: its text inside its formatting. */
const runNode = (r: Run): Node => {
  let n: Node = document.createTextNode(r.v);
  if (r.s.code) n = el("code", {}, n);
  if (r.s.i) n = el("em", {}, n);
  if (r.s.b) n = el("strong", {}, n);
  if (r.s.link) n = el("span", { class: "tb-rd-link" }, n);
  if (r.s.sup) n = el("sup", {}, n);
  return n;
};

/** A run as it was ("="), removed ("-") or added ("+"). */
type Part = { run: Run; t: "=" | "-" | "+" };

/**
 * One paragraph's row, as track changes: kept runs as they are, removed ones struck
 * in <del>, added ones in <ins>, in reading order. A paragraph only removed is all
 * <del>, one only added all <ins>.
 */
const row = (line: Line, parts: Part[]) => {
  const t = parts.some((p) => p.t !== "=")
    ? parts.every((p) => p.t !== "+")
      ? " tb-ed-del"
      : parts.every((p) => p.t !== "-")
        ? " tb-ed-add"
        : " tb-ed-mod"
    : "";
  const text = el("div", { class: "tb-rd-text" });
  if (line.marker) text.append(el("span", { class: "tb-rd-marker", text: line.marker }));
  let wrap: HTMLElement | null = null;
  for (const { run, t: k } of parts) {
    if (k === "=") {
      wrap = null;
      text.append(runNode(run));
      continue;
    }
    const tag = k === "-" ? "DEL" : "INS";
    if (wrap?.tagName !== tag) {
      wrap = el(k === "-" ? "del" : "ins");
      text.append(wrap);
    }
    wrap.append(runNode(run));
  }
  return el("div", { class: `tb-rd-line tb-rd-${line.kind}${t}` }, text);
};

const whole = (runs: Run[], t: Part["t"]): Part[] => runs.map((run) => ({ run, t }));

/** A removed paragraph and the one it became, as one paragraph of track changes. */
const tracked = (was: Line, now: Line): HTMLElement => {
  const x = was.runs;
  const y = now.runs;
  const parts: Part[] = [];
  let i = 0;
  let j = 0;
  for (const w of diff(
    x.map((r) => r.v),
    y.map((r) => r.v),
  ))
    parts.push(
      w.t === "-"
        ? { run: x[i++]!, t: "-" }
        : w.t === "+"
          ? { run: y[j++]!, t: "+" }
          : (i++, { run: y[j++]!, t: "=" }),
    );
  return row(now, parts);
};

const REFERENCE_HEADING =
  /^(?:[\d.]+\s+)?(?:references|reference list|bibliography|works cited|literature cited)\s*:?$/i;

/**
 * Each body line's paragraph number, as the reader numbers the page (edition-
 * integrations' numberParagraphs): running-text paragraphs only, not headings, lists,
 * quotes, tables or a reference list's entries. Line index (in `md`, which has no
 * front matter) -> ¶n.
 */
export const paraNumbers = (md: string): Map<number, number> => {
  const out = new Map<number, number>();
  let n = 0;
  let refsRank = 0;
  for (const b of splitBlocks(md)) {
    const h = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/.exec(b.text.split("\n")[0]!);
    if (h) {
      const rank = h[1]!.length;
      if (refsRank && rank <= refsRank) refsRank = 0;
      if (REFERENCE_HEADING.test(h[2]!.replace(/[*_`]/g, "").trim())) refsRank = rank;
      continue;
    }
    if (!b.ordinal || refsRank) continue;
    n++;
    b.text.split("\n").forEach((_l, k) => out.set(b.start + k, n));
  }
  return out;
};

/** One line of the comparison: drawn, whether it changed, and its ¶ (in the newer text, or the older for one removed). */
interface Item {
  node: HTMLElement;
  changed: boolean;
  n: number | null;
  gone: boolean;
}

const items = (a: string, b: string): Item[] => {
  const A = a.split("\n");
  const B = b.split("\n");
  const na = paraNumbers(a);
  const nb = paraNumbers(b);
  const ops = diff(A, B);
  const out: Item[] = [];
  let i = 0;
  let j = 0;
  for (let k = 0; k < ops.length; ) {
    const op = ops[k]!;
    if (op.t === "=") {
      if (op.v.trim()) {
        const line = parseLine(op.v);
        out.push({
          node: row(line, whole(line.runs, "=")),
          changed: false,
          n: nb.get(j) ?? null,
          gone: false,
        });
      }
      i++;
      j++;
      k++;
      continue;
    }
    // A run of removed lines then added ones, in reading order: each added paragraph
    // with the removed one it came from (removed ones before it struck first), new ones
    // alone, removed ones left over at the end. Blank lines only separate paragraphs.
    const dels: { v: string; at: number }[] = [];
    const adds: { v: string; at: number }[] = [];
    while (ops[k]?.t === "-") {
      if (ops[k]!.v.trim()) dels.push({ v: ops[k]!.v, at: i });
      i++;
      k++;
    }
    while (ops[k]?.t === "+") {
      if (ops[k]!.v.trim()) adds.push({ v: ops[k]!.v, at: j });
      j++;
      k++;
    }
    const from = new Map(
      pairs(
        dels.map((d) => d.v),
        adds.map((d) => d.v),
      ).map(([x, y]) => [y, x]),
    );
    const gone = (x: number) => {
      const l = parseLine(dels[x]!.v);
      out.push({
        node: row(l, whole(l.runs, "-")),
        changed: true,
        n: na.get(dels[x]!.at) ?? null,
        gone: true,
      });
    };
    let x = 0;
    adds.forEach((add, y) => {
      const now = parseLine(add.v);
      const n = nb.get(add.at) ?? null;
      const was = from.get(y);
      if (was === undefined)
        return void out.push({
          node: row(now, whole(now.runs, "+")),
          changed: true,
          n,
          gone: false,
        });
      for (; x < was; x++) gone(x);
      out.push({ node: tracked(parseLine(dels[was]!.v), now), changed: true, n, gone: false });
      x = was + 1;
    });
    for (; x < dels.length; x++) gone(x);
  }
  return out;
};

/**
 * What changed between two versions of a page, as track changes in the page's own
 * type (the authors' review looks the same): front matter dropped, Markdown shown as
 * formatting, removed words struck in red, added ones in green. Only the changed
 * paragraphs, each with its ¶ number and one greyed paragraph either side for
 * context, until "Show whole page". Paragraphs wrap; nothing scrolls sideways.
 */
export const renderRichDiff = (
  before: string,
  after: string,
  opts: { whole?: boolean } = {},
): HTMLElement => {
  const box = el("div", { class: "tb-ed-diff tb-rd" });
  const a = body(before);
  const b = body(after);
  const all = items(a, b);
  if (!all.some((it) => it.changed)) {
    box.append(
      el("p", {
        class: "tb-ed-panel tb-ed-muted",
        text:
          a !== b || before === after
            ? "No changes to the text."
            : "Only the page’s details (such as its title or topic) changed; the text is the same.",
      }),
    );
    return box;
  }
  for (const [k, it] of all.entries()) {
    if (!it.n || (all[k - 1]?.n === it.n && all[k - 1]?.gone === it.gone)) continue;
    it.node.prepend(
      el("span", {
        class: "tb-rd-pnum",
        "aria-label": it.gone ? `Was paragraph ${it.n}` : `Paragraph ${it.n}`,
        text: it.gone ? `was ¶${it.n}` : `¶${it.n}`,
      }),
    );
  }
  const toggle = el("button", { type: "button", class: "tb-rd-whole", "aria-pressed": "false" });
  const lines = el("div", { class: "tb-rd-lines" });
  const draw = (wholePage: boolean) => {
    toggle.setAttribute("aria-pressed", String(wholePage));
    toggle.textContent = wholePage ? "Show only what changed" : "Show whole page";
    lines.textContent = "";
    // Context: the whole paragraph either side of a change (a paragraph may be several source lines).
    const ctx = new Set<number>();
    all.forEach((it, k) => {
      if (it.changed) return;
      if (all[k - 1]?.changed || all[k + 1]?.changed) ctx.add(k);
    });
    for (const k of [...ctx]) {
      const n = all[k]!.n;
      if (n === null) continue;
      for (let j = k - 1; j >= 0 && !all[j]!.changed && all[j]!.n === n; j--) ctx.add(j);
      for (let j = k + 1; j < all.length && !all[j]!.changed && all[j]!.n === n; j++) ctx.add(j);
    }
    let last = -1;
    all.forEach((it, k) => {
      it.node.classList.toggle("tb-rd-ctx", !it.changed && !wholePage);
      if (!wholePage && !it.changed && !ctx.has(k)) return;
      if (!wholePage && k > last + 1)
        lines.append(el("div", { class: "tb-rd-gap", "aria-hidden": "true", text: "⋯" }));
      lines.append(it.node);
      last = k;
    });
    if (!wholePage && last < all.length - 1)
      lines.append(el("div", { class: "tb-rd-gap", "aria-hidden": "true", text: "⋯" }));
  };
  toggle.addEventListener("click", () => draw(toggle.getAttribute("aria-pressed") !== "true"));
  box.append(el("div", { class: "tb-rd-bar" }, toggle), lines);
  draw(!!opts.whole);
  return box;
};
