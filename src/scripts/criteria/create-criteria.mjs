// create-criteria.mjs: create QUALIFICATION CRITERIA inside an existing schemeset through the UI, driven by a JSON spec.
// Standalone: does not depend on create-plan.mjs. Uses the session saved by explore.mjs.
//
//   node create-criteria.mjs --record     sign in, open the schemeset named in the spec (category tab -> search -> View),
//                                         then open Playwright Inspector at the step marked "record": true so you can
//                                         create the criteria by hand; the Inspector's Record button writes the code
//   node create-criteria.mjs              run the spec (the "record" marker is ignored in a normal run)
//   node create-criteria.mjs --dry-run    run everything BEFORE the step marked "final": true, then stop
//   add --headless to hide the Chrome window; add --close to close Chrome automatically when finished
//   By default Chrome stays open after the run (success or failure) until YOU close the window.
//
// Pick the schemeset per run: SS_SCHEMESET="my schemeset" node create-criteria.mjs
// Env: BASE_URL, TENANT, AUTH_FILE (auth.json), SPEC (criteria.spec.json), OUT_DIR (create-criteria-run)

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = (
  process.env.BASE_URL || "https://admin.omega.kennectapi.com"
).trim();
const AUTH_FILE = (process.env.AUTH_FILE || "auth.json").trim();
const SS_FILE = AUTH_FILE.replace(/\.json$/i, "") + ".session.json";
const SPEC_FILE = (process.env.SPEC || "criteria.spec.json").trim();
const OUT = process.env.OUT_DIR || "create-criteria-run";
const DRY = process.argv.includes("--dry-run");
const RECORD = process.argv.includes("--record");
const RECORD_AFTER = process.argv.includes("--record-after");
const NO_PUBLISH = process.argv.includes("--no-publish"); // skip steps marked "publish": true
const HEADLESS = process.argv.includes("--headless");

if (!fs.existsSync(AUTH_FILE)) {
  console.error(
    `No saved session (${AUTH_FILE}). Run explore.mjs --login once first.`,
  );
  process.exit(1);
}
// The create-basic/advanced/value-criteria.mjs entry files set globalThis.CRITERIA_SPEC before importing this
// file; when it is absent the spec is read from SPEC_FILE as before.
const EMBEDDED_SPEC = globalThis.CRITERIA_SPEC;
if (!EMBEDDED_SPEC && !fs.existsSync(SPEC_FILE)) {
  console.error(`Spec file not found: ${SPEC_FILE}`);
  process.exit(1);
}
fs.mkdirSync(OUT, { recursive: true });

const spec = EMBEDDED_SPEC || JSON.parse(fs.readFileSync(SPEC_FILE, "utf8"));
const TENANT = (process.env.TENANT || spec.tenant || "").trim();
const stamp = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 12); // yyyymmddhhmm
const vars = { timestamp: stamp };
for (const [k, v] of Object.entries(spec.vars || {})) {
  const val = process.env["SS_" + k.toUpperCase()] ?? v; // e.g. SS_BU=Sales overrides vars.bu
  vars[k] = String(val).replace(/\{\{(\w+)\}\}/g, (_, x) => vars[x] ?? "");
}
const sub = (v) =>
  typeof v === "string"
    ? v.replace(/\{\{(\w+)\}\}/g, (_, x) => vars[x] ?? `{{${x}}}`)
    : v;

const DEFAULT_NAV = [
  { card: "Incentive Management" },
  { click: "Incentive Setup" },
  { click: "Manage Incentive Plans" },
];

// ---------- browser ----------
const browser = await chromium.launch({
  channel: "chrome",
  headless: HEADLESS,
  ignoreDefaultArgs: ["--enable-automation"],
  args: ["--disable-blink-features=AutomationControlled"],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  storageState: AUTH_FILE,
});
if (fs.existsSync(SS_FILE)) {
  await context.addInitScript(
    ([host, data]) => {
      if (location.hostname !== host) return;
      try {
        for (const [k, v] of Object.entries(JSON.parse(data)))
          sessionStorage.setItem(k, v);
      } catch {}
    },
    [new URL(BASE_URL).hostname, fs.readFileSync(SS_FILE, "utf8")],
  );
}
let page = await context.newPage();
const hubPage = page;

async function settle(p) {
  await p
    .waitForSelector("#__nuxt, #app, #root, [data-v-app]", { timeout: 5000 })
    .catch(() => {});
  await p.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  let last = -1;
  let stable = 0;
  for (let i = 0; i < 25 && stable < 3; i++) {
    const size = await p
      .evaluate(() => document.body.innerHTML.length)
      .catch(() => -1);
    stable = size === last ? stable + 1 : 0;
    last = size;
    await p.waitForTimeout(300);
  }
}
const settleShort = async (p) => {
  await p.waitForTimeout(600);
  await p.waitForLoadState("networkidle", { timeout: 4000 }).catch(() => {});
};

// ---------- locating things by what a person would see ----------
// If a dialog is open, look inside it first.
const root = async () => {
  const dlg = page.locator(
    "[role=dialog]:visible, .v-dialog--active, .modal.show",
  );
  return (await dlg.count()) ? dlg.last() : page;
};
async function firstMatch(cands) {
  // prefer a VISIBLE match (the same label can also exist on a hidden duplicate), else fall back to the first one
  for (const c of cands) {
    const n = await c.count().catch(() => 0);
    for (let i = 0; i < Math.min(n, 12); i++)
      if (
        await c
          .nth(i)
          .isVisible()
          .catch(() => false)
      )
        return c.nth(i);
  }
  for (const c of cands) if (await c.count().catch(() => 0)) return c.first();
  return null;
}

