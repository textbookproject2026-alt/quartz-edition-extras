import { createRequire } from 'module';

createRequire(import.meta.url);

// node_modules/preact/dist/preact.mjs
var n;
var l;
var u;
var v = [];
function _(l2, u2, t2) {
  var i2, o2, r2, e2 = {};
  for (r2 in u2) "key" == r2 ? i2 = u2[r2] : "ref" == r2 ? o2 = u2[r2] : e2[r2] = u2[r2];
  if (arguments.length > 2 && (e2.children = arguments.length > 3 ? n.call(arguments, 2) : t2), "function" == typeof l2 && null != l2.defaultProps) for (r2 in l2.defaultProps) void 0 === e2[r2] && (e2[r2] = l2.defaultProps[r2]);
  return m(l2, e2, i2, o2, null);
}
function m(n2, t2, i2, o2, r2) {
  var e2 = { type: n2, props: t2, key: i2, ref: o2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == r2 ? ++u : r2, __i: -1, __u: 0 };
  return null != l.vnode && l.vnode(e2), e2;
}
function k(n2) {
  return n2.children;
}
n = v.slice, l = { __e: function(n2, l2, u2, t2) {
  for (var i2, o2, r2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
    if ((o2 = i2.constructor) && null != o2.getDerivedStateFromError && (i2.setState(o2.getDerivedStateFromError(n2)), r2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t2 || {}), r2 = i2.__d), r2) return i2.__E = i2;
  } catch (l3) {
    n2 = l3;
  }
  throw n2;
} }, u = 0, "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout;

// src/donate.ts
var DONATE_LABEL = "Donate via PayPal (opens in a new tab)";
var DONATE_TEXT = "Confused for Now is free to read and free to use. Donations help pay for hosting, domains and the upkeep of the site.";

// src/frames/BookFrame.tsx
var isHeader = (c2) => c2.tbHeader === true;
var isLead = (c2) => c2.tbHeaderLead === true;
var donateOf = (c2) => c2.tbDonate ?? "";
var footerOf = (c2) => c2.tbFooter ?? null;
var LICENCE_URLS = {
  "CC-BY-4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC-BY-SA-4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC-BY-NC-4.0": "https://creativecommons.org/licenses/by-nc/4.0/",
  "CC-BY-NC-SA-4.0": "https://creativecommons.org/licenses/by-nc-sa/4.0/",
  "CC0-1.0": "https://creativecommons.org/publicdomain/zero/1.0/"
};
var licenceName = (id) => /^CC/.test(id) ? id.replace(/^CC0?-?/, (m2) => m2.startsWith("CC0") ? "CC0 " : "CC ").replace(/-(\d)/, " $1") : id;
var licenceUrl = (id) => LICENCE_URLS[id] ?? `https://spdx.org/licenses/${encodeURIComponent(id)}.html`;
var bookFooter = (f2, year = (/* @__PURE__ */ new Date()).getFullYear()) => {
  let portal = "";
  try {
    portal = f2.privacyUrl ? new URL("/", f2.privacyUrl).href : "";
  } catch {
  }
  const sep = () => _("span", { "aria-hidden": "true" }, " \xB7 ");
  const parts = [
    _("span", null, `\xA9 ${year}${f2.authors ? ` ${f2.authors}` : ""}`),
    f2.licence ? _("a", { href: licenceUrl(f2.licence), rel: "license" }, licenceName(f2.licence)) : null,
    f2.privacyUrl ? _("a", { href: f2.privacyUrl }, "Privacy") : null,
    portal ? _("a", { href: portal }, "Confused for Now") : null
  ].filter(Boolean);
  return _(
    "footer",
    { class: "tb-footer" },
    _("p", null, ...parts.flatMap((p2, i2) => i2 ? [sep(), p2] : [p2])),
    _("p", { class: "tb-footer-credit" }, "Built with ", _("a", { href: "https://quartz.jzhao.xyz/" }, "Quartz"))
  );
};
var donation = (url) => _(
  "div",
  { class: "tb-donate" },
  _("p", { class: "tb-donate-text" }, DONATE_TEXT),
  _(
    "a",
    {
      class: "tb-donate-btn",
      href: url,
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": DONATE_LABEL
    },
    "Donate"
  )
);
var BookFrame = {
  name: "book",
  css: `
.page[data-frame="book"] > #quartz-body > .tb-header-slot {
  grid-area: grid-header;
  position: sticky;
  top: 0;
  z-index: 2;
  min-width: 0;
}
@media print { .page[data-frame="book"] > #quartz-body > .tb-header-slot { display: none; } }
.page[data-frame="book"] > #quartz-body > .tb-footer-slot {
  grid-area: grid-footer;
  min-width: 100%;
  max-width: 100%;
}
.tb-footer { margin: 1.5rem 0 2rem; font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; color: var(--tb-muted, var(--gray)); opacity: 1; }
.tb-footer p { margin: 0.25rem 0; overflow-wrap: anywhere; }
.tb-footer a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }
.tb-footer a:hover { color: var(--tb-accent, var(--secondary)); }
.tb-footer .tb-footer-credit { font-size: 0.8rem; }
.tb-donate {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  margin: 1.5rem 0 1.25rem;
  font-family: var(--tb-font-ui, sans-serif);
}
.tb-donate-text {
  flex: 1 1 18rem;
  max-width: 40rem;
  margin: 0;
  color: var(--tb-muted, var(--gray));
  font-size: 0.9rem;
  line-height: 1.45;
}
.tb-donate-btn {
  flex: none;
  padding: 0.3rem 0.95rem;
  border: 1px solid var(--tb-border, var(--lightgray));
  border-radius: 6px;
  color: var(--tb-accent, var(--secondary));
  background: transparent;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
}
.tb-donate-btn:hover { background: var(--tb-accent-wash, var(--highlight)); border-color: var(--tb-accent-soft, var(--gray)); }
.tb-donate-btn:focus-visible { outline: 2px solid var(--tb-accent, var(--secondary)); outline-offset: 2px; }
@media print { .page[data-frame="book"] > #quartz-body > .tb-footer-slot { display: none !important; } }
`,
  render({
    componentData,
    beforeBody,
    pageBody: Content,
    afterBody,
    left,
    right,
    footer: Footer
  }) {
    const draw = (C2) => _(C2, componentData);
    const each = (list) => list.map(draw);
    const top = beforeBody.filter(isHeader);
    const lead = top.length ? left.filter(isLead) : [];
    const donate = top.map(donateOf).find(Boolean);
    const facts = top.map(footerOf).find(Boolean);
    const foot = () => facts ? bookFooter(facts) : draw(Footer);
    return _(
      k,
      null,
      _("div", { class: "left sidebar" }, ...each(left.filter((c2) => !lead.includes(c2)))),
      top.length ? _("div", { class: "tb-header-slot" }, ...each(lead), ...each(top)) : null,
      _(
        "div",
        { class: "center" },
        _(
          "div",
          { class: "page-header" },
          _("div", { class: "popover-hint" }, ...each(beforeBody.filter((c2) => !isHeader(c2))))
        ),
        draw(Content),
        _("hr", null),
        _("div", { class: "page-footer" }, ...each(afterBody))
      ),
      _("div", { class: "right sidebar" }, ...each(right)),
      // With a donation link, the footer and the line above it share the footer's cell.
      donate || facts ? _("div", { class: "tb-footer-slot" }, donate ? donation(donate) : null, foot()) : draw(Footer)
    );
  }
};

export { BookFrame };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map