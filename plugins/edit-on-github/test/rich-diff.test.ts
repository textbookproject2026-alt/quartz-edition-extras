// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import {
  body,
  inline,
  paraNumbers,
  parseLine,
  renderRichDiff,
} from "../src/components/scripts/rich-diff";

const FM = '---\ntitle: "Introduction"\ntopic: "methods"\n---\n';

describe("the History panel's What changed, as the page shows it", () => {
  it("drops the front matter", () => {
    expect(body(`${FM}\n# Intro\n`)).toBe("\n# Intro\n");
    expect(body("No front matter\n")).toBe("No front matter\n");
  });

  it("turns Markdown marks into formatting", () => {
    const text = (s: string) =>
      inline(s)
        .map((r) => r.v)
        .join("");
    expect(
      text("Some **bold** and *italic* and [a link](https://x) and [[chapters/two|Two]]"),
    ).toBe("Some bold and italic and a link and Two");
    expect(inline("**bold**").every((r) => r.s.b)).toBe(true);
    expect(inline("*it*")[0]!.s.i).toBe(true);
    expect(text("snake_case_name stays")).toBe("snake_case_name stays");
    expect(text("a lone * star")).toBe("a lone * star");
    expect(parseLine("## Two").kind).toBe("h2");
    expect(parseLine("- item").marker).toBe("•");
    expect(parseLine("> quoted").kind).toBe("quote");
  });

  it("shows no marks and no front matter, with removed and added words marked", () => {
    const box = renderRichDiff(
      `${FM}\n**Introduction**\n\nThe old text stays here.\n`,
      `---\ntitle: "Intro"\n---\n\n# Introduction\n\nThe new text stays here.\n`,
    );
    const shown = box.textContent ?? "";
    expect(shown).not.toMatch(/\*\*|#|---|title:|topic:/);
    // A bold line made a heading: removed as bold, added as a heading.
    expect(box.querySelector(".tb-ed-del strong")?.textContent).toBe("Introduction");
    expect(box.querySelector(".tb-ed-add.tb-rd-h1")?.textContent).toContain("Introduction");
    // Within the changed sentence only the changed word is marked.
    expect([...box.querySelectorAll("del")].map((d) => d.textContent)).toContain("old");
    expect([...box.querySelectorAll("ins")].map((d) => d.textContent)).toContain("new");
  });

  it("shows only the changed paragraphs, each with its ¶, a greyed one either side, until Show whole page", () => {
    const before = "One.\n\nTwo.\n\nThree.\n\nFour.\n\nOld five.\n";
    const box = renderRichDiff(before, before.replace("Old five", "New five"));
    const lines = () => [...box.querySelectorAll(".tb-rd-lines > .tb-rd-line")];
    // The change and the paragraph before it (greyed); the rest folded.
    expect(lines().map((r) => r.textContent)).toEqual(["¶4Four.", "¶5OldNew five."]);
    expect(lines()[0]!.classList.contains("tb-rd-ctx")).toBe(true);
    expect(lines()[1]!.classList.contains("tb-rd-ctx")).toBe(false);
    expect(box.querySelector(".tb-rd-lines > .tb-rd-gap")).not.toBeNull();
    // One paragraph of track changes, not a removed line and an added one.
    expect(box.querySelector(".tb-ed-mod del")?.textContent).toBe("Old");
    expect(box.querySelector(".tb-ed-mod ins")?.textContent).toBe("New");
    const whole = box.querySelector<HTMLButtonElement>(".tb-rd-whole")!;
    expect(whole.textContent).toBe("Show whole page");
    whole.click();
    expect(whole.getAttribute("aria-pressed")).toBe("true");
    expect(lines()).toHaveLength(5);
    expect(box.querySelector(".tb-rd-ctx")).toBeNull();
    expect(
      renderRichDiff(before, before.replace("Old five", "New five"), {
        whole: true,
      }).querySelectorAll(".tb-rd-line"),
    ).toHaveLength(5);
  });

  it("numbers paragraphs as the page does: not headings, lists or a reference list", () => {
    expect([
      ...paraNumbers(
        "# T\n\nOne\nstill one.\n\n- a list\n\nTwo.\n\n## References\n\nA ref.\n\n## After\n\nThree.\n",
      ),
    ]).toEqual([
      [2, 1],
      [3, 1],
      [7, 2],
      [15, 3],
    ]);
    // A removed paragraph keeps the number it had.
    const box = renderRichDiff("One.\n\nGone now entirely.\n\nThree.\n", "One.\n\nThree.\n");
    expect(box.querySelector(".tb-ed-del .tb-rd-pnum")?.textContent).toBe("was ¶2");
  });

  it("pairs an edited paragraph with what it became even when a new one comes before it", () => {
    const was = "Soil forms slowly from weathered rock over many years.";
    const box = renderRichDiff(
      `${was}\n`,
      `A whole new paragraph about something else.\n\n${was.replace("slowly", "very slowly")}\n`,
    );
    const rows = [...box.querySelectorAll(".tb-rd-line")];
    expect(rows.map((r) => r.className.replace("tb-rd-line tb-rd-p ", ""))).toEqual([
      "tb-ed-add",
      "tb-ed-add",
    ]);
    expect([...rows[1]!.querySelectorAll("ins")].map((i) => i.textContent)).toEqual(["very "]);
    expect(rows[1]!.querySelector("del")).toBeNull();
    expect(rows[1]!.querySelector(".tb-rd-text")!.textContent).toBe(
      was.replace("slowly", "very slowly"),
    );
  });

  it("says when only the front matter changed", () => {
    expect(renderRichDiff(`${FM}Text\n`, `---\ntitle: "X"\n---\nText\n`).textContent).toBe(
      "Only the page’s details (such as its title or topic) changed; the text is the same.",
    );
  });
});

describe("context in the diff", () => {
  it("is the whole paragraph either side, however many source lines it has, numbered once", () => {
    const before = "First para\nwraps here.\n\nOld word here.\n\nLast para\nwraps too.\n";
    const box = renderRichDiff(before, before.replace("Old", "New"));
    const lines = [...box.querySelectorAll(".tb-rd-lines > .tb-rd-line")].map((l) => l.textContent);
    expect(lines).toEqual([
      "¶1First para",
      "wraps here.",
      "¶2OldNew word here.",
      "¶3Last para",
      "wraps too.",
    ]);
  });
});