// Click with a safety net: scroll into view, try normally, wait and retry once (animations / overlays), then force.
async function robustClick(loc, timeout = 5000) {
  await loc.scrollIntoViewIfNeeded({ timeout: 2000 }).catch(() => {});
  try {
    await loc.click({ timeout });
  } catch (e1) {
    console.log(
      `   click failed (${e1.message.split("\n")[0]}); waiting and retrying`,
    );
    await page.waitForTimeout(1200);
    try {
      await loc.click({ timeout: 3000 });
    } catch (e2) {
      console.log("   retry failed; forcing the click");
      await loc.click({ timeout: 3000, force: true });
    }
  }
}
async function findClickable(target, waitMs = 4000) {
  if (typeof target === "object" && target.css)
    return page.locator(target.css).first();
  const deadline = Date.now() + waitMs; // buttons often render a moment after the previous step
  // {"description": "New Qualifying Criteria"}: an icon button known only by its tooltip/title
  if (typeof target === "object" && target.description) {
    const d = target.description;
    for (;;) {
      const r = await root();
      const byDesc = r.getByRole("button", { description: d, exact: true });
      const total = await r.getByRole("button").count();
      const nd = await byDesc.count().catch(() => 0);
      const el = await firstMatch([
        ...(nd > 0 && nd < total ? [byDesc] : []), // nd === total would mean this Playwright ignores "description"
        r.getByTitle(d, { exact: true }),
        r.getByLabel(d, { exact: true }),
      ]);
      if (el) return el;
      if (Date.now() >= deadline) break;
      await page.waitForTimeout(400);
    }
    // Vuetify only renders the tooltip text into the DOM while the button is hovered, so
    // aria-describedby points at nothing until then. Hover each visible icon button in turn
    // and look for the description again.
    {
      const r = await root();
      const icons = r.locator("button.v-btn--icon:visible");
      const n = Math.min(await icons.count().catch(() => 0), 20);
      for (let i = 0; i < n; i++) {
        const b = icons.nth(i);
        await b.hover({ timeout: 1500 }).catch(() => {});
        await page.waitForTimeout(450);
        const tip = page
          .locator(
            ".v-tooltip .v-overlay__content:visible, [role=tooltip]:visible",
          )
          .filter({
            hasText: new RegExp(
              `^\\s*${d.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`,
              "i",
            ),
          });
        if (await tip.count().catch(() => 0)) {
          await page.mouse.move(0, 0).catch(() => {});
          return b;
        }
      }
      await page.mouse.move(0, 0).catch(() => {});
    }
    throw new Error(
      `Could not find a button described "${d}". If it is an icon-only button, use {"css": "..."} instead (e.g. match its SVG path).`,
    );
  }
  const name = typeof target === "string" ? target : target.text;
  for (;;) {
    const r = await root();
    const el = await firstMatch([
      r.getByRole("button", { name, exact: true }),
      r.getByRole("tab", { name, exact: true }),
      r.getByRole("menuitem", { name, exact: true }),
      r.getByRole("link", { name, exact: true }),
      r.getByRole("button", { name }),
      r.getByText(name, { exact: true }),
      r.getByText(name),
    ]);
    if (el) return el;
    if (Date.now() >= deadline) break;
    await page.waitForTimeout(400);
  }
  throw new Error(`Could not find "${name}" to click`);
}
async function findField(target, waitMs = 4000) {
  if (typeof target === "object" && target.css)
    return page.locator(target.css).first();
  const label = typeof target === "string" ? target : target.text;
  const deadline = Date.now() + waitMs; // fields often render a moment after the previous step
  for (;;) {
    const r = await root();
    const el = await firstMatch([
      r.getByLabel(label, { exact: true }),
      r.getByPlaceholder(label, { exact: true }),
      r.getByRole("textbox", { name: label }),
      r.getByRole("spinbutton", { name: label }),
      r.getByRole("combobox", { name: label }),
      r.getByRole("checkbox", { name: label }),
      r.getByRole("radio", { name: label }),
      r.getByLabel(label),
      r.getByPlaceholder(label),
    ]);
    if (el) return el;
    if (Date.now() >= deadline) break;
    await page.waitForTimeout(400);
  }
  throw new Error(`Could not find a field labelled "${label}"`);
}

// Click the dialog title to close an open dropdown menu (not Escape, which could close the dialog itself).
const closeMenu = async () => {
  const title = page
    .locator(
      "[role=dialog] .v-card-title, [role=dialog] h1, [role=dialog] h2, [role=dialog] h3, [role=dialog] h4",
    )
    .first();
  if (await title.count().catch(() => 0))
    await title.click({ timeout: 1500 }).catch(() => {});
  else await page.keyboard.press("Escape").catch(() => {});
  await page.waitForTimeout(300);
};

