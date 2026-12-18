/**
 * The controls row's page script: the three control events, and book one's
 * suggest-an-edit modal, ported from publish.js:805-1450 (BOOK-ONE-TO-QUARTZ
 * §1b, §8 step 5) less the SPA handling and the placeholder-endpoint pane (the
 * button is only rendered when an endpoint is configured).
 *
 * Event names are Plausible's history for book one and must not change:
 * edit_on_github_clicked, suggest_edit_opened, suggest_edit_submitted {outcome}.
 * Added with the in-site editor (editor.ts): page_editor_opened {mode},
 * page_edit_submitted {outcome, mode}, github_signin {outcome}.
 *
 * The in-site editor: when the Edit link carries data-edit-endpoint, a plain
 * click opens editor.ts instead of GitHub (a modified click still goes to
 * GitHub, and without scripts the link is what it always was), and every
 * numbered paragraph gets a pencil that opens the editor on that paragraph.
 * The editor is a history entry (#edit, #edit-<¶>): a page loaded with one, or
 * reached again with Forward, opens it.
 * They go through window.tbTrack, which edition-integrations defines; without
 * it (book two, or an edition with that plugin off) they are dropped silently.
 *
 * The History panel: when the History link carries data-revision-endpoint, a
 * plain click opens history.ts (page_history_opened, page_revision_opened);
 * otherwise, and for a modified click, it is GitHub's history of the file.
 *
 * Failure-safe like publish.js: armed inside try/catch, and if arming fails the
 * Suggest button stays hidden rather than becoming a dead control.
 *
 * POST contract (the suggest-edit function; publish.js's header has the full
 * text): { name, suggestion, reasoning, path, website } -> 201. No email: the
 * issue shows the name only, and nothing else used it.
 * { issueUrl } | 4xx/5xx { error, userMessage? }. `error` is never shown.
 * `userMessage` is untrusted plain text: rendered with textContent, capped at
 * 200 characters. `website` is the honeypot, "" from every human.
 */

// The "nav" listener lives as long as the page, not a route, and every other
// listener sits on an element a route swap replaces, so none needs addCleanup.
/* eslint-disable no-restricted-syntax */
import {
  closeIfOpen as closeEditorIfOpen,
  EDIT_HASH,
  EDITOR_STATE,
  openEditor,
  PENCIL,
} from "./editor";
import { closeIfOpen as closeHistoryIfOpen, openHistory } from "./history";
import { mountBookHistory } from "./book-history";
import { leaveVersion, mountVersion, versionParam } from "./version";
import { sendWrite, WAIT_MESSAGE } from "./write";
import { followUrl } from "./timeline";
import {
  apa,
  attribution,
  bibtex,
  creditNames,
  cslJson,
  licenceName,
  plain,
  readCiteData,
  ris,
  scoped,
  STYLES,
} from "./cite";
import type { CiteData, Run, Scope, StyleKey } from "./cite";

type Tracker = (name: string, props?: Record<string, string>) => void;

const track: Tracker = (name, props) => {
  try {
    const t = (window as unknown as { tbTrack?: Tracker }).tbTrack;
    if (typeof t === "function") props ? t(name, props) : t(name);
  } catch {
    /* analytics may never break a reader's path */
  }
};

/**
 * A note on one paragraph: its number, the start of its text, and the page's path.
 * `text` is what the suggestion box starts with: the paragraph, or the selection
 * the form was opened from, for the reader to edit in place.
 */
type About = { paragraph: number; quote: string; page: string; text?: string; anchor?: Anchor };
/**
 * Where a note points (suggest-edit's `anchor`, for the author site's margin):
 * the ¶ numbers it starts and ends in, the exact words, ~32 characters either
 * side, the starting paragraph's whole text, and the commit the page was built from.
 */
type Anchor = {
  start: number;
  end: number;
  exact: string;
  prefix: string;
  suffix: string;
  text: string;
  commit: string;
};
type OpenModal = ((
  endpoint: string,
  repoPath: string,
  trigger: HTMLElement,
  about?: About,
  kind?: "note",
) => void) & {
  closeIfOpen: () => void;
};

/**
 * The in-site editor's GitHub sign-in, if this tab has one (editor.ts keeps it
 * in sessionStorage for 8 hours). A note sent with it names the reader as
 * @login, so GitHub tells them when the authors close it.
 */
const signedIn = (): { token: string; login: string; name: string } | null => {
  try {
    const id = JSON.parse(sessionStorage.getItem("tb-gh-identity") ?? "null") as {
      token?: unknown;
      login?: unknown;
      name?: unknown;
      at?: unknown;
    } | null;
    if (!id || typeof id.token !== "string" || typeof id.login !== "string") return null;
    if (typeof id.at !== "number" || Date.now() - id.at > 8 * 60 * 60 * 1000) return null;
    return { token: id.token, login: id.login, name: typeof id.name === "string" ? id.name : "" };
  } catch {
    return null;
  }
};

