/**
 * The history's shared helpers (History v2, 18 Dec 2026: the Page history panel is
 * gone; the book's /history page, book-history.ts, is the one history): dates, the
 * JSON fetch, and the diff's CSS for Compare with (rich-diff.ts).
 */
import { safeUserMessage } from "./editor";

/** "12 Apr 2026": the day a version was published (history.json's dates are days). */
export const day = (iso: string): string => {
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T12:00:00Z` : iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};
/** "3 September 2026": the other panels' longer dates. */
export const when = (iso: string): string => {
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T12:00:00Z` : iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};

export const getJson = async (url: string, signal: AbortSignal): Promise<unknown> => {
  const res = await fetch(url, { signal, headers: { Accept: "application/json" } });
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    /* not JSON: the status says enough */
  }
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`) as Error & { userMessage?: string | null };
    err.userMessage = safeUserMessage(data);
    throw err;
  }
  return data;
};

/**
 * What changed (rich-diff.ts) and the history rows, scoped by `S`: the panel's
 * overlay, or the book's /history page. The colours mix into the page's own
 * background, so they hold in dark mode.
 */
export const diffCss = (S: string) => `
${S} .tb-rd { padding: 0.25rem 0; font-family: var(--tb-font-text, serif); font-size: 1rem; line-height: 1.6; color: var(--tb-ink, #2B2B2B); }
${S} .tb-rd-bar { display: flex; justify-content: flex-end; padding: 0 0.5rem 0.25rem; }
${S} .tb-rd-whole { min-height: 2.75rem; padding: 0.2rem 0.7rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px;
  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-family: var(--tb-font-ui, sans-serif); font-size: 0.85rem; font-weight: 600; cursor: pointer; }
${S} .tb-rd-line { position: relative; padding: 0.15rem 0.75rem 0.15rem 3.6rem; }
${S} .tb-rd-pnum { position: absolute; left: 0.5rem; top: 0.3rem; width: 2.9rem; overflow: hidden; color: var(--tb-muted, #6E6E73);
  font-family: var(--tb-font-ui, sans-serif); font-size: 0.75rem; font-weight: 700; white-space: nowrap; }
${S} .tb-rd-ctx { opacity: 0.6; }
${S} .tb-rd-ctx .tb-rd-text { color: var(--tb-muted, #6E6E73); }
${S} .tb-rd-gap { padding: 0 0.75rem 0 3.6rem; color: var(--tb-faint, #9B9BA1); line-height: 1.2; }
${S} .tb-rd-text { min-width: 0; overflow-wrap: anywhere; }
${S} .tb-rd-h1 .tb-rd-text { font-size: 1.5rem; font-weight: 700; line-height: 1.3; }
${S} .tb-rd-h2 .tb-rd-text { font-size: 1.3rem; font-weight: 700; line-height: 1.3; }
${S} .tb-rd-h3 .tb-rd-text { font-size: 1.15rem; font-weight: 700; }
${S} :is(.tb-rd-h4, .tb-rd-h5, .tb-rd-h6) .tb-rd-text { font-weight: 700; }
${S} :is(.tb-rd-li, .tb-rd-note) .tb-rd-text { padding-left: 1.4rem; text-indent: -1.4rem; }
${S} .tb-rd-marker { display: inline-block; min-width: 1.4rem; text-indent: 0; color: var(--tb-muted, #6E6E73); }
${S} .tb-rd-note { font-size: 0.9rem; }
${S} .tb-rd-quote .tb-rd-text { padding-left: 0.8rem; border-left: 3px solid var(--tb-border, #E6E6E6); font-style: italic; }
${S} .tb-rd-rule .tb-rd-text { border-top: 1px solid var(--tb-border, #E6E6E6); }
${S} .tb-rd-link { color: var(--tb-accent, #7C6CF0); }
${S} .tb-rd code { font-family: var(--tb-font-mono, monospace); font-size: 0.88em; }
/* Not colour alone: removed words struck, added words underlined, and named for screen readers. */
${S} :is(del, ins)::before, ${S} :is(del, ins)::after { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
${S} del::before { content: " [removed: "; }
${S} ins::before { content: " [added: "; }
${S} :is(del, ins)::after { content: "] "; }
${S} .tb-ed-del { background: color-mix(in srgb, #D1242F 12%, var(--tb-bg, #FFFFFF)); }
${S} .tb-ed-add { background: color-mix(in srgb, #1A7F37 12%, var(--tb-bg, #FFFFFF)); }
${S} .tb-rd del, ${S} .tb-ed-del del { background: color-mix(in srgb, #D1242F 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: line-through; border-radius: 2px; }
${S} .tb-rd ins, ${S} .tb-ed-add ins { background: color-mix(in srgb, #1A7F37 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: underline; text-underline-offset: 0.15em; border-radius: 2px; }
${S} .tb-hi-actions { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.45rem; }
${S} .tb-hi-actions button, ${S} .tb-hi-actions a { min-height: 2.75rem; padding: 0.2rem 0.7rem; border: 1px solid var(--tb-border, #E6E6E6);
  border-radius: 6px; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font: inherit; font-size: 0.85rem; font-weight: 600;
  display: inline-flex; align-items: center; text-decoration: none; cursor: pointer; }
${S} .tb-hi-actions button[aria-pressed="true"] { border-color: var(--tb-accent, #7C6CF0); color: var(--tb-accent, #7C6CF0); }
${S} .tb-hi-diff { margin-top: 0.6rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; overflow: hidden; }
`;
