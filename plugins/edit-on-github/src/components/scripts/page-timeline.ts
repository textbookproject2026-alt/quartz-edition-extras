/**
 * The page timeline in a version's history bar (History v3b, 19 Dec 2026). quartz-book
 * draws it as a static SVG whose every dot is a link (history-view.mjs timelineSvg), so it
 * works with no script; this redraws it at the bar's width and adds:
 *
 *  - drag along the line to scrub: the nearest date shows above the finger, and the
 *    version loads on release; a tap is the same with no drag;
 *  - a tap on merged dots (closer than 12px, shown with a count) zooms to their month;
 *    "All" (or Esc) zooms back out;
 *  - ← → on the focused line: the older or newer version;
 *  - on a compare (data-from, data-to): both ends marked and the stretch between shaded;
 *  - the bar shrinks to the date and ‹ › while reading down, and is whole again on the
 *    way back up.
 */
type Dot = { id: string; date: string; shade: number; href: string };
type Data = {
  start: string;
  end: string;
  releases: { tag: string; date: string }[];
  current: string;
  dots: Dot[];
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];
const R = [0, 3.5, 5, 6.5];
const H = 50;
const L = 10;
const Y = 20;
const dayNo = (d: string) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 864e5;
const dayLabel = (d: string) => `${+d.slice(8, 10)} ${MONTHS[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const iso = (t: number) => new Date(t * 864e5).toISOString().slice(0, 10);

/** Dots grouped where they'd be closer than 12px, oldest first. */
export const groupDots = (dots: Dot[], x: (d: string) => number): Dot[][] => {
  const groups: Dot[][] = [];
  for (const d of dots) {
    const g = groups.at(-1);
    if (g && x(d.date) - x(g.at(-1)!.date) < 12) g.push(d);
    else groups.push([d]);
  }
  return groups;
};

/** The timeline's SVG between `t0` and `t1` (day numbers) at `width`; the same drawing as the builder's. */
export const drawTimeline = (
  data: Data,
  width: number,
  t0: number,
  t1: number,
  from = "",
  to = "",
) => {
  const x = (d: string) => L + ((dayNo(d) - t0) / Math.max(1, t1 - t0)) * (width - 2 * L);
  const inView = data.dots.filter((d) => dayNo(d.date) >= t0 && dayNo(d.date) <= t1);
  const out = [
    `<svg class="tb-tl-svg" viewBox="0 0 ${width} ${H}" width="${width}" height="${H}" role="group" aria-label="Versions, ${esc(dayLabel(iso(t0)))} to ${esc(dayLabel(iso(t1)))}" tabindex="0" xmlns="http://www.w3.org/2000/svg">`,
  ];
  const a = data.dots.find((d) => d.id === from);
  const b = data.dots.find((d) => d.id === to);
  if (a && b) {
    const [x1, x2] = [x(a.date), x(b.date)]
      .map((v) => Math.min(width - L, Math.max(L, v)))
      .sort((p, q) => p - q);
    out.push(
      `<rect class="tb-tl-span" x="${x1!.toFixed(1)}" y="${Y - 6}" width="${Math.max(2, x2! - x1!).toFixed(1)}" height="12" rx="6"/>`,
    );
  }
  out.push(`<line class="tb-tl-line" x1="${L}" x2="${width - L}" y1="${Y}" y2="${Y}"/>`);
  let lastLabel = -Infinity;
  let yearShown = false;
  const s = iso(t0);
  for (let [yy, mm] = [+s.slice(0, 4), +s.slice(5, 7)]; ; mm === 12 ? (yy++, (mm = 1)) : mm++) {
    const first = `${yy}-${String(mm).padStart(2, "0")}-01`;
    if (dayNo(first) > t1) break;
    const next = mm === 12 ? `${yy + 1}-01-01` : `${yy}-${String(mm + 1).padStart(2, "0")}-01`;
    const p = Math.max(L, x(first));
    const q = Math.min(width - L, x(next));
    if (dayNo(first) >= t0)
      out.push(
        `<line class="tb-tl-tick" x1="${p.toFixed(1)}" x2="${p.toFixed(1)}" y1="${Y - 3}" y2="${Y + 3}"/>`,
      );
    const mid = (p + q) / 2;
    if (q - p > 4 && mid - lastLabel >= 28) {
      out.push(
        `<text class="tb-tl-month" x="${mid.toFixed(1)}" y="${Y + 15}">${MONTHS[mm - 1]}</text>`,
      );
      if (!yearShown || mm === 1)
        out.push(`<text class="tb-tl-year" x="${mid.toFixed(1)}" y="${Y + 27}">${yy}</text>`);
      yearShown = true;
      lastLabel = mid;
    }
  }
  for (const r of data.releases) {
    if (dayNo(r.date) < t0 || dayNo(r.date) > t1) continue;
    const rx = x(r.date).toFixed(1);
    out.push(
      `<line class="tb-tl-rel" x1="${rx}" x2="${rx}" y1="${Y - 10}" y2="${Y}"/><text class="tb-tl-reltag" x="${rx}" y="${Y - 11}">${esc(r.tag.replace(/^v/, ""))}</text>`,
    );
  }
  if (t1 >= dayNo(data.end))
    out.push(
      `<line class="tb-tl-today" x1="${width - L}" x2="${width - L}" y1="${Y - 5}" y2="${Y + 5}"/>`,
    );
  for (const g of groupDots(inView, x)) {
    const cx = (g.reduce((n, d) => n + x(d.date), 0) / g.length).toFixed(1);
    const cur = g.some((d) => d.id === data.current);
    const ends = g.some((d) => d.id === from || d.id === to);
    const cls = (shade: number) =>
      `tb-tl-s${shade}${cur ? " tb-tl-cur" : ""}${ends ? " tb-tl-end" : ""}`;
    if (g.length === 1) {
      const d = g[0]!;
      out.push(
        `<a class="tb-tl-dot" href="${esc(d.href)}" data-id="${d.id}" data-router-ignore aria-label="${esc(dayLabel(d.date))}"${cur ? ' aria-current="page"' : ""}><title>${esc(dayLabel(d.date))}</title><circle class="tb-tl-hit" cx="${cx}" cy="${Y}" r="11"/><circle class="${cls(d.shade)}" cx="${cx}" cy="${Y}" r="${R[d.shade]! + (cur ? 2 : 0)}"/></a>`,
      );
    } else {
      const label = `${g.length} versions, ${dayLabel(g[0]!.date)} to ${dayLabel(g.at(-1)!.date)}: tap to zoom in`;
      out.push(
        `<a class="tb-tl-dot tb-tl-group" href="${esc((g.find((d) => d.id === data.current) ?? g.at(-1)!).href)}" data-ids="${g.map((d) => d.id).join(" ")}" data-router-ignore aria-label="${esc(label)}"${cur ? ' aria-current="page"' : ""}><title>${esc(label)}</title><circle class="tb-tl-hit" cx="${cx}" cy="${Y}" r="11"/><circle class="${cls(3)}" cx="${cx}" cy="${Y}" r="8"/><text class="tb-tl-count" x="${cx}" y="${Y + 3.5}">${g.length}</text></a>`,
      );
    }
  }
  out.push("</svg>");
  return out.join("");
};

/** The dot nearest `px` (the SVG's own units) in view, within `reach`, or null. */
export const nearestDot = (
  dots: Dot[],
  px: number,
  x: (d: string) => number,
  reach = 24,
): Dot | null => {
  let best: Dot | null = null;
  let gap = reach;
  for (const d of dots) {
    const g = Math.abs(x(d.date) - px);
    if (g <= gap) [best, gap] = [d, g];
  }
  return best;
};

/**
 * Where a tap on merged dots (`ids`, oldest first) zooms from `view` at `width`: their
 * month; or, where they'd still be closer than 12px there (days in a row on a phone), or
 * the line is already at their month, their own days.
 */
export const zoomRange = (ids: string[], view: [number, number], width = 1e4): [number, number] => {
  const first = ids[0]!;
  const last = ids.at(-1)!;
  const [y, mo] = [+first.slice(0, 4), +first.slice(5, 7)];
  const next = `${mo === 12 ? y + 1 : y}-${String(mo === 12 ? 1 : mo + 1).padStart(2, "0")}-01`;
  const month: [number, number] = [
    dayNo(`${first.slice(0, 7)}-01`),
    Math.max(dayNo(next) - 1, dayNo(last)),
  ];
  const days = ids.map((id) => dayNo(id.slice(0, 10)));
  const gap = Math.min(...days.slice(1).map((d, i) => d - days[i]!));
  const apart = (gap * (width - 2 * L)) / (month[1] - month[0]) >= 12;
  const there = view[0] >= month[0] && view[1] <= month[1];
  return apart && !there ? month : [days[0]! - 1, days.at(-1)! + 1];
};

export const mountPageTimeline = (bar: HTMLElement) => {
  const box = bar.querySelector<HTMLElement>(".tb-tl");
  if (!box || box.dataset.tbWired) return;
  box.dataset.tbWired = "1";
  let data: Data;
  try {
    data = JSON.parse(box.dataset.tl ?? "");
  } catch {
    return;
  }
  const from = box.dataset.from ?? "";
  const to = box.dataset.to ?? "";
  const all: [number, number] = [
    dayNo(data.start),
    Math.max(dayNo(data.end), dayNo(data.start) + 1),
  ];
  let view = all;
  const tip = document.createElement("span");
  tip.className = "tb-tl-tip";
  tip.hidden = true;
  const back = document.createElement("button");
  back.type = "button";
  back.className = "tb-tl-all";
  back.textContent = "All";
  back.hidden = true;
  const width = () => Math.max(160, Math.round(box.clientWidth));
  const xOf = (d: string) =>
    L + ((dayNo(d) - view[0]) / Math.max(1, view[1] - view[0])) * (width() - 2 * L);
  const draw = () => {
    box.innerHTML = drawTimeline(data, width(), view[0], view[1], from, to);
    box.append(tip, back);
    back.hidden = view === all;
  };
  draw();
  new ResizeObserver(() => draw()).observe(box);
  back.addEventListener("click", () => {
    view = all;
    draw();
  });

  // Tap, drag to scrub, tap merged dots to zoom.
  let down: { x: number; moved: boolean } | null = null;
  let pick: Dot | null = null;
  const local = (e: PointerEvent) => {
    const svg = box.querySelector("svg")!;
    return e.clientX - svg.getBoundingClientRect().left;
  };
  const show = (d: Dot | null, px: number) => {
    pick = d;
    tip.hidden = !d;
    if (!d) return;
    tip.textContent = dayLabel(d.date);
    tip.style.left = `${Math.min(width() - 40, Math.max(40, px))}px`;
    box.querySelectorAll(".tb-tl-pick").forEach((el) => el.classList.remove("tb-tl-pick"));
    box.querySelector(`[data-id="${d.id}"]`)?.classList.add("tb-tl-pick");
  };
  const inView = () =>
    data.dots.filter((d) => dayNo(d.date) >= view[0] && dayNo(d.date) <= view[1]);
  /** Merged dots: their month; merged still (several a day apart), just their days. */
  const zoom = (group: SVGAElement) => {
    view = zoomRange(group.dataset.ids!.split(" "), view, width());
    draw();
    box.querySelector<SVGElement>("svg")?.focus();
  };
  box.addEventListener("pointerdown", (e) => {
    if ((e.target as Element).closest(".tb-tl-all")) return;
    down = { x: e.clientX, moved: false };
    box.setPointerCapture(e.pointerId);
  });
  box.addEventListener("pointermove", (e) => {
    if (!down) return;
    if (Math.abs(e.clientX - down.x) > 6) down.moved = true;
    if (down.moved) show(nearestDot(inView(), local(e), xOf, Infinity), local(e));
  });
  const end = (e: PointerEvent, go: boolean) => {
    if (!down) return;
    const moved = down.moved;
    down = null;
    tip.hidden = true;
    if (!go) return;
    if (moved) {
      if (pick && pick.id !== data.current) location.href = pick.href;
      return;
    }
    // A tap: merged dots zoom to their month; otherwise the nearest dot's version.
    const group = document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest<SVGAElement>(".tb-tl-group");
    if (group) return zoom(group);
    const d = nearestDot(inView(), local(e), xOf);
    if (d && d.id !== data.current) location.href = d.href;
  };
  box.addEventListener("pointerup", (e) => end(e, true));
  box.addEventListener("pointercancel", (e) => end(e, false));
  // The pointer handles taps; a click from the keyboard (Enter on a dot) is the same.
  box.addEventListener("click", (e) => {
    const a = (e.target as Element).closest<SVGAElement>(".tb-tl-dot");
    if (!a && (e.target as Element) !== box) return;
    e.preventDefault();
    if (e.detail !== 0 || !a) return;
    if (a.classList.contains("tb-tl-group")) zoom(a);
    else location.href = a.getAttribute("href")!;
  });
  box.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && view !== all) {
      view = all;
      draw();
      return;
    }
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const i = data.dots.findIndex((d) => d.id === data.current);
    const d = data.dots[i + (e.key === "ArrowLeft" ? -1 : 1)];
    if (!d) return;
    e.preventDefault();
    location.href = d.href;
  });

  // Reading down: the bar shrinks to the date, ‹ › and Whole book; scrolling back up brings it all back.
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    if (Math.abs(y - lastY) < 12) return;
    const small = y > lastY && y > 160;
    if (small !== bar.classList.contains("tb-vbar-small")) {
      // Keep the bar's room in the page the same, or the text moves, the browser's scroll
      // anchoring moves the page by as much, and that reads as scrolling the other way.
      // Margins collapse with the next block's, so measure where it lands and correct twice.
      // (offsetTop: page position, which scroll anchoring doesn't hide as the viewport's does).
      const next = bar.nextElementSibling as HTMLElement | null;
      const top = () => next?.offsetTop ?? 0;
      const want = top();
      bar.classList.toggle("tb-vbar-small", small);
      bar.style.marginBottom = "";
      if (small)
        for (let k = 0; k < 2; k++)
          bar.style.marginBottom = `${parseFloat(getComputedStyle(bar).marginBottom) + want - top()}px`;
    }
    lastY = y;
  };
  addEventListener("scroll", onScroll, { passive: true });
  (window as unknown as { addCleanup?: (f: () => void) => void }).addCleanup?.(() =>
    removeEventListener("scroll", onScroll),
  );
};