const openSuggestModal: OpenModal | null = (() => {
  try {
    const OVERLAY_ID = "tb-suggest-overlay";
    const STYLE_ID = "tb-suggest-style";
    const TITLE_ID = "tb-suggest-title";
    const MAX_SUGGESTION = 5000;
    const FETCH_TIMEOUT = 10000; // ms, via AbortController

    // Optional user-facing string from an error response. Untrusted TEXT:
    // type-checked, trimmed, capped, rendered via textContent, never innerHTML.
    const USER_MESSAGE_MAX = 200;
    const safeUserMessage = (data: unknown): string | null => {
      const raw = (data as { userMessage?: unknown } | null)?.userMessage;
      const m = typeof raw === "string" ? raw.trim() : "";
      return m ? m.slice(0, USER_MESSAGE_MAX) : null;
    };

    const injectStyle = () => {
      if (document.getElementById(STYLE_ID)) return;
      const style = document.createElement("style");
      style.id = STYLE_ID;
      // The --tb-* tokens with literal fallbacks, as the tag helper and badge
      // use them: the overlay is body-mounted and must render without them.
      style.textContent = `
#${OVERLAY_ID} { position: fixed; inset: 0; z-index: 10000; display: flex; align-items: flex-start;
  justify-content: center; padding: 3rem 1rem; overflow-y: auto; background: rgba(0, 0, 0, 0.45);
  font-family: var(--tb-font-ui, sans-serif); font-size: var(--tb-size-controls, 0.85rem);
  line-height: 1.5; color: var(--tb-ink, #2B2B2B); }
#${OVERLAY_ID} [hidden] { display: none !important; }
#${OVERLAY_ID} .tb-sg-dialog { width: 100%; max-width: 34rem; padding: 1.5rem 1.5rem 1.25rem;
  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 12px; background: var(--tb-bg, #FFFFFF);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18); }
#${OVERLAY_ID} .tb-sg-head { display: flex; align-items: baseline; justify-content: space-between;
  gap: 1rem; margin-bottom: 0.75rem; }
#${OVERLAY_ID} h2 { margin: 0; font-family: var(--tb-font-ui, sans-serif); font-size: 1.15rem;
  font-weight: 600; color: var(--tb-ink, #2B2B2B); }
#${OVERLAY_ID} .tb-sg-intro { margin: 0 0 1rem; color: var(--tb-muted, #6E6E73); }
#${OVERLAY_ID} .tb-sg-quote { margin: 0 0 1rem; padding: 0.4rem 0.75rem; border-left: 3px solid var(--tb-border, #E6E6E6);
  color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-text, serif); }
#${OVERLAY_ID} .tb-sg-field { margin-bottom: 0.9rem; }
#${OVERLAY_ID} label { display: block; margin-bottom: 0.25rem; font-weight: 600; }
#${OVERLAY_ID} .tb-sg-opt { font-weight: 400; color: var(--tb-muted, #6E6E73); }
#${OVERLAY_ID} input:not([type="checkbox"]), #${OVERLAY_ID} textarea { display: block; width: 100%; box-sizing: border-box;
  padding: 0.45rem 0.6rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px;
  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-family: inherit;
  font-size: 1rem; /* >=16px equivalent: stops iOS zooming on focus */ line-height: 1.45; }
#${OVERLAY_ID} textarea { resize: vertical; min-height: 6rem; }
#${OVERLAY_ID} input:focus-visible, #${OVERLAY_ID} textarea:focus-visible,
#${OVERLAY_ID} button:focus-visible, #${OVERLAY_ID} a:focus-visible {
  outline: 2px solid var(--tb-accent, #7C6CF0); outline-offset: 2px; }
#${OVERLAY_ID} input[readonly] { background: var(--tb-bg-soft, #F7F7F5); color: var(--tb-muted, #6E6E73);
  font-family: var(--tb-font-mono, monospace); font-size: 0.9rem; }
#${OVERLAY_ID} [aria-invalid="true"] { border-color: #B3261E; }
#${OVERLAY_ID} .tb-sg-err { margin: 0.25rem 0 0; min-height: 0; color: #B3261E; }
#${OVERLAY_ID} .tb-sg-count { margin: 0.25rem 0 0; color: var(--tb-muted, #6E6E73); }
/* "This is urgent": a checkbox beside its label. The book's stylesheet draws the box
   (Quartz: appearance none, its own border and ticked colours); only its size and
   place are set here, as Quartz's negative margin is for task lists. */
#${OVERLAY_ID} .tb-sg-urgent label { display: flex; align-items: center; gap: 0.5rem; margin: 0; }
#${OVERLAY_ID} input[type="checkbox"] { width: 1rem; height: 1rem; flex: none; margin: 0; }
/* Honeypot: clipped the screen-reader-only way, NOT display:none. Bots skip
   display:none fields; this one only works if it looks fillable. */
#${OVERLAY_ID} .tb-sg-hp { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; border: 0; }
#${OVERLAY_ID} .tb-sg-actions { display: flex; align-items: center; gap: 0.75rem; margin-top: 1.1rem; }
#${OVERLAY_ID} button.tb-sg-btn { font: inherit; font-weight: 600; padding: 0.45rem 1.1rem;
  border: 1px solid var(--tb-accent, #7C6CF0); border-radius: 999px; background: var(--tb-accent, #7C6CF0);
  color: var(--tb-on-accent, #FFFFFF); cursor: pointer; }
#${OVERLAY_ID} button.tb-sg-btn:hover:not(:disabled) { background: var(--tb-accent-hover, #6A57E0);
  border-color: var(--tb-accent-hover, #6A57E0); }
#${OVERLAY_ID} button.tb-sg-btn:disabled { opacity: 0.6; cursor: default; }
#${OVERLAY_ID} button.tb-sg-quiet { font: inherit; padding: 0.45rem 0.6rem; border: 0; background: none;
  color: var(--tb-muted, #6E6E73); cursor: pointer; }
#${OVERLAY_ID} button.tb-sg-quiet:hover { color: var(--tb-ink, #2B2B2B); }
#${OVERLAY_ID} button.tb-sg-close { font: inherit; font-size: 1.25rem; line-height: 1; padding: 0.15rem 0.35rem;
  border: 0; background: none; color: var(--tb-muted, #6E6E73); cursor: pointer; }
#${OVERLAY_ID} button.tb-sg-close:hover { color: var(--tb-ink, #2B2B2B); }
#${OVERLAY_ID} .tb-sg-pane:focus { outline: none; }
#${OVERLAY_ID} .tb-sg-pane-title { margin: 0 0 0.5rem; font-size: 1.05rem; font-weight: 600; }
#${OVERLAY_ID} .tb-sg-pane p { margin: 0 0 0.75rem; }
#${OVERLAY_ID} .tb-sg-pane a { color: var(--tb-accent, #7C6CF0); }
@media (max-width: 768px) {
  #${OVERLAY_ID} { padding: 0; align-items: stretch; }
  #${OVERLAY_ID} .tb-sg-dialog { max-width: none; min-height: 100%; border: 0; border-radius: 0; }
}
@media print { #${OVERLAY_ID} { display: none !important; } }
`;
      document.head.appendChild(style);
    };

    type Field = {
      wrap: HTMLDivElement;
      control: HTMLInputElement | HTMLTextAreaElement;
      err: HTMLParagraphElement;
      hintId: string | null;
    };

    // One labelled field: <label for> + control + its error paragraph.
    const makeField = (
      id: string,
      labelText: string,
      control: HTMLInputElement | HTMLTextAreaElement,
      optional = false,
    ): Field => {
      const wrap = document.createElement("div");
      wrap.className = "tb-sg-field";
      const label = document.createElement("label");
      label.setAttribute("for", id);
      label.textContent = labelText;
      if (optional) {
        const opt = document.createElement("span");
        opt.className = "tb-sg-opt";
        opt.textContent = " (optional)";
        label.append(opt);
      }
      const err = document.createElement("p");
      err.className = "tb-sg-err";
      err.id = id + "-err";
      control.id = id;
      if (!optional && !control.readOnly) control.required = true;
      wrap.append(label, control, err);
      return { wrap, control, err, hintId: null };
    };

    // aria-describedby is recomputed, never blindly overwritten, so the
    // counter and an error message can both describe the textarea.
    const describe = (f: Field) => {
      const ids: string[] = [];
      if (f.err.textContent) ids.push(f.err.id);
      if (f.hintId) ids.push(f.hintId);
      if (ids.length) f.control.setAttribute("aria-describedby", ids.join(" "));
      else f.control.removeAttribute("aria-describedby");
    };
    const invalidate = (f: Field, msg: string) => {
      f.control.setAttribute("aria-invalid", "true");
      f.err.textContent = msg;
      describe(f);
    };
    const clearInvalid = (f: Field) => {
      if (!f.control.hasAttribute("aria-invalid")) return;
      f.control.removeAttribute("aria-invalid");
      f.err.textContent = "";
      describe(f);
    };

    // Only one modal at a time.
    let close: (() => void) | null = null;

    // kind "note" (Comment on this, the ¶ margin, Contribute's note): the words are
    // quoted read-only and the comment is the one thing asked for. Without it, the
    // suggest form as it always was.
    const open = (
      endpoint: string,
      repoPath: string,
      trigger: HTMLElement,
      about?: About,
      kind?: "note",
    ) => {
      if (close) return;
      const asNote = kind === "note" && Boolean(about);
      injectStyle();

      const previouslyFocused = trigger;
      const bodyOverflow = document.body.style.overflow;
      let controller: AbortController | null = null; // in-flight submit
      let submitting = false;

      const overlay = document.createElement("div");
      overlay.id = OVERLAY_ID;

      const dialog = document.createElement("div");
      dialog.className = "tb-sg-dialog";
      dialog.tabIndex = -1; // fallback focus target for the trap
      dialog.setAttribute("role", "dialog");
      dialog.setAttribute("aria-modal", "true");
      dialog.setAttribute("aria-labelledby", TITLE_ID);

      const head = document.createElement("div");
      head.className = "tb-sg-head";
      const title = document.createElement("h2");
      title.id = TITLE_ID;
      title.textContent = about
        ? `Note to the authors about ¶${about.paragraph}`
        : "Suggest an edit";
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "tb-sg-close";
      closeBtn.textContent = "×";
      closeBtn.setAttribute("aria-label", asNote ? "Close note form" : "Close suggestion form");
      head.append(title, closeBtn);

      // A real <form>: Enter-to-submit comes free, and submit is the one entry point.
      const form = document.createElement("form");
      form.noValidate = true; // our messages, not the browser's bubbles

      const intro = document.createElement("p");
      intro.className = "tb-sg-intro";
      intro.textContent = about
        ? "Your note goes to the authors as an issue on the book's repository, with a link to this paragraph."
        : "Spotted something to fix or improve? Describe the change and it goes to the maintainers as an issue.";
      const quote = document.createElement("blockquote");
      quote.className = "tb-sg-quote";
      // A note quotes the words it is about (read-only); a suggestion's box holds them.
      quote.textContent = asNote ? (about!.text ?? about!.quote) : (about?.quote ?? "");
      const original = asNote ? "" : (about?.text ?? "");
      quote.hidden = !quote.textContent || Boolean(original);
      const who = signedIn();

      const nameInput = document.createElement("input");
      nameInput.type = "text";
      nameInput.name = "name";
      nameInput.autocomplete = "name";
      const nameField = makeField("tb-sg-name", "Your name", nameInput);
      // The name becomes public with the credit: said where it is typed.
      const credit = document.createElement("p");
      credit.className = "tb-sg-count";
      credit.id = "tb-sg-credit";
      credit.textContent = asNote
        ? "If the authors act on your note, you'll be credited by this name."
        : "If the authors accept your suggestion, you'll be credited by this name.";
      nameField.wrap.append(credit);
      nameField.hintId = credit.id;
      describe(nameField);
      if (who) {
        nameInput.value = who.name || who.login;
        const hint = document.createElement("p");
        hint.className = "tb-sg-count";
        hint.id = "tb-sg-who";
        hint.textContent = `Signed in as @${who.login}: GitHub tells you when the authors answer.`;
        nameField.wrap.append(hint);
        nameField.hintId = `${credit.id} ${hint.id}`;
        describe(nameField);
      }

      // Readonly, not disabled: focusable and copyable, so the reader sees
      // exactly which page they are editing.
      const pathInput = document.createElement("input");
      pathInput.type = "text";
      pathInput.name = "path";
      pathInput.readOnly = true;
      pathInput.value = repoPath;
      const pathField = makeField("tb-sg-path", "Page you are editing", pathInput);

      const suggestion = document.createElement("textarea");
      suggestion.name = "suggestion";
      suggestion.rows = 6;
      suggestion.maxLength = MAX_SUGGESTION;
      suggestion.value = original;
      const suggestionField = makeField("tb-sg-suggestion", "Your suggested change", suggestion);
      const count = document.createElement("p");
      count.className = "tb-sg-count";
      count.id = "tb-sg-count";
      suggestionField.hintId = count.id;
      const renderCount = () => {
        const left = MAX_SUGGESTION - suggestion.value.length;
        count.textContent = left + " character" + (left === 1 ? "" : "s") + " remaining";
      };
      renderCount();
      describe(suggestionField);
      // No live region on the counter: announcing every keystroke makes the
      // field unusable with a screen reader. aria-describedby reads it on
      // focus, and maxlength is the real backstop.
      suggestion.addEventListener("input", () => {
        renderCount();
        clearInvalid(suggestionField);
      });
      suggestionField.wrap.append(count);

      const reasoning = document.createElement("textarea");
      reasoning.name = "reasoning";
      reasoning.rows = 3;
      const reasoningField = asNote
        ? makeField("tb-sg-reasoning", "Your comment", reasoning)
        : makeField("tb-sg-reasoning", "Comment", reasoning, true);
      if (asNote) {
        reasoning.rows = 6;
        reasoning.maxLength = MAX_SUGGESTION;
        reasoning.addEventListener("input", () => clearInvalid(reasoningField));
      }

      nameField.control.addEventListener("input", () => clearInvalid(nameField));

      // Honeypot. The NAME is the bait ("website" is what naive form-fillers
      // look for), and clipping keeps it visually gone while a bot reading the
      // computed style still believes it is a live field.
      //
      // Hiding it from assistive tech is a correctness requirement: a
      // screen-reader user who filled it in honestly would have their
      // suggestion silently discarded. Four independent guards, because one
      // failing is invisible from outside:
      //   - aria-hidden on the WRAPPER  -> hides the whole subtree
      //   - aria-hidden on the INPUT    -> survives any restructuring of the
      //                                    wrapper (the input is what a probe checks)
      //   - tabindex=-1                 -> unreachable by keyboard, which is what
      //                                    makes aria-hidden on a control legitimate
      //   - label "Leave this field empty" -> plain-text last resort
      const hpWrap = document.createElement("div");
      hpWrap.className = "tb-sg-hp";
      hpWrap.setAttribute("aria-hidden", "true");
      const hpLabel = document.createElement("label");
      hpLabel.setAttribute("for", "tb-sg-website");
      hpLabel.textContent = "Leave this field empty";
      const hp = document.createElement("input");
      hp.type = "text";
      hp.name = "website";
      hp.id = "tb-sg-website";
      hp.tabIndex = -1;
      hp.autocomplete = "off";
      hp.setAttribute("aria-hidden", "true");
      hpWrap.append(hpLabel, hp);

      // Urgent: the authors are emailed at once, not in their daily summary.
      const urgentWrap = document.createElement("div");
      urgentWrap.className = "tb-sg-field tb-sg-urgent";
      const urgentLabel = document.createElement("label");
      const urgent = document.createElement("input");
      urgent.type = "checkbox";
      urgent.id = "tb-sg-urgent";
      urgent.setAttribute("aria-describedby", "tb-sg-urgent-hint");
      urgentLabel.append(urgent, "This is urgent");
      const urgentHint = document.createElement("p");
      urgentHint.className = "tb-sg-count";
      urgentHint.id = "tb-sg-urgent-hint";
      urgentHint.textContent =
        "For a mistake that could mislead or harm readers. The authors hear about it at once, not in their daily summary.";
      urgentWrap.append(urgentLabel, urgentHint);

      const actions = document.createElement("div");
      actions.className = "tb-sg-actions";
      const submitBtn = document.createElement("button");
      submitBtn.type = "submit";
      submitBtn.className = "tb-sg-btn";
      const SEND = asNote ? "Send comment" : "Send suggestion";
      submitBtn.textContent = SEND;
      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "tb-sg-quiet";
      cancelBtn.textContent = "Cancel";
      actions.append(submitBtn, cancelBtn);
      // The text as it came, with no comment, is nothing to send: Send waits, saying why.
      const same = () =>
        suggestion.value.replace(/\s+/g, " ").trim() === original.replace(/\s+/g, " ").trim();
      const empty = () => (asNote ? !reasoning.value.trim() : same() && !reasoning.value.trim());
      const whyNot = document.createElement("p");
      whyNot.className = "tb-sg-count";
      whyNot.id = "tb-sg-why-not";
      whyNot.textContent = asNote
        ? "Write your comment to send."
        : original
          ? "Change the text above, or add a comment, to send."
          : "Describe the change, or add a comment, to send.";
      submitBtn.setAttribute("aria-describedby", whyNot.id);
      const gate = () => {
        whyNot.hidden = !empty();
        if (!submitting) submitBtn.disabled = empty();
      };
      suggestion.addEventListener("input", gate);
      reasoning.addEventListener("input", gate);

      // Before sending: what is sent is published, and where that is explained.
      const privacy = document.querySelector<HTMLElement>(".tb-page-controls")?.dataset.privacy;
      const published = document.createElement("p");
      published.className = "tb-sg-count tb-sg-published";
      published.append("Your name and text are published openly, under the book's licence. ");
      if (privacy) {
        const a = document.createElement("a");
        a.href = privacy;
        a.textContent = "How contributions are handled";
        published.append(a);
      }
      form.append(
        intro,
        quote,
        nameField.wrap,
        pathField.wrap,
        ...(asNote ? [] : [suggestionField.wrap]),
        reasoningField.wrap,
        urgentWrap,
        hpWrap,
        whyNot,
        ...(privacy ? [published] : []),
        actions,
      );
      gate();

      // Result panes replace the form in place (hidden, not destroyed), so a
      // failed send can go back with every field intact.
      const pane = document.createElement("div");
      pane.className = "tb-sg-pane";
      pane.tabIndex = -1; // moving focus here is what announces it
      pane.hidden = true;

      dialog.append(head, form, pane);
      overlay.append(dialog);

      const backToForm = () => {
        pane.hidden = true;
        form.hidden = false;
        suggestion.focus();
      };

      const showPane = (
        paneTitle: string,
        message: string,
        link?: string | null,
        retry = false,
      ) => {
        if (!overlay.isConnected) return; // closed while a send was in flight
        pane.textContent = "";
        const t = document.createElement("p");
        t.className = "tb-sg-pane-title";
        t.textContent = paneTitle;
        const p = document.createElement("p");
        p.textContent = message;
        pane.append(t, p);
        // The follow link (8a): this item's entry on the book's /history, which shows
        // its state now and, once the authors decide, their decision and reason.
        const follow = followUrl(link, location.origin);
        if (follow) {
          const a = document.createElement("a");
          a.href = follow;
          a.textContent = follow;
          const f = document.createElement("p");
          f.className = "tb-sg-follow";
          f.append("Follow your suggestion: ", a);
          pane.append(f);
        }
        if (link) {
          const a = document.createElement("a");
          a.href = link;
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = "View your suggestion on GitHub";
          const wrapA = document.createElement("p");
          wrapA.append(a);
          pane.append(wrapA);
        }
        const b = document.createElement("button");
        b.type = "button";
        b.className = retry ? "tb-sg-btn" : "tb-sg-quiet";
        b.textContent = retry ? "Back to my suggestion" : "Close";
        b.addEventListener("click", retry ? backToForm : () => close?.());
        pane.append(b);
        form.hidden = true;
        pane.hidden = false;
        pane.focus();
      };

      // --- focus trap ---------------------------------------------------
      // Recomputed per Tab: the dialog swaps between form and pane, so a
      // cached list would trap focus on detached nodes.
      const focusables = () =>
        Array.prototype.filter.call(
          dialog.querySelectorAll("a[href], button, input, textarea, select, [tabindex]"),
          (el: HTMLElement & { disabled?: boolean }) =>
            !el.disabled && el.tabIndex >= 0 && !el.closest("[hidden]"),
        ) as HTMLElement[];

      const onKeydown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          close?.();
          return;
        }
        if (e.key !== "Tab") return;
        const items = focusables();
        if (!items.length) {
          e.preventDefault();
          dialog.focus();
          return;
        }
        // idx === -1 covers focus on the pane (tabindex=-1) or outside the
        // dialog entirely: both are pulled back in.
        const idx = items.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey) {
          if (idx <= 0) {
            e.preventDefault();
            items[items.length - 1]!.focus();
          }
        } else if (idx === -1 || idx === items.length - 1) {
          e.preventDefault();
          items[0]!.focus();
        }
      };

      close = () => {
        close = null;
        if (controller) {
          try {
            controller.abort();
          } catch {
            /* already settled */
          }
        }
        document.removeEventListener("keydown", onKeydown, true);
        overlay.remove();
        document.body.style.overflow = bodyOverflow; // release the scroll lock
        if (previouslyFocused.isConnected) previouslyFocused.focus();
      };

      overlay.addEventListener("mousedown", (e) => {
        if (e.target === overlay) close?.();
      });
      closeBtn.addEventListener("click", () => close?.());
      cancelBtn.addEventListener("click", () => close?.());
      // Capture phase: the Hypothes.is client also listens for keys at the
      // document level, and Escape must belong to the modal while it is open.
      document.addEventListener("keydown", onKeydown, true);

      const validate = () => {
        let firstBad: HTMLElement | null = null;
        const fail = (f: Field, msg: string) => {
          invalidate(f, msg);
          if (!firstBad) firstBad = f.control;
        };
        for (const f of [nameField, suggestionField, reasoningField]) clearInvalid(f);
        if (!nameInput.value.trim()) fail(nameField, "Please add your name.");
        if (asNote && !reasoning.value.trim()) fail(reasoningField, "Please write your comment.");
        else if (!asNote && !suggestion.value.trim() && !same())
          fail(suggestionField, "Please describe the change you would like.");
        else if (suggestion.value.length > MAX_SUGGESTION) {
          fail(
            suggestionField,
            "Please keep the suggestion under " + MAX_SUGGESTION + " characters.",
          );
        }
        if (firstBad) (firstBad as HTMLElement).focus();
        return !firstBad;
      };

      const setBusy = (busy: boolean) => {
        submitting = busy;
        submitBtn.disabled = busy || empty();
        submitBtn.textContent = busy ? "Sending…" : SEND;
      };

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (submitting || empty() || !validate()) return;

        // The text unchanged with a comment: a note to the authors, the comment its text.
        const note = asNote || same();
        const payload = {
          name: nameInput.value.trim(),
          suggestion: (note ? reasoning : suggestion).value.trim(),
          reasoning: note ? "" : reasoning.value.trim(),
          path: repoPath,
          website: hp.value,
          // A suggestion keeps the whole text it started from, for the author's word-by-word view.
          ...(about
            ? {
                paragraph: about.paragraph,
                quote: !note && original ? original : about.quote,
                page: about.page,
                ...(about.anchor ? { anchor: about.anchor } : {}),
                // A comment on the words, not a change to them (suggest-edit: no "started from" text).
                ...(note ? { note: true } : {}),
              }
            : {}),
          ...(who ? { identity: who.token } : {}),
          // Unticked: the key is left out, not false.
          ...(urgent.checked ? { urgent: true } : {}),
        };

        // Honeypot tripped: behave exactly like success, send nothing.
        if (payload.website) {
          showPane("Thank you", "Your suggestion has been received.");
          return;
        }

        setBusy(true);
        const c = (controller = new AbortController());
        const timer = setTimeout(() => c.abort(), FETCH_TIMEOUT);
        sendWrite(endpoint, JSON.stringify(payload), {
          signal: c.signal,
          onWait: () => {
            clearTimeout(timer);
            submitBtn.textContent = WAIT_MESSAGE;
          },
        })
          .then(async (res) => {
            // The body may be empty or not JSON on an error path.
            let data: unknown = null;
            try {
              data = await res.json();
            } catch {
              data = null;
            }
            if (!res.ok) {
              // `error` is log material only; `userMessage` rides along.
              const failure = new Error(
                ((data as { error?: string } | null)?.error as string) || "HTTP " + res.status,
              ) as Error & { userMessage?: string | null };
              failure.userMessage = safeUserMessage(data);
              throw failure;
            }
            return data;
          })
          .then((data) => {
            track("suggest_edit_submitted", { outcome: "success" });
            const issueUrl = (data as { issueUrl?: unknown } | null)?.issueUrl;
            showPane(
              asNote ? "Thank you — comment sent" : "Thank you — suggestion sent",
              "A maintainer will pick this up. Keep this link to see what they decide:",
              typeof issueUrl === "string" ? issueUrl : null,
            );
          })
          .catch((err: { userMessage?: string | null } | null) => {
            track("suggest_edit_submitted", { outcome: "error" });
            // Network failures and the timeout have no userMessage.
            showPane(
              "That did not go through",
              (err && err.userMessage) ||
                "Something went wrong sending your suggestion — nothing was lost. " +
                  "Try again in a moment, or use the Edit link above.",
              null,
              true,
            );
          })
          .finally(() => {
            clearTimeout(timer);
            if (controller === c) controller = null;
            if (submitBtn.isConnected) setBusy(false);
            else submitting = false;
          });
      });

      document.body.style.overflow = "hidden"; // scroll lock while the modal is up
      document.body.appendChild(overlay);
      nameInput.focus();
      track(about ? "section_note_opened" : "suggest_edit_opened"); // no path prop: Plausible records the page
    };

    // A throw anywhere in open() can't escape into the click handler: the
    // half-built overlay is reaped and the page carries on.
    const guarded = ((
      endpoint: string,
      repoPath: string,
      trigger: HTMLElement,
      about?: About,
      kind?: "note",
    ) => {
      try {
        open(endpoint, repoPath, trigger, about, kind);
      } catch {
        close = null;
        document.getElementById(OVERLAY_ID)?.remove();
        document.body.style.overflow = "";
      }
    }) as OpenModal;
    guarded.closeIfOpen = () => close?.();
    return guarded;
  } catch {
    return null; // feature absent; the button stays hidden
  }
})();

