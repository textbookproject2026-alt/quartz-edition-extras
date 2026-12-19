// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import {
  drawTimeline,
  groupDots,
  nearestDot,
  zoomRange,
} from "../src/components/scripts/page-timeline";
import { showDay } from "../src/components/scripts/book-history";

const dot = (date: string, shade = 2) => ({ id: date, date, shade, href: `/c/v/${date}` });
const DATA = {
  start: "2026-01-10",
  end: "2026-04-30",
  releases: [{ tag: "v1.0", date: "2026-02-15" }],
  current: "2026-01-10",
  dots: [dot("2026-01-10", 1), dot("2026-03-01", 3), dot("2026-03-02"), dot("2026-03-03")],
};
const day = (d: string) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 864e5;

describe("the page timeline", () => {
  it("merges dots closer than 12px and finds the nearest to a finger", () => {
    const x = (d: string) => (day(d) - day("2026-01-10")) * 2;
    expect(groupDots(DATA.dots, x).map((g) => g.length)).toEqual([1, 3]);
    expect(nearestDot(DATA.dots, 1, x)?.id).toBe("2026-01-10");
    expect(nearestDot(DATA.dots, 60, x)).toBe(null);
  });
  it("draws the version filled and larger, a release, merged dots with a count, a compare's span", () => {
    const svg = drawTimeline(DATA, 320, day(DATA.start), day(DATA.end), "2026-01-10", "2026-03-03");
    expect(svg).toContain('aria-current="page"');
    expect(svg).toMatch(/class="tb-tl-s1 tb-tl-cur tb-tl-end" [^>]*r="5.5"/);
    expect(svg).toContain(">1.0</text>");
    expect(svg).toContain('data-ids="2026-03-01 2026-03-02 2026-03-03"');
    expect(svg).toContain('class="tb-tl-span"');
  });
  it("a tap on merged dots zooms to their month, and again to their days, where they're apart", () => {
    const ids = ["2026-03-01", "2026-03-02", "2026-03-03"];
    const month = zoomRange(ids, [day(DATA.start), day(DATA.end)]);
    expect(month).toEqual([day("2026-03-01"), day("2026-03-31")]);
    const days = zoomRange(ids, month);
    expect(days).toEqual([day("2026-02-28"), day("2026-03-04")]);
    // On a phone, days in a row would still be merged at their month: straight to their days.
    expect(zoomRange(ids, [day(DATA.start), day(DATA.end)], 320)).toEqual(days);
    const svg = drawTimeline(DATA, 320, ...days);
    expect(svg).not.toContain("tb-tl-group");
    expect(svg.match(/class="tb-tl-dot"/g)?.length).toBe(3);
  });
});

describe("the book timeline", () => {
  it("a day's dot shows its line and outlines its pages' squares", () => {
    document.body.innerHTML = `<div class="tb-hg"><p class="tb-hg-day" id="d-2026-11-30" data-days="2026-11-30 2026-12-01">Published</p>
      <svg><a class="tb-btl-dot" data-day="2026-11-30"></a></svg><table><tr><td data-days="2026-11-30"><a></a></td><td data-days="2026-10-01"><a></a></td><td data-days="2026-12-01"><a></a></td></tr></table></div>`;
    const mount = document.querySelector<HTMLElement>(".tb-hg")!;
    expect(showDay(mount, "2026-12-01")?.id).toBe("d-2026-11-30");
    expect(mount.classList.contains("tb-hg-js")).toBe(true);
    expect(
      Array.from(mount.querySelectorAll("td")).map((td) => td.classList.contains("tb-hg-hit")),
    ).toEqual([true, false, true]);
    expect(mount.querySelector(".tb-btl-dot")!.classList.contains("tb-on")).toBe(true);
    expect(showDay(mount, "2025-01-01")).toBe(null);
    expect(mount.querySelectorAll(".tb-hg-hit").length).toBe(0);
  });
});