// Pick a specific option by its text from a dropdown found by label. Retries while the list loads (a BU list
// often depends on the collection chosen before it), tries an exact match first, then a case-insensitive
// substring match, and on failure reports which options were actually available.
async function pick(label, option) {
  const f = await findField(label);
  const tag = await f.evaluate((e) => e.tagName.toLowerCase()).catch(() => "");
  if (tag === "select") {
    await f.selectOption({ label: option });
    return;
  }
  const want = String(option).trim();
  const esc = want.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const exact = new RegExp(`^\\s*${esc}\\s*$`, "i");
  const partial = new RegExp(esc, "i");

  let seen = [];
  for (let attempt = 0; attempt < 6; attempt++) {
    await f.click({ timeout: 4000 }).catch(() => {});
    await page.waitForTimeout(900);
    await f.fill(want).catch(() => {}); // searchable dropdowns; ignored for plain ones
    await page.waitForTimeout(500);

    let opts = page.getByRole("option").filter({ hasNotText: /no data/i });
    if (!(await opts.count()))
      opts = page
        .locator(".v-overlay--active .v-list-item, .v-menu .v-list-item")
        .filter({ hasNotText: /no data/i });

    const count = await opts.count();
    seen = [];
    for (let i = 0; i < count; i++)
      seen.push(
        (
          (await opts
            .nth(i)
            .innerText()
            .catch(() => "")) || ""
        )
          .trim()
          .replace(/\s+/g, " "),
      );

    let hit = opts.filter({ hasText: exact });
    if (!(await hit.count())) hit = opts.filter({ hasText: partial });
    if (await hit.count()) {
      await hit.first().click({ timeout: 5000 });
      console.log(`   picked "${want}" for "${label}"`);
      await closeMenu();
      return;
    }
    await closeMenu();
    await page.waitForTimeout(1500); // list may still be loading, try again
  }
  throw new Error(
    `Option "${want}" not found for "${label}". Available: ${seen.join(" | ") || "(none / No data available)"}`,
  );
}