const PEDIT_STYLE_ID = "tb-pedit-style";

// The pencil sits in the paragraph's right margin and shows on hover. It is
// deliberately out of the tab order and hidden from assistive tech: a button
// after every paragraph would make the page tedious by keyboard and screen
// reader, and "Edit this page" covers the same ground for them. It holds no
// text (the icon's <svg> has no <title>), so Hypothes.is anchors don't move.
const pencilStyle = () => {
  if (document.getElementById(PEDIT_STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = PEDIT_STYLE_ID;
  style.textContent = `
[data-pnum] { position: relative; }
[data-pnum] > button.tb-pedit { position: absolute; top: 0.2em; right: -2.5rem; display: inline-flex; align-items: center;
  justify-content: center; width: 1.75rem; height: 1.75rem; padding: 0; margin: 0; border: 1px solid transparent;
  border-radius: 6px; background: none; color: var(--tb-faint, #9B9BA1); opacity: 0; cursor: pointer;
  transition: opacity 0.12s; }
[data-pnum]:hover > button.tb-pedit { opacity: 1; color: var(--tb-muted, #6E6E73); }
[data-pnum] > button.tb-pedit:hover { color: var(--tb-accent, #7C6CF0); border-color: var(--tb-border, #E6E6E6);
  background: var(--tb-bg-soft, #F7F7F5); }
@media (hover: none) { [data-pnum] > button.tb-pedit { opacity: 0.5; } }
@media (max-width: 800px) { [data-pnum] > button.tb-pedit { top: -1.55rem; right: 0; width: 1.4rem; height: 1.4rem; } }
/* The note button: in the pencil's place, or just below it where there is one. */
[data-pnum] > button.tb-pnote { position: absolute; top: 0.2em; right: -2.5rem; display: inline-flex; align-items: center;
  justify-content: center; width: 1.75rem; height: 1.75rem; padding: 0; margin: 0; border: 1px solid transparent;
  border-radius: 6px; background: none; color: var(--tb-faint, #9B9BA1); opacity: 0; cursor: pointer;
  transition: opacity 0.12s; }
[data-pnum] > button.tb-pedit + button.tb-pnote { top: calc(0.2em + 2rem); }
[data-pnum]:hover > button.tb-pnote { opacity: 1; color: var(--tb-muted, #6E6E73); }
[data-pnum] > button.tb-pnote:hover { color: var(--tb-accent, #7C6CF0); border-color: var(--tb-border, #E6E6E6);
  background: var(--tb-bg-soft, #F7F7F5); }
@media (hover: none) { [data-pnum] > button.tb-pnote { opacity: 0.5; } }
@media (max-width: 800px) {
  [data-pnum] > button.tb-pnote { top: -1.55rem; right: 0; width: 1.4rem; height: 1.4rem; }
  [data-pnum] > button.tb-pedit + button.tb-pnote { top: -1.55rem; right: 1.6rem; }
}
.popover button.tb-pedit, .popover button.tb-pnote { display: none; }
@media print { button.tb-pedit, button.tb-pnote { display: none !important; } }
`;
  document.head.appendChild(style);
};

const pencil = () => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "tb-pedit";
  b.tabIndex = -1;
  b.setAttribute("aria-hidden", "true");
  b.title = "Edit this paragraph";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", "15");
  svg.setAttribute("height", "15");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", PENCIL);
  path.setAttribute("fill", "currentColor");
  svg.append(path);
  b.append(svg);
  return b;
};

// Octicon (MIT): comment.
const NOTE_ICON =
  "M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z";

/** A paragraph's text as a reader sees it, on one line. */
const textOf = (p: HTMLElement): string => (p.textContent ?? "").replace(/\s+/g, " ").trim();

/**
 * The page's selected text, if any, with the numbered paragraph it starts in:
 * Contribute's form starts from it.
 */
const selectedAbout = (): About | undefined => {
  const sel = window.getSelection?.();
  if (!sel || sel.isCollapsed || !sel.rangeCount) return undefined;
  const anchor = anchorOf(sel.getRangeAt(0));
  if (!anchor) return undefined;
  const p = paraOf(sel.getRangeAt(0).startContainer)!;
  return {
    paragraph: anchor.start,
    quote: quoteOf(p),
    page: pagePath(),
    text: anchor.exact,
    anchor,
  };
};

const pagePath = () => location.pathname.replace(/\.html$/, "").replace(/\/index$/, "/");
const paraOf = (n: Node): HTMLElement | null | undefined =>
  (n instanceof Element ? n : n.parentElement)?.closest<HTMLElement>("article [data-pnum]");
const flat = (s: string) => s.replace(/\s+/g, " ");
const builtFrom = () =>
  document.querySelector<HTMLElement>("[data-source-commit]")?.dataset.sourceCommit ?? "";

/** The anchor of a selection inside the book's numbered paragraphs, else undefined. */
const anchorOf = (r: Range): Anchor | undefined => {
  const sp = paraOf(r.startContainer);
  const ep = paraOf(r.endContainer) ?? sp;
  if (!sp || !ep || sp.closest(".popover")) return undefined;
  const exact = flat(r.toString()).trim();
  if (!exact) return undefined;
  const before = document.createRange();
  before.setStart(sp, 0);
  before.setEnd(r.startContainer, r.startOffset);
  const after = document.createRange();
  after.setStart(r.endContainer, r.endOffset);
  after.setEnd(ep, ep.childNodes.length);
  return {
    start: Number(sp.dataset.pnum),
    end: Number(ep.dataset.pnum),
    exact: exact.slice(0, 2000),
    prefix: flat(before.toString()).trimStart().slice(-32),
    suffix: flat(after.toString()).trimEnd().slice(0, 32),
    text: textOf(sp),
    commit: builtFrom(),
  };
};

/** A whole paragraph as an anchor (the ¶ margin's note). */
const paragraphAnchor = (p: HTMLElement): Anchor => {
  const n = Number(p.dataset.pnum);
  return {
    start: n,
    end: n,
    exact: textOf(p),
    prefix: "",
    suffix: "",
    text: textOf(p),
    commit: builtFrom(),
  };
};

/**
 * "Comment on this": a small button under a selection in the book's text, which
 * opens the note form on it. It appears once the selection settles (longer on a
 * touch screen, so the system's own selection menu comes first), below the
 * selection so the two don't overlap, and goes when the selection does.
 */
const armSelectionComment = (open: (about: About, trigger: HTMLElement) => void) => {
  const w = window as unknown as { tbSelectionComment?: (a: About, t: HTMLElement) => void };
  const first = !w.tbSelectionComment;
  w.tbSelectionComment = open;
  if (!first) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "tb-sel-comment";
  btn.textContent = "Comment on this";
  btn.hidden = true;
  document.body.append(btn);
  let about: About | undefined;
  let timer = 0;
  const hide = () => {
    btn.hidden = true;
    about = undefined;
  };
  // Pressing the button mustn't clear the selection it is about.
  btn.addEventListener("pointerdown", (e) => e.preventDefault());
  btn.addEventListener("click", () => {
    const a = about;
    hide();
    if (a) w.tbSelectionComment?.(a, btn);
  });
  btn.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hide();
  });
  document.addEventListener("selectionchange", () => {
    clearTimeout(timer);
    const touch = window.matchMedia?.("(pointer: coarse)").matches;
    timer = window.setTimeout(
      () => {
        const next = selectedAbout();
        if (!next) return hide();
        const rects = window.getSelection()!.getRangeAt(0).getClientRects();
        const last = rects[rects.length - 1];
        if (!last) return hide();
        about = next;
        btn.hidden = false;
        const width = btn.offsetWidth || 130;
        const left = Math.max(
          8,
          Math.min(last.right - width / 2, document.documentElement.clientWidth - width - 8),
        );
        btn.style.left = `${left + window.scrollX}px`;
        btn.style.top = `${last.bottom + window.scrollY + (touch ? 28 : 8)}px`;
      },
      touch ? 700 : 250,
    );
  });
};

