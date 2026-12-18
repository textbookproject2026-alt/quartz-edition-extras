# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- History v3 (18 Dec 2026): text first, no lists. ⋯ → History opens the page itself
  in history mode (quartz-book's `<slug>/v/latest`); /history is one grid of pages by
  months that quartz-book writes. book-history.ts now only sends old addresses
  (`?page=`, `#v-…`, `#pr-…`, `#issue-…`) where they lead; history-mode.ts drives a
  version's page (Next change, folds, Compare with) and sends `?version=`,
  `?changes=` and `?compare=` on a page to the version pages and `/compare`. The v2
  rows, timeline, filters and Coming next are gone from readers' history.

- History v2 (18 Dec 2026): one History per book. ⋯ has *History* (this page's
  history on the book's /history, under its chip; the whole book from the front
  page) in place of Page history and Book history, and *Book statistics* directly
  under it on every page (greyed, saying why, on a book Plausible doesn't count).
  /history (book-history.ts) reads the new layout: a timeline, Coming next, rows that
  open on their changed paragraphs, Compare with, `?page=` scope, one row open at a
  time, hidden identities never named, `?embed=1` for the author site. Old
  `?changes=` and `?compare=` addresses go to /history. Note summaries say
  "Note on ¶ n" and their words, never a file path.

- History redesign (18 Dec 2026). Page history is Wikipedia's revision history:
  one row per published version (date, people with roles, summary, +n / −n words,
  Read, Changes), minor ones behind "Show minor changes", two radio columns and
  Compare, a one-line notice of what waits to be published and what readers
  suggested, and Suggestions (Open / Declined). The diff shows only changed
  paragraphs with their ¶, a greyed paragraph either side and "Show whole page",
  with ← Older / Newer → stepping. Read opens the old version in the page itself at
  `?version=<id>` (version.ts) under a sticky banner; `?changes=<id>` and
  `?compare=<a>..<b>` open the diff. /history (book-history.ts) enhances
  quartz-book's static activity bar and day-grouped list: filters combine from the
  address, open suggestions are added, follow links land on their item wherever it
  is. Reads history.json version 2 only.

### Removed

- version.ts (Read in the page by fetch): quartz-book writes each version's page.
- The Page history panel (history.ts keeps the shared helpers only).
- Page statistics in ⋯. Book statistics is now on every page, opening the public
  dashboard on that page (the front page: the whole book).

### Fixed

- "This is urgent" (18 Dec 2026): the checkbox was invisible on the books (0px
  wide): the forms reset its width and border, and Quartz draws checkboxes itself
  (appearance none, a 16px bordered box). The forms' input rules now leave
  checkboxes out, and the box is only sized (1rem) and placed, so the book's
  stylesheet draws it, ticked and unticked. `scripts/check-urgent-checkbox.mjs`
  checks the drawn box on a built book in the layout workflow.

### Added

- "This is urgent" (17 Dec 2026): a checkbox, with a hint wired through
  aria-describedby, on the note/suggestion form (`#tb-sg-urgent`) and in the
  editor's Propose changes dialog (`#tb-ed-urgent`). Ticked, the payload carries
  `urgent: true` (unticked, the key is left out); the suggest-edit function labels
  the item `urgent` and the authors are emailed at once instead of in their daily
  digest. The modal's full-width input rule is overridden for the checkbox.

- `donateUrl` (the registry's platform.donate_url, from the builder): set, ⋯ gets
  "Donate ↗" and the book frame draws the donation line and a Donate button above
  the site footer, a plain link to PayPal in a new tab (no PayPal script). Never
  in print. "" (the default): neither, and the page is as before.
- Page history is a timeline: Being edited (proposed, then drafts) above Published,
  releases as milestones, Show changes, Read this version (with a banner) and
  Compare. Book history (⋯) and the /history page's script: proposed dots, tap to
  read a dot, the book's timeline with filters. Dates from history.json show the
  same day in every time zone.

### Changed

- The History panel dresses as the reader's header: the --tb-* tokens (light and
  dark), the UI font for controls and the text font for what changed. Its header is
  "Page history › <page title>" with a Close button; no repo, file path or branch.
  Rows say what changed in plain words (`summary()`: "Paragraph 12 changed", "Text
  changed", "First published"; people's own messages stay) and "Published <date>, by
  <name>". The history link no longer carries data-repo/data-branch.
- The History panel's What changed (rich-diff.ts) hides the front matter and shows
  each line as the page does: headings, bold, italics, links, lists and quotes as
  formatting, not their marks. Removed and added lines are tinted; within a changed
  line the removed and added words are <del>/<ins>. "Only the page's details
  changed" when only the front matter did.
- The controls row is now a sticky header on every page: the book's title and the
  page's place on the left; Search (Quartz's own, also Cmd/Ctrl-K), Contribute ▾,
  Annotate, Appearance (Aa) and ⋯ on the right, icons only on a phone. Contribute
  holds Edit this page (or Edit on GitHub ↗ without an editor), Note to the authors
  (the suggest form), Public comment and How contributing works, each with a
  one-line subtitle. ⋯ holds Cite this page (APA 7 and a CC attribution line, each
  with Copy), Print, Page history, What links here, Download as Markdown and View
  source at the build's commit. A first Contribute, pencil or Annotate on a site
  shows how contributing works, once. Options `authors`, `licence`, `howTo`; a
  page with frontmatter `tbBuilderPage: true` gets the header without the items
  that need a source file. Every menu and panel: aria-expanded, Escape closes it
  and gives focus back.

- The in-site editor needs GitHub sign-in, asked for before the source loads: a reader
  who isn't signed in gets a "Sign in with GitHub" panel (the popup, so the page and
  paragraph stay put) and a one-line pointer to "Suggest an edit", which needs no
  account. The name-and-email path is gone from the editor.
- The editor is one history entry on the page (`#edit`, or `#edit-<¶>` for a
  paragraph). Back, Escape, Cancel and × close it back to the page at the scroll
  position it was opened from; a reload with `#edit` reopens it; Forward reopens it.
  Before, Back left the page for the one before it (often the chapters listing).

### Added

- Options `sourceCommit` and `sourceBlobs` (set by the shared builder): the controls
  row carries `data-source-path`, `data-source-commit` and `data-source-blob`. When the
  drafts blob the editor loads differs from the built one, it says "This page has
  changes waiting for review; you're editing the latest draft."

- The History panel: with `revisionEndpoint` set (the shared builder sets it for every
  book) and the editor on, "View revision history ↗" becomes "History", which lists the
  page's published revisions (the builder's `/.well-known/history/<slug>.json`) in the
  editor's overlay. Opening one loads its diff (the editor's Changes view) and the page
  as it was from the platform function's `/api/page-revision`. No-script and modified
  clicks still go to GitHub. Events `page_history_opened`, `page_revision_opened`.
- The in-site editor: with `suggestEndpoint` set, "Edit on GitHub ↗" becomes "Edit
  this page", a GitHub-style editor (Edit / Preview / Changes, Propose changes) that
  sends a pull request into the book's drafts branch through the platform function's
  `/api/propose-edit`, signed in with GitHub. Numbered paragraphs get a
  pencil that opens it on one paragraph. Option `editor` (default `true`). Events
  `page_editor_opened`, `page_edit_submitted`, `github_signin`.
- Initial Quartz community plugin template.
