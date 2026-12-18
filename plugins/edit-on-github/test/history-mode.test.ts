// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import {
  headId,
  mountHistoryMode,
  nextChange,
  oldVersionTarget,
  versionBase,
} from "../src/components/scripts/history-mode";
import type { PageHistory } from "../src/components/scripts/timeline";

const PAGE = {
  path: "/chapters/c",
  source: "chapters/c.md",
  title: "C",
  waiting: [],
  versions: [
    { id: "2026-03-05-2", sha: "c", date: "2026-03-05", added: 1, removed: 0, changes: [] },
    {
      id: "2026-03-05",
      sha: "b",
      date: "2026-03-05",
      added: 1,
      removed: 0,
      folded: true,
      changes: [],
    },
    { id: "2026-03-01", sha: "a", date: "2026-03-01", added: 9, removed: 0, changes: [] },
  ],
} as PageHistory;

describe("History v3: a page as it was", () => {
  it("where a page's versions live, and the version a folded id is shown in", () => {
    expect(versionBase("/chapters/c")).toBe("/chapters/c");
    expect(versionBase("/")).toBe("/index");
    expect(versionBase("/chapters/")).toBe("/chapters/index");
    expect(headId(PAGE, "2026-03-05")).toBe("2026-03-05-2");
    expect(headId(PAGE, "2026-03-01")).toBe("2026-03-01");
    expect(headId(PAGE, "1999-01-01")).toBeNull();
  });

  it("old addresses: ?version= and ?changes= to the version's page, ?compare= to /compare", () => {
    expect(oldVersionTarget(PAGE, "?version=2026-03-05")).toBe("/chapters/c/v/2026-03-05-2");
    expect(oldVersionTarget(PAGE, "?changes=2026-03-01")).toBe("/chapters/c/v/2026-03-01");
    expect(oldVersionTarget(PAGE, "?compare=2026-03-01..2026-03-05")).toBe(
      "/compare/chapters/c?from=2026-03-01&to=2026-03-05-2",
    );
    expect(oldVersionTarget(PAGE, "?version=<x>")).toBeNull();
    expect(oldVersionTarget(PAGE, "?compare=2026-03-01")).toBeNull();
    expect(oldVersionTarget(PAGE, "")).toBeNull();
  });

  it("Next change: the change after the one in view, from the last back to the first", () => {
    const at = (top: number) =>
      ({ getBoundingClientRect: () => ({ top }) }) as unknown as HTMLElement;
    const anchors = [at(-500), at(100), at(900)];
    expect(nextChange(anchors, 100)).toBe(anchors[2]);
    expect(nextChange(anchors, 0)).toBe(anchors[1]);
    expect(nextChange(anchors, 2000)).toBe(anchors[0]);
    expect(nextChange([], 0)).toBeNull();
  });

  it("on a version's page: Next change opens a folded stretch, a picked date compares at once", () => {
    document.documentElement.className = "tb-old-version tb-history-mode";
    delete document.documentElement.dataset.tbHistoryWired;
    document.body.innerHTML = `<div class="tb-vbar" id="tb-vbar"><a class="tb-vbar-next" href="/x#chg-1">Next change ↓</a>
      <details class="tb-vbar-cmp"><form><select name="from"><option value="">a date…</option><option value="2026-03-01">1 Mar</option></select><button>Compare</button></form></details></div>
      <div class="tb-vtext"><details class="tb-v-same"><summary>¶ 1–2</summary><a class="tb-v-chg" id="chg-1"></a><p data-pnum="1" id="p1">One</p></details></div>`;
    mountHistoryMode();
    const next = document.querySelector<HTMLAnchorElement>(".tb-vbar-next")!;
    const click = new MouseEvent("click", { bubbles: true, cancelable: true });
    next.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(true);
    expect(document.querySelector<HTMLDetailsElement>(".tb-v-same")!.open).toBe(true);
    expect(location.hash).toBe("#chg-1");
    const form = document.querySelector<HTMLFormElement>(".tb-vbar-cmp form")!;
    expect(form.classList.contains("tb-js")).toBe(true);
    let submitted = 0;
    form.requestSubmit = () => void submitted++;
    const select = form.querySelector("select")!;
    select.value = "2026-03-01";
    select.dispatchEvent(new Event("change"));
    expect(submitted).toBe(1);
  });

  it("does nothing on a page that isn't in history mode", () => {
    document.documentElement.className = "";
    delete document.documentElement.dataset.tbHistoryWired;
    document.body.innerHTML = `<div id="tb-vbar"><a class="tb-vbar-next" href="#chg-1">x</a></div>`;
    mountHistoryMode();
    const click = new MouseEvent("click", { bubbles: true, cancelable: true });
    document.querySelector(".tb-vbar-next")!.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(false);
  });
});