/** The start of a paragraph's text for a note: about 200 characters, cut at a word. */
const quoteOf = (p: HTMLElement): string => {
  const t = textOf(p);
  if (t.length <= 200) return t;
  const cut = t.slice(0, 199);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 100 ? cut.lastIndexOf(" ") : 199)}…`;
};

/**
 * "Note to the authors about ¶n" beside each numbered paragraph's pencil: the
 * note form, about that paragraph. Like the pencil, out of the tab order and
 * hidden from assistive tech: Contribute's Note to the authors covers the page.
 */
const armSectionNotes = (open: (about: About, trigger: HTMLElement) => void, howTo: string) => {
  const paras = Array.from(document.querySelectorAll<HTMLElement>("[data-pnum]")).filter(
    (p) => !p.closest(".popover") && !p.querySelector(":scope > button.tb-pnote"),
  );
  if (!paras.length) return;
  pencilStyle();
  const page = location.pathname.replace(/\.html$/, "").replace(/\/index$/, "/");
  for (const p of paras) {
    const n = Number(p.dataset.pnum);
    const b = pencil();
    b.className = "tb-pnote";
    b.title = `Note to the authors about ¶${n}`;
    b.querySelector("path")!.setAttribute("d", NOTE_ICON);
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      firstTime(b, howTo, `Continue: note on ¶${n}`, () =>
        open({ paragraph: n, quote: quoteOf(p), page, anchor: paragraphAnchor(p) }, b),
      );
    });
    p.append(b);
  }
};

// --- the header's menus and panels -------------------------------------------------

/**
 * A button that opens a menu or a panel under it: aria-expanded on the button,
 * one open at a time, a click elsewhere closes it. In a menu, the arrow keys,
 * Home and End move between items and Tab leaves (closing it); Escape closes
 * either and gives focus back to the button. `gate` runs before the first
 * open (the explainer, E).
 */
type Disclosure = { open: () => void; close: (focusButton?: boolean) => void };
const openNow = new Set<{ d: Disclosure; button: HTMLElement; panel: HTMLElement }>();
document.addEventListener("click", (e) => {
  const t = e.target as Element | null;
  // A click in a dialog (the explainer's Continue opens a menu) isn't "elsewhere".
  if (!t || !t.isConnected || t.closest?.("dialog")) return;
  for (const o of Array.from(openNow))
    if (t && !o.panel.contains(t) && !o.button.contains(t)) o.d.close(false);
});

/**
 * Where the Popover API exists (every current browser), an open menu, panel or
 * status line goes in the top layer, above everything on the page whatever its
 * stacking (the sidebars, the footer's Backlinks), and is placed under its
 * button in viewport coordinates: under the header's right-hand end, or across
 * the whole header when it's narrow (icons only). Elsewhere it stays an
 * absolutely placed child of the header, as before.
 */
const topLayer = (p: HTMLElement) => typeof p.showPopover === "function";
const placed = new Set<{ button: HTMLElement; panel: HTMLElement }>();
const place = (button: HTMLElement, panel: HTMLElement) => {
  const hdr = button.closest<HTMLElement>(".tb-header") ?? button;
  // The whole row (the "book" frame's, with the menu button and logo) is the span
  // a narrow panel takes; the header's own box starts after them.
  const row = button.closest<HTMLElement>(".tb-header-slot") ?? hdr;
  const h = row.getBoundingClientRect();
  const b = button.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const s = panel.style;
  s.boxSizing = "border-box";
  s.top = `${Math.max(h.bottom, 0) + 6}px`;
  s.maxHeight = `${Math.max(window.innerHeight - Math.max(h.bottom, 0) - 12, 120)}px`;
  const across = () => {
    s.left = `${Math.max(h.left, 0)}px`;
    s.right = "auto";
    s.width = `${Math.min(h.width, vw)}px`;
  };
  if (hdr.classList.contains("tb-hdr-icons") || hdr.getBoundingClientRect().width <= 640)
    return across();
  s.left = "auto";
  s.right = `${Math.max(vw - b.right, 0)}px`;
  s.width = "";
  // Right-aligned under its button, unless that runs it past the row's left end.
  if (panel.getBoundingClientRect().left < h.left) across();
};
const replace = () => {
  for (const o of Array.from(placed)) place(o.button, o.panel);
};
window.addEventListener("resize", replace);
window.addEventListener("scroll", replace, { passive: true });
const show = (button: HTMLElement, panel: HTMLElement) => {
  panel.hidden = false;
  if (!topLayer(panel)) return;
  panel.popover = "manual";
  if (!panel.dataset.tbTop) panel.showPopover();
  panel.dataset.tbTop = "1";
  placed.add({ button, panel });
  place(button, panel);
};
const hide = (panel: HTMLElement) => {
  for (const o of Array.from(placed)) if (o.panel === panel) placed.delete(o);
  if (panel.dataset.tbTop) panel.hidePopover();
  delete panel.dataset.tbTop;
  panel.hidden = true;
};

const disclosure = (
  button: HTMLButtonElement,
  panel: HTMLElement,
  isMenu: boolean,
  gate?: (open: () => void) => void,
): Disclosure => {
  const items = () =>
    Array.from(
      panel.querySelectorAll<HTMLElement>(isMenu ? '[role="menuitem"]' : "input, button, a[href]"),
    ).filter((el) => !el.hidden && !el.closest("[hidden]"));
  const entry = { d: null as unknown as Disclosure, button, panel };
  const d: Disclosure = {
    open() {
      for (const o of Array.from(openNow)) if (o !== entry) o.d.close(false);
      show(button, panel);
      button.setAttribute("aria-expanded", "true");
      openNow.add(entry);
      const first = isMenu
        ? items()[0]
        : (panel.querySelector<HTMLElement>("input:checked") ?? items()[0]);
      first?.focus();
    },
    close(focusButton = true) {
      if (panel.hidden) return;
      hide(panel);
      button.setAttribute("aria-expanded", "false");
      openNow.delete(entry);
      if (focusButton) button.focus();
    },
  };
  entry.d = d;
  button.addEventListener("click", () => {
    if (!panel.hidden) return d.close();
    if (gate) gate(d.open);
    else d.open();
  });
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && !panel.hidden) {
      e.preventDefault();
      e.stopPropagation();
      d.close(true);
      return;
    }
    if (!isMenu || panel.hidden || !panel.contains(e.target as Node)) return;
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => {
      e.preventDefault();
      list[(n + list.length) % list.length]?.focus();
    };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(list.length - 1);
    else if (e.key === "Tab") d.close(false);
  };
  panel.addEventListener("keydown", onKey);
  button.addEventListener("keydown", onKey);
  // A chosen item closes the menu; the action it starts takes focus from there.
  if (isMenu)
    panel.addEventListener("click", (e) => {
      const it = (e.target as HTMLElement).closest<HTMLElement>('[role="menuitem"]');
      if (!it) return;
      if (it.getAttribute("aria-disabled") === "true") {
        e.preventDefault();
        return;
      }
      d.close(false);
    });
  return d;
};

const el = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Record<string, string> = {},
  ...children: (Node | string | null)[]
): HTMLElementTagNameMap[K] => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "text") n.textContent = v;
    else if (k === "class") n.className = v;
    else n.setAttribute(k, v);
  }
  for (const c of children) if (c !== null) n.append(c);
  return n;
};

/** A modal <dialog>: Escape and Close shut it, and focus goes back to `trigger`. */
const dialog = (label: string, trigger: HTMLElement, ...body: Node[]) => {
  const d = el("dialog", { class: "tb-dialog", "aria-label": label });
  const x = el("button", {
    type: "button",
    class: "tb-dialog-x",
    "aria-label": "Close",
    text: "×",
  });
  x.addEventListener("click", () => d.close());
  d.append(x, ...body);
  let after: (() => void) | null = null;
  d.addEventListener("close", () => {
    d.remove();
    if (after) after();
    else if (trigger.isConnected) trigger.focus();
  });
  document.body.append(d);
  if (typeof d.showModal === "function") d.showModal();
  else d.setAttribute("open", "");
  return { d, closeThen: (fn: () => void) => ((after = fn), d.close()) };
};

const status = (text: string) => {
  const s = document.querySelector<HTMLElement>(".tb-hdr-status");
  if (!s) return;
  s.textContent = text;
  show(s.closest<HTMLElement>(".tb-header") ?? s, s);
  setTimeout(() => {
    if (s.textContent !== text) return;
    s.textContent = "";
    hide(s);
    s.hidden = false;
  }, 4000);
};

const copy = (text: string, done: () => void, failed: () => void) => {
  const legacy = () => {
    const ta = el("textarea", { readonly: "" });
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  };
  if (navigator.clipboard?.writeText)
    navigator.clipboard.writeText(text).then(done, () => (legacy() ? done() : failed()));
  else if (legacy()) done();
  else failed();
};

// --- E: how contributing works -----------------------------------------------------

const EXPLAINED = "tb-contribute-explained";
let explainedHere = false;
const explained = () => {
  if (explainedHere) return true;
  try {
    return localStorage.getItem(EXPLAINED) === "1";
  } catch {
    return false;
  }
};

/**
 * What the explainer says about each way to contribute: what it is, who sees it,
 * which account it needs. A book has the editor and the suggest form; an edition
 * has the GitHub link and no form (the header's data-routes says which).
 */
const ROUTES = {
  edit: {
    title: "Edit this page",
    short: "edit the page and propose your change",
    what: "Change the wording yourself. Your change goes to the authors as a proposal, and nothing in the book changes until they accept it.",
    who: "The authors review it. The proposal is public on the book's GitHub repository, and once it's accepted your GitHub name appears in the page's history.",
    account: "A free GitHub account.",
    link: ["Create a GitHub account ↗", "https://github.com/signup"],
  },
  github: {
    title: "Edit on GitHub",
    short: "suggest a change on GitHub",
    what: "Change the wording on GitHub. Your change goes to the edition's maintainers as a proposal, and nothing in the edition changes until they accept it.",
    who: "The edition's maintainers review it. The proposal is public on the edition's GitHub repository and shows your GitHub username.",
    account: "A free GitHub account.",
    link: ["Create a GitHub account ↗", "https://github.com/signup"],
  },
  // What suggest-edit puts on the issue: the note and the name. The form asks for
  // nothing else.
  note: {
    title: "Note to the authors",
    short: "send the authors a note",
    what: "Reword a paragraph where it stands, or tell the authors about a mistake or an idea, in a short form.",
    who: "The authors. It becomes a public issue on the book's GitHub repository, showing your name. It doesn't appear on this page.",
    account: "None. You give your name.",
  },
  // A book without Hypothes.is's public layer (edition-integrations'
  // publicAnnotations: false): comments live in groups only.
  groupComment: {
    title: "Comment in the margin",
    short: "comment in the margin, in your class's group",
    what: "Write in the margin with Hypothes.is, in a group such as your class's: highlight a passage and comment on it, or reply to someone else's comment.",
    who: "Only the members of the Hypothes.is group you post in, with your Hypothes.is username. Public comments are switched off on this book.",
    account: "A free Hypothes.is account, and membership of the group.",
    link: ["Create a Hypothes.is account ↗", "https://hypothes.is/signup"],
    // Hypothes.is keeps you signed in on its own site: logging out in the
    // sidebar alone signs the same person straight back in.
    switchNote:
      "Signed in as someone else? Use Switch account first: logging out in the sidebar alone keeps you signed in.",
  },
  comment: {
    title: "Public comment",
    short: "comment in the margin",
    what: "Write in the margin with Hypothes.is: highlight a passage and comment on it, or reply to someone else's comment.",
    who: "Anyone on the internet, with your Hypothes.is username.",
    account: "A free Hypothes.is account.",
    link: ["Create a Hypothes.is account ↗", "https://hypothes.is/signup"],
    // Hypothes.is keeps you signed in on its own site: logging out in the
    // sidebar alone signs the same person straight back in.
    switchNote:
      "Signed in as someone else? Use Switch account first: logging out in the sidebar alone keeps you signed in.",
  },
} as const;
const NUMBER = ["no", "one", "two", "three"];
/** Ends the hypothes.is session (a plain GET), so the sidebar's next Log in asks who you are. */
const SWITCH_ACCOUNT = "https://hypothes.is/logout";

/**
 * The explainer: this site's ways to contribute, who sees each and which account
 * it needs. With `then`, it ends with a button that carries on to what the
 * reader clicked.
 */
const explain = (
  trigger: HTMLElement,
  howTo: string,
  then?: { label: string; run: () => void },
) => {
  explainedHere = true;
  try {
    localStorage.setItem(EXPLAINED, "1");
  } catch {
    /* shown again on another page, then: harmless */
  }
  const route = ({
    title,
    what,
    who,
    account,
    link,
    switchNote,
  }: {
    title: string;
    what: string;
    who: string;
    account: string;
    link?: readonly [string, string];
    switchNote?: string;
  }) =>
    el(
      "section",
      { class: "tb-route" },
      el("h3", { text: title }),
      el("p", { text: what }),
      el("p", {}, el("strong", { text: "Who sees it: " }), who),
      el(
        "p",
        {},
        el("strong", { text: "Account: " }),
        account,
        link ? " " : null,
        link
          ? el("a", { href: link[1], target: "_blank", rel: "noopener noreferrer", text: link[0] })
          : null,
      ),
      switchNote
        ? el(
            "p",
            {},
            `${switchNote} `,
            el("a", {
              href: SWITCH_ACCOUNT,
              target: "_blank",
              rel: "noopener noreferrer",
              text: "Switch account ↗",
            }),
          )
        : null,
    );
  const actions = el("div", { class: "tb-dialog-row" });
  const header = document.querySelector<HTMLElement>(".tb-header");
  // Margin comments only where the page has a Hypothes.is client (edition-integrations
  // loads none on a book with neither the public layer nor its group set).
  const annotations = (window as unknown as { tbAnnotations?: Annotations }).tbAnnotations;
  const names = (header?.dataset.routes ?? "comment")
    .split(" ")
    .filter((r) => r !== "comment" || annotations)
    .map((r) => (r === "comment" && annotations?.groupsOnly ? "groupComment" : r))
    .filter((r): r is keyof typeof ROUTES => r in ROUTES);
  const what = names.includes("edit") || names.includes("note") ? "book" : "edition";
  const box = dialog(
    "How contributing works",
    trigger,
    el("h2", { text: "How contributing works" }),
    el("p", {
      text:
        names.length === 1
          ? `There is one way to help with this ${what}: ${ROUTES[names[0]!].short}. Below: who sees what you write, and which account you need.`
          : `There are ${NUMBER[names.length] ?? names.length} ways to help with this ${what}. They differ in who sees what you write, and in which account you need.`,
    }),
    ...names.map((n) => route(ROUTES[n])),
    el("p", {}, el("a", { href: howTo, text: "More about commenting and contributing" })),
    ...(header?.dataset.credits
      ? [
          el(
            "p",
            {},
            el("a", {
              href: `${header.dataset.credits}#how-credit-works`,
              text: "How credit works",
            }),
            ": who is named as an author, an editor or a contributor.",
          ),
        ]
      : []),
    actions,
  );
  const close = el("button", { type: "button", class: "tb-btn", text: "Close" });
  close.addEventListener("click", () => box.d.close());
  if (then) {
    const go = el("button", { type: "button", class: "tb-btn tb-btn-primary", text: then.label });
    go.addEventListener("click", () => box.closeThen(then.run));
    actions.append(close, go);
    go.focus();
  } else {
    actions.append(close);
    close.focus();
  }
};