// Pick an option by its text without knowing which dropdown holds it: open each dropdown in the dialog in turn
// until one offers a matching option. `want` is a string (substring) or { regex: "..." }.
async function chooseOption(want, afterField, exact) {
  const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matcher =
    typeof want === "string"
      ? exact
        ? new RegExp(`^\\s*${esc(want)}\\s*$`, "i")
        : want
      : new RegExp(want.regex, "i");
  const r = await root();
  const inputs = r.locator("input:visible, [role=combobox]:visible");
  const n = await inputs.count();
  const afterRe = afterField ? new RegExp(afterField, "i") : null;
  let started = !afterField;
  for (let i = 0; i < n; i++) {
    const f = inputs.nth(i);
    const type = await f.getAttribute("type").catch(() => null);
    if (["checkbox", "radio", "file", "number", "date"].includes(type))
      continue;
    const name = await f
      .evaluate((e) => {
        const l = e.id && document.querySelector('label[for="' + e.id + '"]');
        return (
          e.getAttribute("aria-label") || e.placeholder || l?.innerText || ""
        );
      })
      .catch(() => "");
    if (!started) {
      if (afterRe.test(name)) started = true; // only try the dropdowns that come after this field
      continue;
    }
    if (/display name/i.test(name)) continue;
    await f.click({ timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(450);
    let opt = page.getByRole("option", { name: matcher });
    if (!(await opt.count()))
      opt = page
        .locator(
          ".v-overlay--active .v-list-item, .v-menu .v-list-item, [role=listbox] *",
        )
        .filter({ hasText: matcher });
    if (await opt.count()) {
      await opt.first().click({ timeout: 5000 });
      return;
    }
    // nothing here: close this menu by clicking the dialog title
    await r
      .locator(".v-card-title, h1, h2, h3, h4")
      .first()
      .click({ timeout: 1500 })
      .catch(() => {});
    await page.waitForTimeout(200);
  }
  if (!started) {
    // The anchor was probably a placeholder that disappeared once a value was picked (e.g. "Select OV"),
    // so try every dropdown in the dialog instead.
    console.log(
      `   anchor "${afterField}" not found (placeholder gone after selection?); trying all dropdowns`,
    );
    return chooseOption(want, undefined, exact);
  }
  throw new Error(
    `No dropdown${afterField ? ` after "${afterField}"` : " in the dialog"} offered an option matching ${matcher}`,
  );
}

// Open a dropdown by its label and pick the first real option. Kept for when you don't care which BU is used.
async function selectFirst(label) {
  const f = await findField(label);
  for (let attempt = 0; attempt < 6; attempt++) {
    await f.click({ timeout: 4000 }).catch(() => {});
    await page.waitForTimeout(900);
    let opts = page.getByRole("option").filter({ hasNotText: /no data/i });
    if (!(await opts.count()))
      opts = page
        .locator(".v-overlay--active .v-list-item, .v-menu .v-list-item")
        .filter({ hasNotText: /no data/i });
    if (await opts.count()) {
      const chosen = (
        (await opts
          .first()
          .innerText()
          .catch(() => "")) || ""
      )
        .trim()
        .replace(/\s+/g, " ");
      await opts.first().click({ timeout: 5000 });
      console.log(`   picked "${chosen}" for "${label}"`);
      await closeMenu();
      return;
    }
    await closeMenu();
    await page.waitForTimeout(1500);
  }
  throw new Error(
    `"${label}" has no options ("No data available"). Pick a collection that has BUs, or name a BU with {"select": "${label}", "option": "..."}`,
  );
}

// Open a multi-select dropdown by its label and click its "Select All" row (no typing, so the row can't be filtered out).
async function selectAll(label, text = "Select All") {
  const f = await findField(label);
  const matcher = new RegExp(text, "i");
  for (let attempt = 0; attempt < 6; attempt++) {
    await f.click({ timeout: 4000 }).catch(() => {});
    await page.waitForTimeout(900);
    let opt = page.getByRole("option", { name: matcher });
    if (!(await opt.count()))
      opt = page
        .locator(".v-overlay--active .v-list-item, .v-menu .v-list-item")
        .filter({ hasText: matcher });
    if (await opt.count()) {
      await opt.first().click({ timeout: 5000 });
      console.log(`   clicked "${text}" for "${label}"`);
      await closeMenu();
      return;
    }
    await closeMenu();
    await page.waitForTimeout(1500); // list may still be loading
  }
  throw new Error(
    `"${text}" not found in "${label}" (list empty or no such option)`,
  );
}

// Click a button (default "View") that belongs to the row/card containing `text`. Walks up from each matching
// button to the smallest container that holds the text AND only one such button, so it never picks a neighbour's.
async function clickRow(text, button = "View") {
  for (let attempt = 0; attempt < 6; attempt++) {
    const btns = page.getByRole("button", { name: button, exact: true });
    const n = await btns.count();
    for (let i = 0; i < n; i++) {
      const b = btns.nth(i);
      const ok = await b
        .evaluate(
          (el, [t, label]) => {
            const count = (a) =>
              [...a.querySelectorAll("button,[role=button]")].filter(
                (x) =>
                  (x.innerText || x.getAttribute("aria-label") || "").trim() ===
                  label,
              ).length;
            for (
              let a = el.parentElement, d = 0;
              a && d < 10;
              a = a.parentElement, d++
            )
              if ((a.innerText || "").toLowerCase().includes(t.toLowerCase()))
                return count(a) === 1;
            return false;
          },
          [text, button],
        )
        .catch(() => false);
      if (ok) {
        await b.click({ timeout: 5000 });
        console.log(`   clicked "${button}" on the row containing "${text}"`);
        return;
      }
    }
    await page.waitForTimeout(1000); // results may still be loading after the search
  }
  throw new Error(`No "${button}" button found on a row containing "${text}"`);
}

// Click an option in whatever dropdown/menu is currently open (exact text first, then substring). Use after
// {"click": "..."} or {"open": "..."} has opened the list.
async function clickOption(text) {
  const esc = String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const exact = new RegExp(`^\\s*${esc}\\s*$`, "i");
  const partial = new RegExp(esc, "i");
  for (let attempt = 0; attempt < 8; attempt++) {
    const lists = [
      page.getByRole("option"),
      page.locator(
        ".v-overlay--active .v-list-item, .v-menu .v-list-item, [role=listbox] [role=option]",
      ),
    ];
    for (const list of lists)
      for (const rx of [exact, partial]) {
        const hit = list.filter({ hasText: rx });
        if (await hit.count()) {
          await hit.first().click({ timeout: 5000 });
          console.log(`   picked option "${text}"`);
          return;
        }
      }
    for (const rx of [exact, partial]) {
      const plain = page.getByText(rx); // not a real menu: a plain element with this text
      if (await plain.count()) {
        await plain.last().click({ timeout: 5000 });
        console.log(`   clicked "${text}"`);
        return;
      }
    }
    await page.waitForTimeout(600);
  }
  throw new Error(`Option "${text}" not found in any open list`);
}

// Pick a base metric card by NAME + FLOW (the same name can exist in several flows; the pair is unique).
// Cards look like: .mc-metric > .mc-metric__name + .mc-metric__flow > span(flow) [+ span.mc-pat-tag] [+ .mc-label-tag].
// Optional `label` narrows further by the label tag (e.g. "sales") if name+flow still match more than one card.
async function clickMetric(name, flow, label) {
  const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const exact = (s) => new RegExp(`^\\s*${esc(s)}\\s*$`, "i");
  const build = () => {
    let cards = page.locator(".mc-metric:visible").filter({
      has: page.locator(".mc-metric__name").filter({ hasText: exact(name) }),
    });
    if (flow)
      cards = cards.filter({
        has: page
          .locator(".mc-metric__flow > span:not(.mc-pat-tag)")
          .filter({ hasText: exact(flow) }),
      });
    if (label)
      cards = cards.filter({
        has: page.locator(".mc-label-tag").filter({ hasText: exact(label) }),
      });
    return cards;
  };
  let cards = build();
  for (let attempt = 0; attempt < 8 && !(await cards.count()); attempt++) {
    await page.waitForTimeout(600); // the list may still be loading
    cards = build();
  }
  const n = await cards.count();
  if (!n) {
    const seen = await page
      .locator(".mc-metric:visible")
      .evaluateAll((els) =>
        els.map((e) => {
          const t = (s) => (e.querySelector(s)?.innerText || "").trim();
          return `${t(".mc-metric__name")} | ${t(".mc-metric__flow > span:not(.mc-pat-tag)")} | ${t(".mc-label-tag")}`;
        }),
      )
      .catch(() => []);
    throw new Error(
      `No base metric card with name "${name}"${flow ? ` and flow "${flow}"` : ""}${label ? ` and label "${label}"` : ""}. Cards on screen (name | flow | label): ${seen.join("  ||  ") || "(none)"}`,
    );
  }
  if (n > 1)
    console.log(
      `   warning: ${n} cards match "${name}" / "${flow || "-"}"; picking the first. Add a "label" to be exact.`,
    );
  await cards.first().click({ timeout: 5000 });
  console.log(
    `   picked metric "${name}" / "${flow || "-"}"${label ? ` / "${label}"` : ""}`,
  );
}

// Fill the first visible text/number input that comes AFTER the given radio/label in the page. For fields
// that have no label of their own (only a generated id) but always sit next to something recognisable.
async function fillAfter(anchor, value) {
  const r = await root();
  let a = r.getByRole("radio", { name: anchor }).first();
  if (!(await a.count())) a = r.getByLabel(anchor).first();
  if (!(await a.count())) a = r.getByText(anchor, { exact: true }).first();
  if (!(await a.count()))
    throw new Error(`Could not find "${anchor}" to fill the field after it`);
  const handle = await a.evaluateHandle((el) => {
    const skip = ["radio", "checkbox", "hidden", "file", "button", "submit"];
    for (const inp of document.querySelectorAll("input,textarea")) {
      if (inp === el || skip.includes(inp.type)) continue;
      if (!(el.compareDocumentPosition(inp) & Node.DOCUMENT_POSITION_FOLLOWING))
        continue;
      const rc = inp.getBoundingClientRect();
      if (rc.width > 0 && rc.height > 0) return inp;
    }
    return null;
  });
  const el = handle.asElement();
  if (!el) throw new Error(`No input found after "${anchor}"`);
  await el.fill(String(value));
}

// ---------- expression editor (contenteditable box with an @ mention menu) ----------
// After typing "@", pick the named field from the mention menu so it becomes a real field chip.
async function pickFromMentionMenu(name) {
  const norm = (s) =>
    String(s)
      .toLowerCase()
      .replace(/[\s_]+/g, " ")
      .trim();
  const want = norm(name);
  let seen = [];
  for (let attempt = 0; attempt < 12; attempt++) {
    const items = page.locator(".tribute-container li:visible");
    const n = await items.count().catch(() => 0);
    seen = [];
    for (let i = 0; i < n; i++)
      seen.push(
        norm(
          await items
            .nth(i)
            .innerText()
            .catch(() => ""),
        ),
      );
    let idx = seen.findIndex((t) => t === want);
    if (idx < 0) idx = seen.findIndex((t) => t.startsWith(want));
    if (idx < 0) idx = seen.findIndex((t) => t.includes(want));
    if (idx >= 0) {
      await items.nth(idx).click({ timeout: 3000 });
      await page.waitForTimeout(300);
      console.log(`   picked field chip "${name}"`);
      return;
    }
    await page.waitForTimeout(400);
  }
  throw new Error(
    `Field "${name}" was not offered by the @ menu. Menu items seen: ${seen.join(" | ") || "(menu did not open)"}`,
  );
}

// Type an expression into the editor. Plain text is typed as-is; @[Field Name] becomes a field chip.
// Example: "if(@[ACH PERCENT] > 800, true, false)"
async function typeExpression(target, text) {
  const css = typeof target === "string" ? target : target.css;
  const r = await root();
  const el = await firstMatch([r.locator(css)]);
  if (!el) throw new Error(`Could not find the expression editor (${css})`);
  await el.scrollIntoViewIfNeeded({ timeout: 2000 }).catch(() => {});
  await el.click({ timeout: 5000 });
  await el.evaluate((e) => {
    // start from an empty editor with the caret inside it
    e.focus();
    e.innerHTML = "";
    e.dispatchEvent(new Event("input", { bubbles: true }));
    const range = document.createRange();
    range.selectNodeContents(e);
    range.collapse(false);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  });
  const parts = String(text)
    .split(/(@\[[^\]]+\])/)
    .filter(Boolean);
  let chips = 0;
  for (const part of parts) {
    const m = part.match(/^@\[([^\]]+)\]$/);
    if (!m) {
      await page.keyboard.type(part, { delay: 30 });
      continue;
    }
    await page.keyboard.type("@", { delay: 30 });
    await pickFromMentionMenu(m[1].trim());
    chips++;
  }
  const have = await el.locator(".exp-field-chip").count();
  if (have < chips)
    throw new Error(
      `Expected ${chips} field chip(s) in the expression but the editor has ${have}`,
    );
  console.log(`   expression typed (${chips} field chip(s))`);
}

