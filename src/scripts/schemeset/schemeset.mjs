// create-schemeset.mjs: create a schemeset through the UI, driven by a JSON spec. Uses the session saved by explore.mjs.
//
//   node create-schemeset.mjs                 run the spec (saves at the end, as the spec says)
//   node create-schemeset.mjs --dry-run       run everything BEFORE the step marked "final": true, then stop
//   node create-schemeset.mjs --record        go to the Incentive Plan screen, then open Playwright Inspector so you
//                                             can create one by hand; the Inspector's Record button writes the code
//   add --headless to hide the Chrome window; add --close to close Chrome automatically when finished
//   By default Chrome stays open after the run (success or failure) until YOU close the window.
//
// Pick the BU per run without editing the spec (any spec var can be overridden with SS_<VARNAME>):
//   SS_BU="Marketing" node create-schemeset.mjs          (bash)
//   $env:SS_BU="Marketing"; node create-schemeset.mjs    (PowerShell)
//
// Env: BASE_URL, TENANT, AUTH_FILE (auth.json), SPEC (schemeset.spec.json), OUT_DIR (create-run)

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = (
  process.env.BASE_URL || "https://admin.omega.kennectapi.com"
).trim();
const AUTH_FILE = (process.env.AUTH_FILE || "auth.json").trim();
const SS_FILE = AUTH_FILE.replace(/\.json$/i, "") + ".session.json";
const SPEC_FILE = (process.env.SPEC || "schemeset.spec.json").trim();
const OUT = process.env.OUT_DIR || "create-run";
const DRY = process.argv.includes("--dry-run");
const RECORD = process.argv.includes("--record");
const HEADLESS = process.argv.includes("--headless");

if (!fs.existsSync(AUTH_FILE)) {
  console.error(
    `No saved session (${AUTH_FILE}). Run explore.mjs --login once first.`,
  );
  process.exit(1);
}
if (!fs.existsSync(SPEC_FILE)) {
  console.error(`Spec file not found: ${SPEC_FILE}`);
  process.exit(1);
}
fs.mkdirSync(OUT, { recursive: true });

const spec = JSON.parse(fs.readFileSync(SPEC_FILE, "utf8"));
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
  for (const c of cands) if (await c.count().catch(() => 0)) return c.first();
  return null;
}
async function findClickable(target) {
  if (typeof target === "object" && target.css)
    return page.locator(target.css).first();
  const name = typeof target === "string" ? target : target.text;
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
  if (!el) throw new Error(`Could not find "${name}" to click`);
  return el;
}
async function findField(target) {
  if (typeof target === "object" && target.css)
    return page.locator(target.css).first();
  const label = typeof target === "string" ? target : target.text;
  const r = await root();
  const el = await firstMatch([
    r.getByLabel(label, { exact: true }),
    r.getByPlaceholder(label, { exact: true }),
    r.getByRole("textbox", { name: label }),
    r.getByRole("spinbutton", { name: label }),
    r.getByRole("combobox", { name: label }),
    r.getByLabel(label),
    r.getByPlaceholder(label),
  ]);
  if (!el) throw new Error(`Could not find a field labelled "${label}"`);
  return el;
}

// Click the dialog title to close an open dropdown menu (not Escape, which could close the dialog itself).
const closeMenu = () =>
  page
    .locator(
      "[role=dialog] .v-card-title, [role=dialog] h1, [role=dialog] h2, [role=dialog] h3, [role=dialog] h4",
    )
    .first()
    .click({ timeout: 1500 })
    .catch(() => {});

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
async function chooseOption(want) {
  const matcher = typeof want === "string" ? want : new RegExp(want.regex, "i");
  const r = await root();
  const inputs = r.locator("input:visible, [role=combobox]:visible");
  const n = await inputs.count();
  for (let i = 0; i < n; i++) {
    const f = inputs.nth(i);
    const type = await f.getAttribute("type").catch(() => null);
    if (["checkbox", "radio", "file", "number", "date"].includes(type))
      continue;
    const name =
      (await f.getAttribute("aria-label").catch(() => "")) ||
      (await f.getAttribute("placeholder").catch(() => "")) ||
      "";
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
  throw new Error(
    `No dropdown in the dialog offered an option matching ${matcher}`,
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
  const { optional, final, skip, _note, ...rest } = s;
  return JSON.stringify(rest);
};
async function runStep(step) {
  if (step.click !== undefined)
    await (await findClickable(step.click)).click({ timeout: 8000 });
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
    await chooseOption(step.chooseOption);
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
  else if (step.goto !== undefined)
    await page.goto(sub(step.goto), { waitUntil: "domcontentloaded" });
  else if (step.dump !== undefined) {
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

  // 2) navigate to the Incentive Plan screen
  for (const nav of spec.navigate || DEFAULT_NAV) {
    if (nav.card) {
      console.log(`Open card "${nav.card}"`);
      await openCard(nav.card);
      await expandSidebar();
    } else if (nav.goto) {
      console.log(`Go to ${nav.goto}`);
      await page.goto(sub(nav.goto), { waitUntil: "domcontentloaded" });
      await settle(page);
    } else if (nav.click) {
      console.log(`Click "${nav.click}"`);
      await (await findClickable(nav.click)).click({ timeout: 8000 });
      await settle(page);
    }
  }
  console.log(`Now at: ${page.url()}`);
  await page
    .screenshot({ path: path.join(OUT, "00-start.png"), fullPage: true })
    .catch(() => {});

  if (RECORD) {
    console.log(
      "\nRecord mode: create one schemeset by hand in this window. In the Playwright Inspector, press Record and copy the code it generates.",
    );
    await page.pause();
    await browser.close();
    process.exit(0);
  }

  // 3) the create flow
  const steps = spec.steps || [];
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    if (DRY && step.final) {
      console.log(
        `\nDry run: stopping before final step ${i + 1}: ${describe(step)}`,
      );
      break;
    }
    if (step.skip) {
      console.log(`[${i + 1}/${steps.length}] (skipped) ${describe(step)}`);
      continue;
    }
    console.log(`[${i + 1}/${steps.length}] ${describe(step)}`);
    try {
      await runStep(step);
      log.push({ step: i + 1, action: describe(step), ok: true });
    } catch (e) {
      if (step.optional) {
        console.log(`   (optional step skipped: ${e.message.split("\n")[0]})`);
        log.push({
          step: i + 1,
          action: describe(step),
          ok: false,
          skipped: true,
        });
        continue;
      }
      throw Object.assign(e, { stepNo: i + 1 });
    }
    await page
      .screenshot({
        path: path.join(OUT, `${String(i + 1).padStart(2, "0")}-step.png`),
      })
      .catch(() => {});
  }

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
} catch (e) {
  console.error(
    `\nFAILED${e.stepNo ? ` at step ${e.stepNo}` : ""}: ${e.message.split("\n")[0]}`,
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