/** The first Contribute, pencil or Annotate on this site shows the explainer first. */
const firstTime = (trigger: HTMLElement, howTo: string, label: string, run: () => void) =>
  explained() ? run() : explain(trigger, howTo, { label, run });

// --- F: cite --------------------------------------------------------------------

const pageUrl = () => {
  let path = location.pathname.replace(/\.html$/, "");
  if (path === "/index" || /\/index$/.test(path)) path = path.slice(0, -"index".length);
  return location.origin + path;
};

/**
 * The numbered paragraph the reader is on: the one the address names (#p4, or a
 * paragraph's own id), else the first whose text is below the header and on
 * screen. 0 when the page has none.
 */
const paragraphInView = (): number => {
  const paras = Array.from(document.querySelectorAll<HTMLElement>("article [data-pnum]"));
  if (!paras.length) return 0;
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id ? paras.find((p) => p.id === id) : undefined;
  if (target) return Number(target.dataset.pnum);
  const top =
    parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tb-hdr-bottom")) || 0;
  const seen = paras.find((p) => {
    const r = p.getBoundingClientRect();
    return r.bottom > top + 8 && r.top < window.innerHeight;
  });
  return Number((seen ?? paras[0]!).dataset.pnum) || 0;
};

const save = (text: string, type: string, name: string) => {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = el("a", { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

/**
 * Cite (a book on the builder): this paragraph, this chapter or the whole book,
 * in APA 7, Chicago, MLA or Harvard, with Copy, and BibTeX, RIS and CSL-JSON to
 * download. Opens on the paragraph when the address names one, else the chapter.
 * The reader's last style is kept for the next time.
 */
const citeDialog = (
  data: CiteData,
  header: HTMLElement,
  trigger: HTMLElement,
  attributionOf: () => Run[],
  fromPage = false,
) => {
  const para = data.chapter ? paragraphInView() : 0;
  const whole = (header.querySelector(".tb-type-badge")?.textContent ?? "book").toLowerCase();
  const scopes: [Scope, string][] = [
    ...(para ? [["paragraph", `This paragraph (¶${para})`] as [Scope, string]] : []),
    ...(data.chapter ? [["chapter", "This page"] as [Scope, string]] : []),
    ["book", `Whole ${whole}`],
  ];
  const named =
    /^#p\d+$/.test(location.hash) ||
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.hasAttribute("data-pnum");
  // "Cite this page" under the title opens on the page (the whole book on the index).
  let scope: Scope = para && named && !fromPage ? "paragraph" : data.chapter ? "chapter" : "book";
  let style: StyleKey = "apa";
  try {
    const kept = localStorage.getItem("tb-cite-style") as StyleKey | null;
    if (kept && STYLES.some(([k]) => k === kept)) style = kept;
  } catch {
    /* storage blocked: APA */
  }
  const text = el("p", { class: "tb-cite-text", "aria-live": "polite" });
  const said = el("span", { class: "tb-cite-said", role: "status" });
  const now = () => scoped(data, scope, new Date(), para);
  const draw = () => {
    said.textContent = "";
    text.textContent = "";
    for (const r of now().styles[style]) text.append(r.italic ? el("i", { text: r.text }) : r.text);
  };
  const seg = (
    name: string,
    legend: string,
    options: [string, string][],
    get: () => string,
    set: (v: string) => void,
  ) => {
    const box = el("div", { class: "tb-seg" });
    for (const [value, label] of options) {
      const input = el("input", { type: "radio", name, value });
      input.checked = get() === value;
      input.addEventListener("change", () => {
        set(value);
        draw();
      });
      box.append(el("label", {}, input, label));
    }
    return el("fieldset", {}, el("legend", { text: legend }), box);
  };
  const copyBtn = el("button", { type: "button", class: "tb-btn", text: "Copy" });
  copyBtn.addEventListener("click", () => {
    copy(
      plain(now().styles[style]),
      () => (said.textContent = "Copied"),
      () => (said.textContent = "Couldn't copy: select the text instead"),
    );
    track("citation_copied", { style, scope });
  });
  const file =
    (data.chapter?.URL ?? data.book.URL).replace(/\/$/, "").split("/").pop() || "citation";
  const formats: [string, string, string, (i: ReturnType<typeof now>["item"]) => string][] = [
    ["BibTeX", "bib", "application/x-bibtex", bibtex],
    ["RIS", "ris", "application/x-research-info-systems", ris],
    ["CSL-JSON", "json", "application/vnd.citationstyles.csl+json", cslJson],
  ];
  const downloads = el(
    "div",
    { class: "tb-dialog-row tb-cite-files" },
    el("span", { class: "tb-cite-said", text: "Download" }),
  );
  for (const [label, ext, type, make] of formats) {
    const b = el("button", { type: "button", class: "tb-btn", text: label });
    b.addEventListener("click", () => {
      const { item } = now();
      save(
        make(item),
        type,
        `${scope === "book" ? "book" : file}${scope === "paragraph" ? `-p${para}` : ""}.${ext}`,
      );
      track("citation_downloaded", { format: ext, scope });
    });
    downloads.append(b);
  }
  const lic = licenceName(header.dataset.licence ?? "");
  const attr = el("p", { class: "tb-cite-text" });
  for (const r of attributionOf()) attr.append(r.italic ? el("i", { text: r.text }) : r.text);
  draw();
  dialog(
    "Cite",
    trigger,
    el("h2", { text: "Cite" }),
    seg(
      "tb-cite-scope",
      "What",
      scopes,
      () => scope,
      (v) => (scope = v as Scope),
    ),
    seg(
      "tb-cite-style",
      "Style",
      STYLES,
      () => style,
      (v) => {
        style = v as StyleKey;
        try {
          localStorage.setItem("tb-cite-style", style);
        } catch {
          /* not kept */
        }
      },
    ),
    text,
    el("div", { class: "tb-dialog-row" }, said, copyBtn),
    downloads,
    el("h3", { text: lic ? `Attribution (${lic})` : "Attribution" }),
    attr,
  );
};

const cite = (header: HTMLElement, trigger: HTMLElement, fromPage = false) => {
  const input = {
    authors: header.dataset.authors ?? "",
    bookTitle: header.dataset.bookTitle ?? "",
    pageTitle: header.dataset.pageTitle ?? "",
    licence: header.dataset.licence ?? "",
    url: pageUrl(),
    accessed: new Date(),
  };
  const runs = (rs: Run[]) => {
    const p = el("p", { class: "tb-cite-text" });
    for (const r of rs) p.append(r.italic ? el("i", { text: r.text }) : r.text);
    return p;
  };
  const block = (title: string, rs: Run[]) => {
    const said = el("span", { class: "tb-cite-said", role: "status" });
    const b = el("button", { type: "button", class: "tb-btn", text: "Copy" });
    b.addEventListener("click", () =>
      copy(
        plain(rs),
        () => (said.textContent = "Copied"),
        () => (said.textContent = "Couldn't copy: select the text instead"),
      ),
    );
    return el(
      "section",
      {},
      el("h3", { text: title }),
      runs(rs),
      el("div", { class: "tb-dialog-row" }, said, b),
    );
  };
  const data = readCiteData(document);
  if (data) {
    // The builder's item, the same metadata as every citation (not the registry's authors).
    const own = data.chapter ?? data.book;
    const named = { ...input, authors: creditNames(own), url: own.URL };
    return citeDialog(data, header, trigger, () => attribution(named), fromPage);
  }
  const lic = licenceName(input.licence);
  dialog(
    "Cite this page",
    trigger,
    el("h2", { text: "Cite this page" }),
    block("APA 7", apa(input)),
    block(lic ? `Attribution (${lic})` : "Attribution", attribution(input)),
  );
};

// --- F: download ------------------------------------------------------------------

type Files = Partial<Record<"pdf" | "epub" | "odt", string>>;
type Downloads = { chapter: Files | null; book: Files | null };

/** The builder's downloads for this page (<script id="tb-downloads">), or null. */
const readDownloads = (): Downloads | null => {
  try {
    const d = JSON.parse(document.getElementById("tb-downloads")?.textContent ?? "") as Downloads;
    return d && (d.chapter || d.book) ? d : null;
  } catch {
    return null;
  }
};

/** Download: this chapter (PDF, EPUB), the whole book (PDF, EPUB, ODT), the Markdown source. */
const downloads = (
  d: Downloads,
  header: HTMLElement,
  trigger: HTMLElement,
  markdown: () => void,
) => {
  const LABELS: [keyof Files, string][] = [
    ["pdf", "PDF"],
    ["epub", "EPUB"],
    ["odt", "ODT (Word, LibreOffice)"],
  ];
  const whole = (header.querySelector(".tb-type-badge")?.textContent ?? "book").toLowerCase();
  const row = (title: string, files: Files | null, scope: string) => {
    const links = LABELS.filter(([ext]) => files?.[ext]).map(([ext, label]) => {
      const a = el("a", { class: "tb-btn", href: files![ext]!, download: "", text: label });
      a.addEventListener("click", () => track("download", { format: ext, scope }));
      return a;
    });
    return links.length
      ? [el("h3", { text: title }), el("div", { class: "tb-dialog-row tb-cite-files" }, ...links)]
      : [];
  };
  const md = el("button", { type: "button", class: "tb-btn", text: "Markdown" });
  md.addEventListener("click", markdown);
  dialog(
    "Download",
    trigger,
    el("h2", { text: "Download" }),
    ...row("This page", d.chapter, "chapter"),
    ...row(`Whole ${whole}`, d.book, "book"),
    el("h3", { text: "Source" }),
    el("div", { class: "tb-dialog-row tb-cite-files" }, md),
  );
};

// --- C: the Appearance panel ------------------------------------------------------

type Prefs = { get: (n: string) => string; set: (n: string, v: string) => void };
type Annotations = {
  /** No public layer: margin comments in groups only (edition-integrations). */
  groupsOnly?: boolean;
  open: () => Promise<boolean>;
  close?: () => void;
  enable: () => void;
  disable: () => { reload: boolean };
};

const appearance = (panel: HTMLElement, prefs: Prefs, annotations: Annotations | undefined) => {
  const groups: [string, string, [string, string][]][] = [
    [
      "text",
      "Text size",
      [
        ["small", "Small"],
        ["standard", "Standard"],
        ["large", "Large"],
      ],
    ],
    [
      "width",
      "Width",
      [
        ["standard", "Standard"],
        ["wide", "Wide"],
      ],
    ],
    [
      "theme",
      "Theme",
      [
        ["auto", "Auto"],
        ["light", "Light"],
        ["dark", "Dark"],
      ],
    ],
    [
      "numbers",
      "Paragraph numbers",
      [
        ["on", "On"],
        ["off", "Off"],
      ],
    ],
  ];
  if (annotations)
    groups.push([
      "annotations",
      annotations.groupsOnly ? "Margin comments" : "Public annotations",
      [
        ["on", "On"],
        ["off", "Off"],
      ],
    ]);
  const note = el("p", { class: "tb-panel-note", role: "status" });
  for (const [name, legend, options] of groups) {
    const seg = el("div", { class: "tb-seg" });
    for (const [value, label] of options) {
      const input = el("input", { type: "radio", name: `tb-pref-${name}`, value });
      input.checked = prefs.get(name) === value;
      input.addEventListener("change", () => {
        if (name === "annotations" && annotations) {
          note.textContent = "";
          if (value === "on") annotations.enable();
          else if (annotations.disable().reload) {
            const reload = el("button", { type: "button", class: "tb-btn", text: "Reload" });
            reload.addEventListener("click", () => location.reload());
            note.append(
              "Highlights hidden. The annotation tab goes away when the page reloads.",
              reload,
            );
          }
          return;
        }
        prefs.set(name, value);
        if (name === "numbers") track("paragraph_numbers_toggled", { to: value });
      });
      seg.append(el("label", {}, input, label));
    }
    const fs = el("fieldset", {}, el("legend", { text: legend }), seg);
    if (name === "annotations") fs.append(note);
    if (name === "width") widthRow(panel, fs);
    panel.append(fs);
  }
};

/**
 * The Width row shows only where Wide changes the reading column: measured each
 * time the panel opens and while it is open, by setting each width on the page
 * in turn and reading the article's width (synchronously, so neither is painted).
 */
const widthRow = (panel: HTMLElement, row: HTMLElement) => {
  // Two empty probes beside the article, one at each width's measure: the page
  // itself doesn't change, so nothing reflows or scrolls.
  const probe = (em: string) =>
    el("div", {
      "aria-hidden": "true",
      style: `height:0;visibility:hidden;margin:0;max-width:calc(var(${em}) * var(--tb-size-body) * var(--tb-text-scale))`,
    });
  const fit = () => {
    const art = document.querySelector("article");
    if (!art?.parentElement || panel.hidden) return;
    const a = probe("--tb-measure-standard-em");
    const b = probe("--tb-measure-wide-em");
    art.parentElement.append(a, b);
    const standard = a.getBoundingClientRect().width;
    const wide = b.getBoundingClientRect().width;
    a.remove();
    b.remove();
    // At least an em of body text wider, or it isn't a different width.
    row.hidden = !(wide - standard >= 16);
  };
  new MutationObserver(fit).observe(panel, { attributes: true, attributeFilter: ["hidden"] });
  window.addEventListener("resize", fit);
};

/** The width at and below which the explorer is a drawer (edition-integrations' breakpointBand). */
const narrow = () =>
  window.matchMedia(
    `(max-width: ${(window as { __tbLayout?: { narrow?: string } }).__tbLayout?.narrow ?? "800px"})`,
  ).matches;

/**
 * The header row's height and bottom edge, for what opens below it on a narrow
 * screen (the drawer, the annotation sidebar) and what sticks below it on a wide
 * one (the sidebars): --tb-hdr-h and --tb-hdr-bottom on the root.
 */
const headerEdges = (row: HTMLElement) => {
  let queued = false;
  const set = () => {
    queued = false;
    const r = row.getBoundingClientRect();
    const s = document.documentElement.style;
    s.setProperty("--tb-hdr-h", `${Math.round(r.height)}px`);
    s.setProperty("--tb-hdr-bottom", `${Math.max(0, Math.round(r.bottom))}px`);
  };
  const later = () => {
    if (!queued) ((queued = true), requestAnimationFrame(set));
  };
  set();
  window.addEventListener("scroll", later, { passive: true });
  window.addEventListener("resize", later);
  if (typeof ResizeObserver === "function") new ResizeObserver(later).observe(row);
};

// --- wiring --------------------------------------------------------------------------

/** Opens the editor the given #edit names; set by armEditor for this page. */
let openFromHash: ((hash: string, push: boolean) => void) | null = null;
// Forward onto an #edit entry, or #edit typed into the address bar.
window.addEventListener("popstate", () => openFromHash?.(location.hash, false));

/**
 * The editor on the Edit item and, where there are numbered paragraphs, on each.
 * `back` is where focus returns when the editor closes: the Contribute button,
 * since the item itself is in a closed menu by then.
 */
const armEditor = (
  edit: HTMLAnchorElement,
  endpoint: string,
  back: HTMLElement,
  howTo: string,
  suggest?: () => void,
) => {
  const base = {
    endpoint,
    path: edit.dataset.path ?? "",
    repo: edit.dataset.repo ?? "",
    githubHref: edit.href,
    builtBlob: edit.closest<HTMLElement>(".tb-page-controls")?.dataset.sourceBlob,
    suggest,
    track,
  };
  edit.addEventListener("click", (e) => {
    // Cmd/Ctrl/Shift/middle click: the reader asked for GitHub in a new tab.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      track("edit_on_github_clicked");
      return;
    }
    e.preventDefault();
    openEditor({ ...base, mode: "page", trigger: back });
  });
  const pencils = new Map<string, { p: HTMLElement; b: HTMLButtonElement }>();
  const paras = Array.from(document.querySelectorAll<HTMLElement>("[data-pnum]")).filter(
    (p) => !p.closest(".popover") && !p.querySelector(":scope > button.tb-pedit"),
  );
  if (paras.length) pencilStyle();
  for (const p of paras) {
    const b = pencil();
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      firstTime(b, howTo, `Continue: edit ¶${p.dataset.pnum}`, () =>
        openEditor({ ...base, mode: "paragraph", para: p, trigger: b }),
      );
    });
    p.append(b);
    pencils.set(p.dataset.pnum ?? "", { p, b });
  }
  openFromHash = (hash, push) => {
    const m = EDIT_HASH.exec(hash);
    if (!m) return;
    const at = m[1] ? pencils.get(m[1]) : undefined;
    openEditor(
      at
        ? { ...base, mode: "paragraph", para: at.p, trigger: at.b, push }
        : { ...base, mode: "page", trigger: back, push },
    );
  };
};