// Keep Chrome open until the person closes it.
async function holdOpen() {
  if (process.argv.includes("--close") || HEADLESS) return;
  console.log(
    "\nChrome is left open for you. Close the Chrome window when you are finished; the script exits then.",
  );
  await new Promise((resolve) => {
    browser.on("disconnected", resolve);
    const onClose = () => {
      if (context.pages().length === 0) resolve();
    };
    for (const pg of context.pages()) pg.on("close", onClose);
    context.on("page", (pg) => pg.on("close", onClose));
    onClose();
  });
}

// ---------- failure help ----------
async function dumpControls(tag) {
  const info = await page
    .evaluate(() => {
      const vis = (e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      };
      const t = (e) =>
        (
          e.innerText ||
          e.getAttribute("aria-label") ||
          e.placeholder ||
          e.name ||
          ""
        )
          .trim()
          .replace(/\s+/g, " ")
          .slice(0, 60);
      return {
        url: location.href,
        clickable: [
          ...document.querySelectorAll(
            "button,[role=button],[role=tab],[role=menuitem],a",
          ),
        ]
          .filter(vis)
          .map(t)
          .filter(Boolean)
          .slice(0, 80),
        fields: [
          ...document.querySelectorAll("input,select,textarea,[role=combobox]"),
        ]
          .filter(vis)
          .map((e) => {
            const l =
              e.id && document.querySelector('label[for="' + e.id + '"]');
            return (
              (l?.innerText ||
                e.getAttribute("aria-label") ||
                e.placeholder ||
                e.name ||
                "?") +
              " [" +
              (e.type || e.tagName.toLowerCase()) +
              "]"
            );
          })
          .slice(0, 80),
      };
    })
    .catch(() => ({}));
  fs.writeFileSync(
    path.join(OUT, `${tag}-controls.json`),
    JSON.stringify(info, null, 2),
  );
  await page
    .screenshot({ path: path.join(OUT, `${tag}.png`), fullPage: true })
    .catch(() => {});
  return info;
}

// ---------- hub / tenant / navigation ----------
const onTenantPage = () => /select-tenant/i.test(new URL(page.url()).pathname);
const onLoginPage = () =>
  /login|signin|sign-in/i.test(new URL(page.url()).pathname);