/**
 * Page history on the Page history item, when the builder gave it an endpoint; and
 * what the address asks for: ?version=<id> reads an old version in the page's own
 * layout (version.ts), ?changes=<id> or ?compare=<a>..<b> opens Page history on that diff.
 */
const armHistory = (link: HTMLAnchorElement, endpoint: string, back: HTMLElement) => {
  const options = (start?: Parameters<typeof openHistory>[0]["start"]) => ({
    endpoint,
    bookHistoryUrl: link.dataset.bookHistory,
    path: link.dataset.path ?? "",
    title: (document.querySelector("h1.article-title")?.textContent ?? "").trim(),
    githubHref: link.href,
    trigger: back,
    track,
    start,
  });
  link.addEventListener("click", (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openHistory(options());
  });
  if (!link.dataset.bookHistory) return leaveVersion();
  const q = new URLSearchParams(location.search);
  const compare = q.get("compare")?.split("..");
  if (versionParam(location.search))
    void mountVersion({
      endpoint,
      bookHistoryUrl: link.dataset.bookHistory,
      path: link.dataset.path ?? "",
      track,
    });
  else {
    leaveVersion();
    if (q.get("changes")) openHistory(options({ changes: q.get("changes")! }));
    else if (compare?.length === 2) openHistory(options({ compare: [compare[0]!, compare[1]!] }));
  }
};

/**
 * Header items never clip: when the header's contents are wider than the header
 * (labels, a long title, an annotation count, a larger font), it goes to icons;
 * if the icons still don't fit, it goes tight: Reader mode moves into ⋯ and the
 * icons' side padding narrows (each stays at least 24px wide). Measured with the
 * labels and Reader mode shown, on every change of the header's or its
 * controls' size.
 *
 * The logo before it in the "book" frame's row is the full wordmark only where
 * the row has room for it, and it gives way first: the fit is made with the
 * icon, then the wordmark is kept only if it changes nothing else: no overflow,
 * the labels shown (or hidden) as they were, the title and breadcrumb uncut.
 */
const fitHeader = (header: HTMLElement) => {
  const reader = header.querySelector<HTMLElement>("[data-tb-reader]");
  const readerItem = header.querySelector<HTMLElement>("[data-tb-reader-item]");
  const over = () => header.scrollWidth > header.clientWidth + 1;
  const row = header.parentElement?.classList.contains("tb-header-slot")
    ? header.parentElement
    : null;
  const logo = row?.querySelector(".home-link") ? row : null;
  const label = header.querySelector<HTMLElement>(".tb-hdr-label");
  const labelsShown = () => !!label && getComputedStyle(label).position !== "absolute";
  const where = header.querySelector<HTMLElement>(".tb-hdr-where");
  const cut = (el: Element | null) => !!el && el.scrollWidth > el.clientWidth + 1;
  const roomy = (labels: boolean) =>
    !over() &&
    labelsShown() === labels &&
    !cut(where) &&
    !Array.from(where?.querySelectorAll(".tb-hdr-title, .tb-hdr-crumbs a") ?? []).some(cut);
  const setLogo = (full: boolean) => {
    logo?.classList.toggle("tb-logo-full", full);
    logo?.classList.toggle("tb-logo-icon", !full);
  };
  const fit = () => {
    const hasReader = !!reader && !!readerItem && header.dataset.tbHasReader === "1";
    setLogo(false);
    header.classList.remove("tb-hdr-icons", "tb-hdr-tight");
    if (hasReader) {
      reader.hidden = false;
      readerItem.hidden = true;
    }
    if (over()) header.classList.add("tb-hdr-icons");
    if (over()) {
      header.classList.add("tb-hdr-tight");
      if (hasReader) {
        reader.hidden = true;
        readerItem.hidden = false;
      }
    }
    const labels = labelsShown();
    if (logo && roomy(labels)) {
      setLogo(true);
      if (!roomy(labels)) setLogo(false);
    }
    replace();
  };
  fit();
  // The window (and zoom); the header's own width (the page padded for the open
  // annotation sidebar); the controls' size (an annotation count arriving). A fit
  // ends at the size it started from, so it doesn't feed back into itself.
  window.addEventListener("resize", fit);
  // Web fonts change the title's width without changing the header's.
  void document.fonts?.ready.then(fit);
  if (typeof ResizeObserver === "function") {
    const ro = new ResizeObserver(() => requestAnimationFrame(fit));
    ro.observe(header);
    const actions = header.querySelector(".tb-hdr-actions");
    if (actions) ro.observe(actions);
  }
  return fit;
};