async function selectTenant() {
  if (!TENANT)
    throw new Error(
      'On the tenant page but no tenant is set (TENANT env or "tenant" in the spec).',
    );
  const input = page.getByLabel(/select tenant/i).first();
  if (await input.count()) {
    await input.fill(TENANT);
    await page.waitForTimeout(800);
  }
  const opt = page.getByRole("option", { name: TENANT }).first();
  if (await opt.count()) await opt.click().catch(() => {});
  const btn = page.getByRole("button", { name: TENANT }).first();
  if (await btn.count()) {
    await btn.click().catch(() => {});
    await page.waitForTimeout(500);
  }
  await page
    .getByRole("button", { name: /^open$/i })
    .first()
    .click({ timeout: 5000 });
  await page.waitForURL((u) => !/select-tenant/i.test(u.pathname), {
    timeout: 20000,
  });
  await settle(page);
}

const findCards = (p) =>
  p.evaluate(() => {
    const isCand = (el) => {
      if (el.closest('header, nav, aside, [data-testid^="gs-"]')) return false;
      const r = el.getBoundingClientRect();
      if (r.width < 150 || r.height < 70 || r.width > 900 || r.height > 600)
        return false;
      const clickable =
        getComputedStyle(el).cursor === "pointer" ||
        el.matches("a[href], button, [role=button], [role=link]");
      return clickable && (el.innerText || "").trim().length > 0;
    };
    const all = [
      ...document.querySelectorAll(
        "a, button, [role=button], [role=link], div, section, article, li",
      ),
    ].filter(isCand);
    const set = new Set(all);
    const top = all.filter((el) => {
      for (let a = el.parentElement; a; a = a.parentElement)
        if (set.has(a)) return false;
      return true;
    });
    return top.map((el, i) => {
      el.setAttribute("data-card", String(i));
      return {
        idx: i,
        text: el.innerText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean)
          .join(" "),
      };
    });
  });

async function openCard(title) {
  const cards = await findCards(page);
  const c = cards.find((x) =>
    x.text.toLowerCase().includes(title.toLowerCase()),
  );
  if (!c)
    throw new Error(
      `Card "${title}" not found on the hub. Cards seen: ${cards.map((x) => x.text.slice(0, 40)).join(" | ")}`,
    );
  const before = context.pages().length;
  await page.locator(`[data-card="${c.idx}"]`).click({ timeout: 5000 });
  await page.waitForTimeout(2500);
  const ps = context.pages();
  if (ps.length > before) page = ps[ps.length - 1]; // the card opened a new tab
  await settle(page);
}

async function expandSidebar() {
  await page
    .evaluate(() => {
      for (const b of document.querySelectorAll("button, [role=button]")) {
        const t = (b.getAttribute("aria-label") || b.innerText || "").trim();
        if (/^expand (the )?(navigation|sidebar|menu|drawer)/i.test(t)) {
          try {
            b.click();
          } catch {}
        }
      }
    })
    .catch(() => {});
  await page.waitForTimeout(400);
}