const armHeader = (header: HTMLElement) => {
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => header.querySelector<T>(sel);
  const howTo = header.dataset.howTo ?? "/how-to-comment";
  const w = window as unknown as { tbPrefs?: Prefs; tbAnnotations?: Annotations };
  const contribute = $<HTMLButtonElement>("[data-tb-contribute]");
  const more = $<HTMLButtonElement>("[data-tb-more]");
  const each = (fn: () => void) => {
    try {
      fn();
    } catch {
      /* that control stays hidden; the rest of the header works */
    }
  };

  // A: Search opens Quartz's own search (Cmd/Ctrl-K is its own binding).
  each(() => {
    const search = $<HTMLButtonElement>("[data-tb-search]");
    const quartz = document.querySelector<HTMLButtonElement>(".search .search-button");
    if (!search || !quartz) return;
    search.addEventListener("click", () => quartz.click());
    search.hidden = false;
  });

  // The explorer's menu (where it is a drawer) and Quartz's reader mode, as header
  // buttons that press Quartz's own, which stay in the page out of sight.
  each(() => {
    const menu = $<HTMLButtonElement>("[data-tb-menu]");
    const explorer = document.querySelector<HTMLElement>(".explorer");
    const quartz = explorer?.querySelector<HTMLButtonElement>(".mobile-explorer");
    if (!menu || !explorer || !quartz) return;
    // First in the "book" frame's row, at its left edge, before the logo.
    const row = header.parentElement;
    if (row?.classList.contains("tb-header-slot")) row.prepend(menu);
    const drawer = explorer.querySelector<HTMLElement>(".explorer-content");
    if (drawer?.id) menu.setAttribute("aria-controls", drawer.id);
    // Quartz's button is out of sight and out of the tab order: this one opens
    // the drawer, below the header, and closes it again in the same place.
    quartz.tabIndex = -1;
    quartz.setAttribute("aria-hidden", "true");
    const label = menu.querySelector(".tb-hdr-label");
    const isOpen = () => !explorer.classList.contains("collapsed");
    const sync = () => {
      const open = isOpen();
      menu.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("tb-closes", open);
      if (label) label.textContent = open ? "Close menu" : "Menu";
    };
    new MutationObserver(sync).observe(explorer, { attributes: true, attributeFilter: ["class"] });
    menu.addEventListener("click", () => {
      if (!isOpen()) w.tbAnnotations?.close?.();
      quartz.click();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !isOpen() || !narrow()) return;
      quartz.click();
      menu.focus();
    });
    sync();
    menu.hidden = false;
  });
  each(() => {
    const reader = $<HTMLButtonElement>("[data-tb-reader]");
    const item = $<HTMLButtonElement>("[data-tb-reader-item]");
    const quartz = document.querySelector<HTMLButtonElement>(".sidebar .readermode");
    if (!reader || !item || !quartz) return;
    const sync = () =>
      reader.setAttribute(
        "aria-pressed",
        String(document.documentElement.getAttribute("reader-mode") === "on"),
      );
    document.addEventListener("readermodechange", sync);
    reader.addEventListener("click", () => quartz.click());
    item.addEventListener("click", () => quartz.click());
    sync();
    header.dataset.tbHasReader = "1";
    reader.hidden = false;
  });

  // A, D: Annotate, and Public comment in the Contribute menu.
  const openAnnotations = () => {
    track("annotation_badge_clicked");
    void w.tbAnnotations!.open().then((ok) => {
      if (!ok)
        status("Hypothes.is didn't load. A browser extension or the network may be blocking it.");
    });
  };
  each(() => {
    if (!w.tbAnnotations) {
      // A book whose margin comments wait for a class group (edition-integrations:
      // no public layer, no restricted group yet): the item is there, greyed out.
      // Setting the group's id loads the client, and this becomes the live item.
      const comment = $<HTMLButtonElement>("[data-tb-comment]");
      if (comment && (window as unknown as { tbCommentsComing?: boolean }).tbCommentsComing) {
        const t = comment.querySelector(".tb-mi-t");
        const sub = comment.querySelector(".tb-mi-s");
        if (t) t.textContent = ROUTES.groupComment.title;
        if (sub) sub.textContent = "Coming soon for classes";
        comment.setAttribute("aria-disabled", "true");
        comment.hidden = false;
      }
      return;
    }
    const annotate = $<HTMLButtonElement>("[data-tb-annotate]");
    if (annotate) {
      // On a narrow screen the open sidebar is below the header, across the
      // screen: Annotate is its Close, in the same place.
      const label = annotate.querySelector(".tb-hdr-label");
      const closes = () =>
        narrow() && document.documentElement.classList.contains("tb-hypothesis-expanded");
      const sync = () => {
        const c = closes();
        annotate.classList.toggle("tb-closes", c);
        if (label) label.textContent = c ? "Close annotations" : "Annotate";
      };
      document.addEventListener("tb-hypothesis-layout", sync);
      window.addEventListener("resize", sync);
      // Hypothes.is closes its sidebar itself on any press in the page, this button
      // included, so by the click it may already read as closed: what the button
      // does is decided by the state when the press began. Close never opens it
      // again (open retries until the sidebar holds).
      let closedAtPress: boolean | null = null;
      annotate.addEventListener("pointerdown", () => (closedAtPress = closes()), true);
      annotate.addEventListener("click", () => {
        const closing = closedAtPress ?? closes();
        closedAtPress = null;
        if (closing) return w.tbAnnotations!.close?.();
        const explorer = document.querySelector(".explorer");
        if (explorer && !explorer.classList.contains("collapsed") && narrow())
          explorer.querySelector<HTMLButtonElement>(".mobile-explorer")?.click();
        firstTime(annotate, howTo, "Continue: open annotations", openAnnotations);
      });
      if (!annotate.querySelector(".tb-anno-count"))
        annotate.append(el("span", { class: "tb-anno-count" }));
      annotate.hidden = false;
    }
    const comment = $<HTMLButtonElement>("[data-tb-comment]");
    if (comment) {
      comment.addEventListener("click", openAnnotations);
      if (w.tbAnnotations.groupsOnly) {
        const t = comment.querySelector(".tb-mi-t");
        const sub = comment.querySelector(".tb-mi-s");
        if (t) t.textContent = ROUTES.groupComment.title;
        if (sub) sub.textContent = "Hypothes.is account · only your group sees it";
      }
      comment.hidden = false;
    }
  });

  // D: Contribute.
  each(() => {
    const menu = $("#tb-contribute-menu");
    if (!contribute || !menu) return;
    disclosure(contribute, menu, true, (open) =>
      firstTime(contribute, howTo, "Continue to Contribute", open),
    );
    $("[data-tb-explain]")?.addEventListener("click", () => explain(contribute, howTo));
    const suggestBtn = $<HTMLButtonElement>("button.tb-suggest-btn");
    const endpoint = suggestBtn?.dataset.endpoint;
    const suggest =
      suggestBtn && endpoint && openSuggestModal
        ? () =>
            openSuggestModal(endpoint, suggestBtn.dataset.path ?? "", contribute, selectedAbout())
        : undefined;
    const edit = $<HTMLAnchorElement>("a.edit-on-github");
    const editEndpoint = edit?.dataset.editEndpoint;
    if (edit && editEndpoint) {
      armEditor(edit, editEndpoint, contribute, howTo, suggest);
      // Loaded with #edit. A reload of the editor's own entry (its state
      // survives) opens in place: the page's entry is under it. A link or a
      // typed #edit has none, so the entry becomes the page and the editor
      // pushes its own on top: Back always lands on the page.
      if (EDIT_HASH.test(location.hash)) {
        const hash = location.hash;
        const ours = (window.history.state as typeof EDITOR_STATE | null)?.tbEditor === true;
        if (!ours)
          window.history.replaceState(
            window.history.state,
            "",
            location.pathname + location.search,
          );
        openFromHash?.(hash, !ours);
      }
    } else edit?.addEventListener("click", () => track("edit_on_github_clicked"));
    if (suggestBtn && suggest) {
      // Every note points at words or a paragraph: with nothing selected, say how
      // (a page with no numbered paragraphs has nothing to point at).
      suggestBtn.addEventListener("click", () => {
        const about = selectedAbout();
        if (about)
          return openSuggestModal!(
            endpoint!,
            suggestBtn.dataset.path ?? "",
            contribute,
            about,
            "note",
          );
        if (!document.querySelector("article [data-pnum]")) return suggest();
        dialog(
          "Note to the authors",
          contribute,
          el("h2", { text: "Note to the authors" }),
          el("p", {
            text: "Select the words your note is about, then choose Note to the authors again. Or use the note button beside a paragraph.",
          }),
        );
      });
      suggestBtn.hidden = false;
      // After the pencils, so each note sits just below its paragraph's pencil.
      const note = (about: About, trigger: HTMLElement) =>
        openSuggestModal!(endpoint!, suggestBtn.dataset.path ?? "", trigger, about, "note");
      armSectionNotes(note, howTo);
      armSelectionComment(note);
    }
    contribute.hidden = false;
  });

  // C: Appearance.
  each(() => {
    const aa = $<HTMLButtonElement>("[data-tb-appearance]");
    const panel = $("#tb-appearance");
    if (!aa || !panel || !w.tbPrefs) return;
    appearance(panel, w.tbPrefs, w.tbAnnotations);
    disclosure(aa, panel, false);
    aa.hidden = false;
  });

  // F: ⋯
  each(() => {
    const menu = $("#tb-more-menu");
    if (!more || !menu) return;
    disclosure(more, menu, true);
    $("[data-tb-cite]")?.addEventListener("click", () => cite(header, more));
    // The same dialog from a button under the page title (and byline).
    const meta = document.querySelector(".page-header h1.article-title");
    if ($("[data-tb-cite]") && meta && !document.querySelector(".tb-cite-page")) {
      const at = meta.parentElement!.querySelector(".content-meta") ?? meta;
      const btn = el("button", {
        type: "button",
        class: "tb-btn tb-cite-page",
        text: "Cite this page",
      });
      btn.addEventListener("click", () => cite(header, btn, true));
      at.after(btn);
    }
    $("[data-tb-print]")?.addEventListener("click", () => window.print());
    const history = $<HTMLAnchorElement>("a.tb-history-link");
    if (history?.dataset.revisionEndpoint)
      armHistory(history, history.dataset.revisionEndpoint, more);
    const backlinks = $<HTMLButtonElement>("[data-tb-backlinks]");
    const box = document.querySelector<HTMLElement>(".backlinks");
    if (backlinks) {
      if (!box || !box.querySelector("a.internal")) {
        backlinks.setAttribute("aria-disabled", "true");
        backlinks.append(el("span", { class: "tb-mi-s", text: "No other page links here" }));
      } else
        backlinks.addEventListener("click", () => {
          const h = box.querySelector<HTMLElement>("h3") ?? box;
          h.tabIndex = -1;
          box.scrollIntoView({ block: "start" });
          h.focus({ preventScroll: true });
        });
    }
    const download = $<HTMLButtonElement>("[data-tb-download]");
    const files = readDownloads();
    if (download && files) {
      // The builder's downloads: the item opens a small chooser instead.
      const t = download.querySelector(".tb-mi-t");
      if (t) t.textContent = "Download…";
    }
    const markdown = () =>
      fetch(download!.dataset.tbDownload!)
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
        .then((blob) => {
          const url = URL.createObjectURL(blob);
          const a = el("a", { href: url, download: download!.dataset.file ?? "page.md" });
          document.body.append(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        })
        .catch(() => status("That didn't download just now. View source has the same file."));
    download?.addEventListener("click", () =>
      files ? downloads(files, header, more, markdown) : markdown(),
    );
    more.hidden = false;
  });

  // Last: the armed controls are all shown now, so the fit is measured on them.
  each(() => void fitHeader(header));
  each(() => {
    const row = header.parentElement;
    headerEdges(row?.classList.contains("tb-header-slot") ? row : header);
  });
};

// Wires the header once per page. "nav" fires after each full load, and after
// each route swap on a site with SPA on.
const wire = () => {
  try {
    openSuggestModal?.closeIfOpen();
    closeEditorIfOpen();
    closeHistoryIfOpen();
    for (const header of Array.from(document.querySelectorAll<HTMLElement>(".tb-page-controls"))) {
      if (header.dataset.tbWired) continue;
      header.dataset.tbWired = "1";
      armHeader(header);
      const mount = document.querySelector<HTMLElement>("[data-tb-book-history]");
      if (mount && header.dataset.bookHistory)
        void mountBookHistory(
          mount,
          header.dataset.bookHistory,
          header.dataset.revisionEndpoint ?? "",
        ).catch(() => {});
    }
  } catch {
    /* the header stays as rendered: its links still go to GitHub */
  }
};
document.addEventListener("nav", wire);
export {};