// ---------- steps ----------
const log = [];
const describe = (s) => {
  const { optional, final, skip, publish, _note, ...rest } = s;
  return JSON.stringify(rest);
};
async function runStep(step) {
  if (step.click !== undefined)
    await robustClick(await findClickable(sub(step.click)), 8000);
  else if (step.fill !== undefined)
    await (await findField(step.fill)).fill(String(sub(step.value)));
  else if (step.type !== undefined)
    await (
      await findField(step.type)
    ).pressSequentially(String(sub(step.value)), { delay: 40 });
  else if (step.select !== undefined)
    await pick(step.select, String(sub(step.option)));
  else if (step.check !== undefined)
    await (await findField(step.check)).check({ timeout: 5000 });
  else if (step.uncheck !== undefined)
    await (await findField(step.uncheck)).uncheck({ timeout: 5000 });
  else if (step.press !== undefined) await page.keyboard.press(step.press);
  else if (step.wait !== undefined) {
    if (typeof step.wait === "number") await page.waitForTimeout(step.wait);
    else
      await (await root())
        .getByText(sub(step.wait))
        .first()
        .waitFor({ timeout: 15000 });
  } else if (step.expect !== undefined)
    await (await root())
      .getByText(sub(step.expect))
      .first()
      .waitFor({ timeout: 10000 });
  else if (step.chooseOption !== undefined)
    await chooseOption(sub(step.chooseOption), step.after, step.exact);
  else if (step.selectFirst !== undefined) await selectFirst(step.selectFirst);
  else if (step.selectAll !== undefined)
    await selectAll(step.selectAll, step.text || "Select All");
  else if (step.checkFirst !== undefined)
    await (
      await root()
    )
      .locator("input[type=checkbox]:visible, [role=checkbox]:visible")
      .nth(step.checkFirst === true ? 0 : Number(step.checkFirst))
      .check({ timeout: 5000 });
  else if (step.open !== undefined) {
    const labels = [step.open, ...[].concat(step.alt || [])].map((l) => sub(l));
    let el = null;
    let err = null;
    for (let k = 0; k < labels.length && !el; k++) {
      try {
        el = await findField(labels[k], k === 0 ? 8000 : 1500);
        if (k > 0) console.log(`   (used alternative label "${labels[k]}")`);
      } catch (e) {
        err = e;
      }
    }
    if (!el)
      throw new Error(
        `Could not find a field labelled ${labels.map((l) => `"${l}"`).join(" or ")}`,
      );
    await robustClick(el, 5000);
  } else if (step.option !== undefined) await clickOption(sub(step.option));
  else if (step.metric !== undefined)
    await clickMetric(
      String(sub(step.metric)),
      sub(step.flow || ""),
      sub(step.label || ""),
    );
  else if (step.fillAfter !== undefined)
    await fillAfter(sub(step.fillAfter), String(sub(step.value)));
  else if (step.radio !== undefined)
    await (
      await root()
    )
      .getByRole("radio", { name: sub(step.radio) })
      .first()
      .check({ timeout: 5000 });
  else if (step.clickRow !== undefined)
    await clickRow(String(sub(step.clickRow)), step.button || "View");
  else if (step.goto !== undefined)
    await page.goto(sub(step.goto), { waitUntil: "domcontentloaded" });
  else if (step.expression !== undefined)
    await typeExpression(step.expression, String(sub(step.value)));
  else if (step.saved !== undefined) {
    // After a Save: the dialog must close. If it stays open the save did not go through, so stop here
    // (instead of failing confusingly on the next criterion) and report any validation messages on screen.
    const dlg = page.locator(
      "[role=dialog]:visible, .v-dialog--active, .modal.show",
    );
    try {
      await dlg.first().waitFor({ state: "hidden", timeout: 15000 });
    } catch {
      const msgs = await page
        .locator(
          ".v-messages__message, .text-error, .v-alert, .v-snackbar, [role=alert]",
        )
        .allInnerTexts()
        .catch(() => []);
      throw new Error(
        `The dialog is still open after Save, so the save did not go through. Messages on screen: ${
          msgs
            .map((m) => m.trim().replace(/\s+/g, " "))
            .filter(Boolean)
            .join(" | ") || "(none)"
        }`,
      );
    }
  } else if (step.dump !== undefined) {
    // Print every visible field/button in the open dialog (or page) with its label, so the spec can use real labels.
    const info = await page.evaluate(() => {
      const dlg =
        document.querySelector(
          "[role=dialog], .v-dialog--active, .modal.show, .v-overlay--active .v-card",
        ) || document.body;
      const vis = (e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      };
      const txt = (e) =>
        (e.innerText || e.getAttribute("aria-label") || "")
          .trim()
          .replace(/\s+/g, " ")
          .slice(0, 60);
      const labelOf = (e) =>
        (
          (e.id &&
            document.querySelector('label[for="' + e.id + '"]')?.innerText) ||
          e
            .closest(
              ".v-input, .v-field, .v-text-field, .v-select, .v-autocomplete, .v-checkbox",
            )
            ?.querySelector(".v-label, label")?.innerText ||
          ""
        )
          .trim()
          .replace(/\s+/g, " ");
      return {
        headings: [
          ...dlg.querySelectorAll("h1,h2,h3,h4,.v-card-title,.modal-title"),
        ]
          .map(txt)
          .filter(Boolean),
        fields: [
          ...dlg.querySelectorAll(
            "input,select,textarea,[role=combobox],[role=checkbox]",
          ),
        ]
          .filter(vis)
          .map((e) => ({
            label: labelOf(e),
            accessibleName: e.getAttribute("aria-label") || e.placeholder || "",
            type: e.type || e.tagName.toLowerCase(),
            role: e.getAttribute("role") || "",
            value: (e.value || "").slice(0, 40),
            dynamicId: e.id || "",
          })),
        buttons: [
          ...new Set(
            [...dlg.querySelectorAll("button,[role=button]")]
              .filter(vis)
              .map(txt)
              .filter(Boolean),
          ),
        ],
      };
    });
    fs.writeFileSync(
      path.join(OUT, `dump-${step.dump}.json`),
      JSON.stringify(info, null, 2),
    );
    console.log(`   headings: ${info.headings.join(" | ") || "-"}`);
    for (const f of info.fields)
      console.log(
        `   field: label="${f.label}" name="${f.accessibleName}" type=${f.type}${f.role ? " role=" + f.role : ""}${f.value ? ' value="' + f.value + '"' : ""}`,
      );
    console.log(`   buttons: ${info.buttons.join(" | ")}`);
  } else throw new Error(`Unknown step: ${JSON.stringify(step)}`);
  await settleShort(page);
}

const scopes = []; // rows of the repeat blocks currently running (innermost last)
const truthy = (v) =>
  v !== undefined &&
  v !== null &&
  String(v).trim() !== "" &&
  String(v).toLowerCase() !== "false";

// Runs a list of steps. Returns true when a dry run reached its "final" step and everything should stop.
// Supports: "when": "var" / "whenNot": "var" (run only if that var is non-empty / empty),
// "publish": true (skipped with --no-publish), and {"repeat": "rules", "steps": [...]} which runs the nested
// steps once per row of spec.data.rules, exposing each row's fields as {{field}} (plus {{index}}).
async function runList(steps, prefix) {
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    const tag = `${prefix}${i + 1}`;
    if (step.record) {
      // marker, not a real step: --record pauses here for the Inspector, a normal run just moves on
      if (RECORD) {
        console.log(
          "\nRecord mode: you are now inside the schemeset. Press Record in the Playwright Inspector, create the criteria by hand, then copy the generated code.",
        );
        await page.pause();
        await browser.close().catch(() => {});
        process.exit(0);
      }
      continue;
    }
    if (DRY && step.final) {
      console.log(
        `\nDry run: stopping before final step ${tag}: ${describe(step)}`,
      );
      return true;
    }
    if (step.skip) {
      console.log(`[${tag}] (skipped) ${describe(step)}`);
      continue;
    }
    if (NO_PUBLISH && step.publish) {
      console.log(`[${tag}] (--no-publish) ${describe(step)}`);
      continue;
    }
    if (step.when && !truthy(vars[step.when])) {
      console.log(
        `[${tag}] (not needed, "${step.when}" is empty) ${describe(step)}`,
      );
      continue;
    }
    if (step.whenNot && truthy(vars[step.whenNot])) {
      console.log(
        `[${tag}] (not needed, "${step.whenNot}" is set) ${describe(step)}`,
      );
      continue;
    }
    if (step.repeat !== undefined) {
      // a nested repeat looks for its list inside the current row first (e.g. each criterion's "metrics"),
      // then in spec.data
      let rows = null;
      for (let s = scopes.length - 1; s >= 0 && !rows; s--)
        if (Array.isArray(scopes[s][step.repeat]))
          rows = scopes[s][step.repeat];
      rows = rows || (spec.data && spec.data[step.repeat]) || [];
      const isScalar = (v) => v === null || typeof v !== "object";
      const keys = new Set(
        rows.flatMap((r) => Object.keys(r).filter((k) => isScalar(r[k]))),
      );
      const saved = {};
      for (const k of [...keys, "index"]) saved[k] = vars[k];
      console.log(`[${tag}] repeat "${step.repeat}" x ${rows.length}`);
      let stop = false;
      for (let r = 0; r < rows.length && !stop; r++) {
        for (const k of keys)
          vars[k] = k in rows[r] ? String(sub(rows[r][k])) : "";
        vars.index = String(r + 1);
        console.log(`  -- ${step.repeat} ${r + 1}/${rows.length}`);
        scopes.push(rows[r]);
        stop = await runList(step.steps || [], `${tag}.${r + 1}.`);
        scopes.pop();
      }
      for (const [k, v] of Object.entries(saved))
        if (v === undefined) delete vars[k];
        else vars[k] = v;
      if (stop) return true;
      continue;
    }
    console.log(`[${tag}] ${describe(step)}`);
    try {
      await runStep(step);
      log.push({ step: tag, action: describe(step), ok: true });
    } catch (e) {
      if (step.optional) {
        console.log(`   (optional step skipped: ${e.message.split("\n")[0]})`);
        log.push({
          step: tag,
          action: describe(step),
          ok: false,
          skipped: true,
        });
        continue;
      }
      throw Object.assign(e, { stepNo: tag });
    }
    await page
      .screenshot({ path: path.join(OUT, `step-${tag}.png`) })
      .catch(() => {});
  }
  return false;
}

try {
  // 1) get into the app on the right tenant
  await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
  await settle(page);
  if (onTenantPage()) await selectTenant();
  if (onTenantPage() || onLoginPage())
    throw new Error(
      `Not inside the app (at ${page.url()}). Run explore.mjs --login to refresh the session.`,
    );
  console.log(`On the hub: ${page.url()}`);

  // 2) navigate to the schemeset category screen
  for (const nav of spec.navigate || DEFAULT_NAV) {
    if (nav.card) {
      console.log(`Open card "${nav.card}"`);
      await openCard(sub(nav.card));
      await expandSidebar();
    } else if (nav.goto) {
      console.log(`Go to ${nav.goto}`);
      await page.goto(sub(nav.goto), { waitUntil: "domcontentloaded" });
      await settle(page);
    } else if (nav.click) {
      console.log(`Click "${nav.click}"`);
      await (await findClickable(sub(nav.click))).click({ timeout: 8000 });
      await settle(page);
    }
  }
  console.log(`Now at: ${page.url()}`);
  await page
    .screenshot({ path: path.join(OUT, "00-start.png"), fullPage: true })
    .catch(() => {});

  // 3) the create + configure flow
  await runList(spec.steps || [], "");

  // 4) verify it shows up
  if (spec.verify && !DRY) {
    const text = sub(spec.verify.text);
    let found = await page
      .getByText(text)
      .first()
      .waitFor({ timeout: 8000 })
      .then(() => true)
      .catch(() => false);
    if (!found) {
      await page.reload({ waitUntil: "domcontentloaded" });
      await settle(page);
      found = await page
        .getByText(text)
        .first()
        .waitFor({ timeout: 8000 })
        .then(() => true)
        .catch(() => false);
    }
    await page
      .screenshot({ path: path.join(OUT, "99-result.png"), fullPage: true })
      .catch(() => {});
    console.log(
      found
        ? `\nVerified: "${text}" is visible.`
        : `\nCould not see "${text}" after saving. Check ${OUT}/99-result.png`,
    );
    log.push({ verify: text, found });
  }
  fs.writeFileSync(
    path.join(OUT, "run-log.json"),
    JSON.stringify({ stamp, vars, log }, null, 2),
  );
  console.log(`\nDone. Screenshots and log are in ${OUT}/`);

  // 5) hand over to the recorder, on the plan that was just created
  if (RECORD_AFTER && !DRY) {
    if (HEADLESS)
      console.log(
        "\n--record-after needs a visible window; ignoring --headless is required. Skipping the recorder.",
      );
    else {
      console.log(
        "\nPlan created. Playwright Inspector is opening on it: press Record, configure the plan by hand, then copy the code the Inspector generates.",
      );
      await page.pause();
    }
  }
} catch (e) {
  console.error(
    `\nFAILED${e.stepNo ? ` at step ${e.stepNo}` : ""}: ${e.message.split("\n").slice(0, 12).join("\n")}`,
  );
  const info = await dumpControls("FAILED");
  console.error(`What is on screen now (${info.url || ""}):`);
  console.error(
    `  clickable: ${(info.clickable || []).slice(0, 25).join(" | ")}`,
  );
  console.error(`  fields:    ${(info.fields || []).slice(0, 25).join(" | ")}`);
  console.error(
    `Full list and screenshot: ${OUT}/FAILED-controls.json, ${OUT}/FAILED.png`,
  );
  fs.writeFileSync(
    path.join(OUT, "run-log.json"),
    JSON.stringify({ stamp, vars, log, error: e.message }, null, 2),
  );
  await holdOpen();
  await browser.close().catch(() => {});
  process.exit(1);
}
await holdOpen();
await browser.close().catch(() => {});
