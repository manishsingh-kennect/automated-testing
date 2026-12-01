// explore.mjs: crawl a Nuxt/Vue portal (tenant picker + hub of app cards) using Chrome; write an app map for Claude.
//
// First run (visible Chrome; you log in; tenant is picked for you if TENANT is set):
//   PowerShell:  $env:BASE_URL="https://admin.omega.kennectapi.com"; $env:TENANT="CMF Revamp v3.5 migration"; node explore.mjs --login
// The script lists the cards on the hub and asks which to explore (or set CARDS="1,2" / CARDS="all").
// Later runs reuse the saved session:  node explore.mjs   (add --headless to hide the Chrome window)
//
// Env vars: BASE_URL, TENANT, CARDS, AUTH_FILE (auth.json), MAX_PAGES per card (60), MAX_CLICKS (40),
//           MAX_CHILDREN (15), MAX_DIALOGS (15), MAX_ROWS (8 items opened per list), DRILL_DEPTH (3 nested list levels),
//           OUT_DIR (app-map), SKIP_PATTERN (regex never clicked/visited)
// Output: <OUT_DIR>/SOFTWARE_ROADMAP.md and <OUT_DIR>/software-roadmap.json (plus screenshots/)

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";

const BASE_URL = (process.env.BASE_URL || "http://localhost:3000").trim();
const TENANT = (process.env.TENANT || "").trim();
const CDP_URL = (process.env.CDP_URL || "").trim(); // attach to a Chrome you started yourself (best for Google sign-in)
const AUTH_FILE = (process.env.AUTH_FILE || "auth.json").trim();
const SS_FILE = AUTH_FILE.replace(/\.json$/i, "") + ".session.json"; // sessionStorage isn't in Playwright's storageState
const MANUAL_LOGIN =
  process.argv.includes("--login") ||
  !!CDP_URL ||
  (process.env.MANUAL_LOGIN || "").trim() === "1" ||
  !fs.existsSync(AUTH_FILE);
const HEADED = !process.argv.includes("--headless"); // a visible Chrome window by default; pass --headless to hide it
const MAX_PAGES = Number(process.env.MAX_PAGES || 60);
const MAX_CLICKS = Number(process.env.MAX_CLICKS || 40);
const MAX_CHILDREN = Number(process.env.MAX_CHILDREN || 15);
const MAX_DIALOGS = Number(process.env.MAX_DIALOGS || 15);
const MAX_ROWS = Number(process.env.MAX_ROWS || 8); // items opened per list (rows / cards)
const DRILL_DEPTH = Number(process.env.DRILL_DEPTH || 3); // list -> item -> list inside it -> ...
const OUT = process.env.OUT_DIR || "app-map";
const SKIP = new RegExp(
  process.env.SKIP_PATTERN ||
    "logout|log-out|signout|sign-out|delete|remove|destroy|select-tenant|switch-tenant|change-tenant",
  "i",
);
// Anything that looks clickable; used to spot items that appear after opening a menu group.
const CLICKABLE_SEL =
  "a, button, [role=button], [role=menuitem], [role=tab], [role=treeitem], [role=link], li, .v-list-item";

const allowedOrigins = new Set([new URL(BASE_URL).origin]); // card apps may live on other origins; added as discovered
fs.mkdirSync(path.join(OUT, "screenshots"), { recursive: true });

const norm = (u) => {
  const x = new URL(u);
  if (!x.hash.startsWith("#/") && !x.hash.startsWith("#!")) x.hash = "";
  const s = x.toString();
  return s.endsWith("/") && x.pathname !== "/" ? s.slice(0, -1) : s;
};
const slug = (u) =>
  (new URL(u).pathname + new URL(u).search + new URL(u).hash)
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "") || "home";
const short = (t) => t.replace(/[^a-z0-9]+/gi, "-").slice(0, 30);
const isAllowed = (u) => {
  try {
    return allowedOrigins.has(new URL(u).origin);
  } catch {
    return false;
  }
};

async function ask(msg) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const a = await rl.question(msg);
  rl.close();
  return a;
}

// Nuxt hydrates after first paint: wait for the app root, quiet network, and a stable DOM.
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
async function settleShort(p) {
  await p.waitForTimeout(700);
  await p.waitForLoadState("networkidle", { timeout: 4000 }).catch(() => {});
}

async function expandMenus(p) {
  await p
    .evaluate(() => {
      const sel = [
        'nav [aria-expanded="false"]',
        'aside [aria-expanded="false"]',
        '[class*="sidebar" i] [aria-expanded="false"]',
        '.v-navigation-drawer [aria-expanded="false"]',
        ".v-list-group:not(.v-list-group--open):not(.v-list-group--active) > .v-list-item",
        ".el-sub-menu:not(.is-opened) > .el-sub-menu__title",
        ".el-submenu:not(.is-opened) > .el-submenu__title",
      ].join(",");
      document.querySelectorAll(sel).forEach((el) => {
        try {
          el.click();
        } catch {}
      });
    })
    .catch(() => {});
  await p.waitForTimeout(500);
}

// Expand a collapsed sidebar ("Expand navigation" / "Expand sidebar"), then open collapsed groups.
async function prepareMenus(p) {
  await p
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
  await p.waitForTimeout(400);
  await expandMenus(p);
}

// Mark top-level menu/tab-like items so they can be clicked by index. `global` = lives in a nav/sidebar.
const tagMenuItems = (p) =>
  p.evaluate(() => {
    document
      .querySelectorAll("[data-explore-idx]")
      .forEach((e) => e.removeAttribute("data-explore-idx"));
    const sel = [
      "nav a",
      "nav button",
      "nav li",
      "aside a",
      "aside button",
      "aside li",
      "[role=menuitem]",
      "[role=tab]",
      "[role=treeitem]",
      '[class*="sidebar" i] a',
      '[class*="sidebar" i] li',
      '[class*="menu" i] li',
      '[class*="nav" i] li',
      ".v-navigation-drawer a",
      ".v-navigation-drawer .v-list-item",
      ".v-tab",
      ".el-menu-item",
      ".el-tabs__item",
      ".p-menuitem-link",
      ".ant-menu-item",
      ".q-item",
      ".nav-link",
    ].join(",");
    const out = [];
    let i = 0;
    for (const el of document.querySelectorAll(sel)) {
      const r = el.getBoundingClientRect();
      const text = (el.innerText || el.getAttribute("aria-label") || "")
        .trim()
        .replace(/\s+/g, " ");
      if (!text || text.length > 40 || r.width === 0 || r.height === 0)
        continue;
      if (el.querySelector("ul, nav")) continue;
      el.setAttribute("data-explore-idx", String(i));
      out.push({
        idx: i,
        text,
        global: !!el.closest(
          'nav, aside, .v-navigation-drawer, [class*="sidebar" i], [class*="navbar" i], header',
        ),
      });
      i++;
    }
    return out;
  });

// Texts of all currently visible clickable things (used to spot what a menu group reveals).
const visibleTexts = (p) =>
  p.evaluate((sel) => {
    const out = [];
    for (const el of document.querySelectorAll(sel)) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const t = (el.innerText || el.getAttribute("aria-label") || "")
        .trim()
        .replace(/\s+/g, " ");
      if (t) out.push(t);
    }
    return out;
  }, CLICKABLE_SEL);

// Tag clickable items that are visible now but were not before: the children of a just-opened group.
const tagChildren = (p, beforeTexts) =>
  p.evaluate(
    ([sel, before]) => {
      document
        .querySelectorAll("[data-explore-child]")
        .forEach((e) => e.removeAttribute("data-explore-child"));
      const b = new Set(before);
      const seen = new Set();
      const out = [];
      let i = 0;
      for (const el of document.querySelectorAll(sel)) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        const t = (el.innerText || el.getAttribute("aria-label") || "")
          .trim()
          .replace(/\s+/g, " ");
        if (!t || t.length > 40 || b.has(t) || seen.has(t)) continue;
        if (el.querySelector("ul, nav")) continue;
        seen.add(t);
        el.setAttribute("data-explore-child", String(i));
        out.push({ idx: i, text: t });
        i++;
      }
      return out;
    },
    [CLICKABLE_SEL, beforeTexts],
  );

const findActionButtons = (p) =>
  p.evaluate(() => {
    const re =
      /^(\+|add|create|new|filter|edit|view|details|invite|configure|settings|columns)\b/i;
    const seen = new Set();
    const out = [];
    for (const el of document.querySelectorAll(
      "button, [role=button], a.btn",
    )) {
      if (el.closest("nav, aside, [role=dialog], .v-navigation-drawer"))
        continue;
      const text = (el.innerText || el.getAttribute("aria-label") || "")
        .trim()
        .replace(/\s+/g, " ");
      const r = el.getBoundingClientRect();
      if (
        !text ||
        text.length > 40 ||
        !re.test(text) ||
        el.disabled ||
        el.type === "submit" ||
        r.width === 0
      )
        continue;
      if (seen.has(text)) continue;
      seen.add(text);
      out.push(text);
    }
    return out;
  });

const readDialog = (p) =>
  p.evaluate(() => {
    const dlg = document.querySelector(
      "[role=dialog], [role=alertdialog], .v-dialog--active, .v-overlay--active .v-card, .modal.show, .el-dialog, .p-dialog, .ant-modal",
    );
    if (!dlg) return null;
    const t = (el) =>
      (el.innerText || el.getAttribute("aria-label") || "")
        .trim()
        .replace(/\s+/g, " ")
        .slice(0, 80);
    const label = (el) => {
      const l = el.id && document.querySelector(`label[for="${el.id}"]`);
      return (
        l?.innerText ||
        el.getAttribute("aria-label") ||
        el.placeholder ||
        el.name ||
        ""
      ).trim();
    };
    return {
      headings: [
        ...dlg.querySelectorAll("h1,h2,h3,h4,.v-card-title,.modal-title"),
      ]
        .map(t)
        .filter(Boolean)
        .slice(0, 5),
      fields: [...dlg.querySelectorAll("input,select,textarea")]
        .filter((i) => i.type !== "hidden")
        .map(
          (i) =>
            `${label(i) || i.name || "?"} [${i.type || i.tagName.toLowerCase()}${i.required ? ", required" : ""}]`,
        ),
      buttons: [
        ...new Set([...dlg.querySelectorAll("button")].map(t).filter(Boolean)),
      ],
    };
  });

// Items of a list that can be opened: table/grid rows, or repeated clickable cards (e.g. schemesets, plans).
const tagListItems = (p) =>
  p.evaluate(() => {
    document
      .querySelectorAll("[data-explore-row]")
      .forEach((e) => e.removeAttribute("data-explore-row"));
    const clean = (x) => (x || "").trim().replace(/\s+/g, " ");
    const skipZone = (el) =>
      el.closest(
        'nav, aside, header, footer, [role=dialog], .v-navigation-drawer, [data-testid^="gs-"]',
      );
    let items = [];
    const rows = [...document.querySelectorAll("tbody tr, [role=row]")].filter(
      (r) => {
        if (skipZone(r) || r.closest("thead")) return false;
        if (
          r.querySelector("th, [role=columnheader]") &&
          !r.querySelector("td, [role=gridcell]")
        )
          return false;
        const b = r.getBoundingClientRect();
        return b.width > 0 && b.height > 0 && clean(r.innerText).length > 0;
      },
    );
    for (const r of rows) {
      const cells = [...r.querySelectorAll("td, [role=gridcell]")];
      const cell =
        cells.find(
          (c) =>
            clean(c.innerText).length > 0 &&
            !c.querySelector("input[type=checkbox]"),
        ) || r;
      items.push({ el: cell, text: clean(cell.innerText).slice(0, 60) });
    }
    if (!items.length) {
      const cand = [
        ...document.querySelectorAll("div, li, article, section, a"),
      ].filter((el) => {
        if (skipZone(el)) return false;
        const r = el.getBoundingClientRect();
        if (r.width < 120 || r.width > 900 || r.height < 50 || r.height > 400)
          return false;
        if (!clean(el.innerText)) return false;
        if (el.matches("[role=tab], [role=menuitem], button")) return false;
        return (
          getComputedStyle(el).cursor === "pointer" || el.matches("a[href]")
        );
      });
      const set = new Set(cand);
      const outer = cand.filter((el) => {
        for (let a = el.parentElement; a; a = a.parentElement)
          if (set.has(a)) return false;
        return true;
      });
      const groups = new Map();
      for (const el of outer)
        groups.set(el.parentElement, [
          ...(groups.get(el.parentElement) || []),
          el,
        ]);
      const best = [...groups.values()].sort((a, b) => b.length - a.length)[0];
      if (best && best.length >= 2) {
        items = best.map((el) => ({
          el,
          text:
            clean(el.innerText.split("\n")[0]).slice(0, 60) ||
            clean(el.innerText).slice(0, 60),
        }));
      }
    }
    const seen = new Set();
    const out = [];
    let i = 0;
    for (const it of items) {
      if (!it.text || seen.has(it.text)) continue;
      seen.add(it.text);
      it.el.setAttribute("data-explore-row", String(i));
      out.push({ idx: i, text: it.text });
      i++;
    }
    return out;
  });

// Find the big clickable "cards" on the hub, in reading order.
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
    top.sort((a, b) => {
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      return Math.abs(ra.top - rb.top) > 20
        ? ra.top - rb.top
        : ra.left - rb.left;
    });
    return top.map((el, i) => {
      el.setAttribute("data-explore-card", String(i));
      const lines = el.innerText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      return {
        idx: i,
        title: lines[0] || "",
        text: lines.join(" ").slice(0, 120),
      };
    });
  });

// ---------- browser / session ----------
console.log(
  `Starting: ${CDP_URL ? `attaching to Chrome at ${CDP_URL}` : HEADED ? "launching a visible Chrome window" : "launching Chrome headless (no window)"}` +
    ` | login: ${MANUAL_LOGIN ? "manual (you will be asked)" : `saved session (${AUTH_FILE})`}` +
    ` | tenant: ${TENANT || "(pick manually)"} | cards: ${(process.env.CARDS || "").trim() || "(will ask)"}`,
);
let browser;
try {
  browser = CDP_URL
    ? await chromium.connectOverCDP(CDP_URL)
    : await chromium.launch({
        channel: "chrome",
        headless: !HEADED,
        ignoreDefaultArgs: ["--enable-automation"],
        args: ["--disable-blink-features=AutomationControlled"],
      });
} catch (e) {
  console.error(`\nCould not start/attach Chrome: ${e.message.split("\n")[0]}`);
  if (CDP_URL)
    console.error(
      `CDP_URL is set to ${CDP_URL}. If you are not using the debug-port Chrome, clear it:  Remove-Item Env:CDP_URL`,
    );
  else
    console.error(
      "If Chrome is not installed for Playwright, run:  npx playwright install chrome",
    );
  process.exit(1);
}
const context = CDP_URL
  ? browser.contexts()[0]
  : await browser.newContext({
      viewport: { width: 1440, height: 900 },
      ...(!MANUAL_LOGIN && fs.existsSync(AUTH_FILE)
        ? { storageState: AUTH_FILE }
        : {}),
    });
if (!MANUAL_LOGIN && fs.existsSync(SS_FILE)) {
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
let apiCalls = new Set();
let consoleErrors = [];
function attachListeners(p) {
  p.on("response", (res) => {
    const t = res.request().resourceType();
    if (t === "xhr" || t === "fetch") {
      apiCalls.add(
        `${res.request().method()} ${new URL(res.url()).pathname} -> ${res.status()}`,
      );
    }
  });
  p.on(
    "console",
    (m) => m.type() === "error" && consoleErrors.push(m.text().slice(0, 200)),
  );
  p.on("pageerror", (e) => consoleErrors.push(String(e).slice(0, 200)));
}
attachListeners(page);

// New tabs: the one we asked for (a card opening in a new tab) is kept; any other is closed and its URL queued.
let crawling = false; // stray-tab closing only applies during the crawl, never during login
let acceptNextPopup = false;
let acceptedPopup = null;
const popupUrls = [];
context.on("page", async (p) => {
  if (p === hubPage) return;
  if (acceptNextPopup && !acceptedPopup) {
    acceptedPopup = p;
    return;
  }
  if (!crawling) return; // leave login popups such as Google sign-in alone
  await p.waitForLoadState("domcontentloaded").catch(() => {});
  const u = p.url();
  await p.close().catch(() => {});
  if (u && u !== "about:blank") popupUrls.push(u);
});

const onTenantPage = () => /select-tenant/i.test(new URL(page.url()).pathname);
const onLoginPage = () =>
  /login|signin|sign-in/i.test(new URL(page.url()).pathname);

async function autoSelectTenant() {
  if (!TENANT) return false;
  try {
    const input = page.getByLabel(/select tenant/i).first();
    if (await input.count()) {
      await input.fill(TENANT);
      await page.waitForTimeout(800);
      const option = page.getByRole("option", { name: TENANT }).first();
      if (await option.count()) await option.click().catch(() => {});
    }
    const tenantBtn = page.getByRole("button", { name: TENANT }).first();
    if (await tenantBtn.count()) {
      await tenantBtn.click().catch(() => {});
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
    return true;
  } catch (e) {
    console.warn(
      `  ! Could not auto-select tenant "${TENANT}": ${e.message.split("\n")[0]}`,
    );
    return false;
  }
}

await page.goto(BASE_URL, { waitUntil: "domcontentloaded" }).catch(() => {});
await settle(page);

if (MANUAL_LOGIN) {
  console.log(
    "\nA Chrome window is open. Log in there (including any 2FA/SSO).",
  );
  await ask(
    TENANT
      ? `After you are logged in, press Enter and I will select "${TENANT}" for you... `
      : "Log in, then pick your tenant and click Open so you are on the hub. Press Enter when done... ",
  );
  await settle(page);
}

if (onTenantPage()) {
  const ok = await autoSelectTenant();
  if (!ok && MANUAL_LOGIN) {
    await ask(
      "Still on the tenant page. Select the tenant and click Open yourself, then press Enter... ",
    );
    await settle(page);
  }
}

if (onTenantPage() || onLoginPage()) {
  console.error(
    `\nNot inside the app (currently at ${page.url()}).\n` +
      "Run again with --login. Set TENANT to the exact tenant name to have it selected automatically.",
  );
  await browser.close();
  process.exit(1);
}

await context.storageState({ path: AUTH_FILE });
fs.writeFileSync(
  SS_FILE,
  await page.evaluate(() =>
    JSON.stringify(Object.fromEntries(Object.entries(sessionStorage))),
  ),
);
const hubUrl = norm(page.url());
console.log(`On the hub at ${hubUrl}\n`);

// ---------- navigation bookkeeping: how was each page reached? ----------
const seen = new Set([hubUrl]);
const pages = [];
const reachedBy = new Map(); // url -> { parent, steps: [...], kind }
reachedBy.set(hubUrl, { parent: null, steps: ["Hub"], kind: "start" });

function pathTo(url) {
  const parts = [];
  const guard = new Set();
  for (let u = url; u && !guard.has(u); ) {
    guard.add(u);
    const r = reachedBy.get(u);
    if (!r) break;
    parts.unshift(r.steps.join(" → "));
    u = r.parent;
  }
  return parts.join(" → ");
}

const headingsNow = () =>
  page.evaluate(() =>
    [...document.querySelectorAll("h1,h2,h3")]
      .map((e) => e.innerText.trim())
      .filter(Boolean)
      .slice(0, 10),
  );
async function resetTo(url) {
  await page.goto(url, { waitUntil: "domcontentloaded" }).catch(() => {});
  await settle(page);
}
const uniqueErrors = (errs) =>
  [...new Set(errs.map((e) => e.split("\n")[0].slice(0, 160)))].slice(0, 6);

const rowDepthOf = (url) => {
  let n = 0;
  const guard = new Set();
  for (let u = url; u && !guard.has(u); ) {
    guard.add(u);
    const r = reachedBy.get(u);
    if (!r) break;
    if (r.kind === "row") n++;
    u = r.parent;
  }
  return n;
};

const snapshotNow = () =>
  page.evaluate(() => {
    const t = (el) =>
      (el.innerText || el.getAttribute("aria-label") || "")
        .trim()
        .replace(/\s+/g, " ")
        .slice(0, 80);
    const uniq = (a) => [...new Set(a.filter(Boolean))];
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    return {
      headings: uniq([...document.querySelectorAll("h1,h2,h3")].map(t)).slice(
        0,
        10,
      ),
      tabs: uniq([...document.querySelectorAll("[role=tab]")].map(t)),
      buttons: uniq(
        [...document.querySelectorAll("button,[role=button]")]
          .filter(visible)
          .map(t),
      ).slice(0, 25),
      tables: [...document.querySelectorAll("table, [role=grid]")]
        .map((x) =>
          uniq([...x.querySelectorAll("th, [role=columnheader]")].map(t)),
        )
        .filter((c) => c.length),
      fields: uniq(
        [...document.querySelectorAll("input,select,textarea")]
          .filter((i) => i.type !== "hidden")
          .map((i) => {
            const l =
              i.id && document.querySelector('label[for="' + i.id + '"]');
            return (
              (
                l?.innerText ||
                i.getAttribute("aria-label") ||
                i.placeholder ||
                i.name ||
                "?"
              ).trim() +
              " [" +
              (i.type || i.tagName.toLowerCase()) +
              "]"
            );
          }),
      ).slice(0, 25),
    };
  });

// Reload the page and re-open the items named in `labels` (an inline path). False if it navigates away.
async function replayRows(here, labels) {
  await resetTo(here);
  for (const lab of labels) {
    const items = await tagListItems(page);
    const it = items.find((i) => i.text === lab);
    if (!it) return false;
    await page
      .locator(`[data-explore-row="${it.idx}"]`)
      .first()
      .click({ timeout: 3000 })
      .catch(() => {});
    await settleShort(page);
    if (norm(page.url()) !== here) return false;
  }
  return true;
}

// Open each item of the list (schemeset, plan, employee...). If it opens a new screen, that screen is queued and
// crawled like any page (and its own list is drilled in turn). If it opens inline (panel/accordion), it is recorded
// here and any new items inside it are opened too. Opens only: nothing is saved or submitted.
async function drillRows(
  here,
  section,
  enqueue,
  labels,
  depth,
  onlyTexts,
  out,
) {
  if (depth >= DRILL_DEPTH) return;
  if (!(await replayRows(here, labels))) return;
  let items = (await tagListItems(page)).filter((i) => !SKIP.test(i.text));
  if (onlyTexts) items = items.filter((i) => onlyTexts.includes(i.text));
  const texts = items.slice(0, MAX_ROWS).map((i) => i.text);

  for (const L of texts) {
    if (!(await replayRows(here, labels))) continue;
    const list = await tagListItems(page);
    const it = list.find((i) => i.text === L);
    if (!it) continue;
    const beforeTexts = list.map((i) => i.text);
    const pathLabels = [...labels, L];
    try {
      await page
        .locator(`[data-explore-row="${it.idx}"]`)
        .first()
        .click({ timeout: 3000 });
      await settle(page);
      const after = norm(page.url());
      const snap = await snapshotNow();
      await page
        .screenshot({
          path: path.join(
            OUT,
            "screenshots",
            `${short(section)}__${slug(here)}__open-${short(pathLabels.join("-"))}.png`,
          ),
          fullPage: true,
        })
        .catch(() => {});
      if (after !== here) {
        out.push({
          path: pathLabels,
          kind: "page",
          url: after,
          headings: snap.headings,
        });
        enqueue(after, {
          parent: here,
          steps: pathLabels.map((l) => `open "${l}"`),
          kind: "row",
        });
      } else {
        const dlg = await readDialog(page);
        out.push({ path: pathLabels, kind: "inline", ...snap, dialog: dlg });
        const fresh = (await tagListItems(page))
          .map((i) => i.text)
          .filter((t) => !beforeTexts.includes(t));
        if (fresh.length && depth + 1 < DRILL_DEPTH)
          await drillRows(
            here,
            section,
            enqueue,
            pathLabels,
            depth + 1,
            fresh,
            out,
          );
      }
    } catch {}
  }
}

// ---------- crawl one section (the hub, or one card's app) ----------
async function crawlSection(
  section,
  startUrl,
  { maxPages = MAX_PAGES, interact = true } = {},
) {
  const queue = [];
  const clicked = new Set(); // menu items already clicked in this section (global nav is clicked once, not on every page)
  const enqueue = (u, via) => {
    try {
      if (!isAllowed(u)) return;
      const n = norm(u);
      if (SKIP.test(n) || seen.has(n)) return;
      seen.add(n);
      reachedBy.set(n, via);
      queue.push(n);
    } catch {}
  };
  const start = norm(startUrl);
  queue.push(start);
  seen.add(start);
  let count = 0;

  while (queue.length && count < maxPages) {
    while (popupUrls.length)
      enqueue(popupUrls.pop(), {
        parent: start,
        steps: ["opened in a new tab"],
        kind: "popup",
      });
    const requested = queue.shift();
    apiCalls = new Set();
    consoleErrors = [];
    try {
      await page.goto(requested, {
        waitUntil: "domcontentloaded",
        timeout: 30000,
      });
      await settle(page);
      if (onTenantPage()) {
        console.warn("  ! Sent back to the tenant page; selecting again.");
        if (!(await autoSelectTenant())) {
          pages.push({
            section,
            url: requested,
            error: "redirected to tenant selection",
          });
          continue;
        }
        await page.goto(requested, { waitUntil: "domcontentloaded" });
        await settle(page);
      }
      if (onLoginPage())
        console.warn(
          "  ! Landed on a login page. Session missing or expired for this app.",
        );
      const here = norm(page.url());
      seen.add(here);
      if (
        here !== requested &&
        !reachedBy.has(here) &&
        reachedBy.has(requested)
      )
        reachedBy.set(here, reachedBy.get(requested));

      const data = await page.evaluate(() => {
        const txt = (el) =>
          (el.innerText || el.getAttribute("aria-label") || el.value || "")
            .trim()
            .replace(/\s+/g, " ")
            .slice(0, 80);
        const label = (el) => {
          const l = el.id && document.querySelector(`label[for="${el.id}"]`);
          return (
            l?.innerText ||
            el.getAttribute("aria-label") ||
            el.placeholder ||
            el.name ||
            ""
          ).trim();
        };
        const uniq = (a) => [...new Set(a.filter(Boolean))];
        return {
          title: document.title,
          headings: uniq(
            [...document.querySelectorAll("h1,h2,h3")].map(txt),
          ).slice(0, 30),
          links: [...document.querySelectorAll("a[href]")].map((a) => ({
            text: txt(a),
            href: a.href,
          })),
          buttons: uniq(
            [...document.querySelectorAll("button,[role=button]")].map(txt),
          ).slice(0, 40),
          tabs: uniq([...document.querySelectorAll("[role=tab]")].map(txt)),
          forms: [...document.querySelectorAll("form")].map((f) => ({
            action: f.getAttribute("action"),
            method: f.method,
            fields: [...f.querySelectorAll("input,select,textarea")]
              .filter((i) => i.type !== "hidden")
              .map((i) => ({
                label: label(i),
                type: i.type || i.tagName.toLowerCase(),
                name: i.name,
                required: i.required,
              })),
          })),
          inputsOutsideForms: [
            ...document.querySelectorAll("input,select,textarea"),
          ]
            .filter((i) => !i.form && i.type !== "hidden")
            .map((i) => ({
              label: label(i),
              type: i.type || i.tagName.toLowerCase(),
              name: i.name,
            }))
            .slice(0, 30),
          tables: [...document.querySelectorAll("table, [role=grid]")].map(
            (t) => [...t.querySelectorAll("th, [role=columnheader]")].map(txt),
          ),
          testIds: uniq(
            [...document.querySelectorAll("[data-testid]")].map(
              (e) => e.dataset.testid,
            ),
          ).slice(0, 50),
        };
      });
      const pageApi = [...apiCalls];
      const pageErrors = uniqueErrors(consoleErrors);

      await page
        .screenshot({
          path: path.join(
            OUT,
            "screenshots",
            `${short(section)}__${slug(here)}.png`,
          ),
          fullPage: true,
        })
        .catch(() => {});
      data.links.forEach(
        (l) =>
          !SKIP.test(l.text) &&
          enqueue(l.href, {
            parent: here,
            steps: [`follow link "${l.text || new URL(l.href).pathname}"`],
            kind: "link",
          }),
      );

      const clickViews = [];
      const dialogs = [];
      const drilled = [];

      if (interact) {
        // 1) Menu / tab items, including nested groups (group -> items that appear -> screens they open)
        await prepareMenus(page);
        const targets = [];
        const seenText = new Set();
        for (const t of await tagMenuItems(page)) {
          const key = t.global ? `g|${t.text}` : `p|${here}|${t.text}`;
          if (seenText.has(t.text) || SKIP.test(t.text) || clicked.has(key))
            continue;
          seenText.add(t.text);
          clicked.add(key);
          targets.push(t);
        }
        for (const t of targets.slice(0, MAX_CLICKS)) {
          try {
            const before = await visibleTexts(page);
            await page
              .locator(`[data-explore-idx="${t.idx}"]`)
              .first()
              .click({ timeout: 3000 });
            await settleShort(page);
            const after = norm(page.url());
            if (after !== here) {
              // The item itself opens a screen.
              await settle(page);
              clickViews.push({
                clicked: t.text,
                url: after,
                headings: await headingsNow(),
              });
              await page
                .screenshot({
                  path: path.join(
                    OUT,
                    "screenshots",
                    `${short(section)}__${slug(here)}__${short(t.text)}.png`,
                  ),
                  fullPage: true,
                })
                .catch(() => {});
              enqueue(after, {
                parent: here,
                steps: [`click "${t.text}"`],
                kind: "menu",
              });
            } else {
              // URL unchanged: maybe a group that reveals child items. Look for newly visible items.
              let kids = await tagChildren(page, before);
              if (!kids.length) {
                await page
                  .locator(`[data-explore-idx="${t.idx}"]`)
                  .first()
                  .hover({ timeout: 2000 })
                  .catch(() => {});
                await page.waitForTimeout(500);
                kids = await tagChildren(page, before);
              }
              kids = kids
                .filter((k) => !SKIP.test(k.text))
                .slice(0, MAX_CHILDREN);
              clickViews.push({
                clicked: t.text,
                url: after,
                headings: await headingsNow(),
                children: kids.map((k) => k.text),
              });

              for (const k of kids) {
                const ckey = `${t.global ? "g" : `p|${here}`}|${t.text}>${k.text}`;
                if (clicked.has(ckey)) continue;
                clicked.add(ckey);
                try {
                  await page
                    .locator(`[data-explore-child="${k.idx}"]`)
                    .first()
                    .click({ timeout: 3000 });
                  await settle(page);
                  const a2 = norm(page.url());
                  clickViews.push({
                    clicked: `${t.text} → ${k.text}`,
                    url: a2,
                    headings: await headingsNow(),
                  });
                  await page
                    .screenshot({
                      path: path.join(
                        OUT,
                        "screenshots",
                        `${short(section)}__${slug(here)}__${short(t.text)}__${short(k.text)}.png`,
                      ),
                      fullPage: true,
                    })
                    .catch(() => {});
                  if (a2 !== here)
                    enqueue(a2, {
                      parent: here,
                      steps: [`click "${t.text}"`, `click "${k.text}"`],
                      kind: "menu",
                    });
                } catch {}
                // Back to the starting state, reopen the group, and re-tag its children for the next one.
                await resetTo(here);
                await prepareMenus(page);
                await tagMenuItems(page);
                await page
                  .locator(`[data-explore-idx="${t.idx}"]`)
                  .first()
                  .click({ timeout: 3000 })
                  .catch(() => {});
                await settleShort(page);
                await tagChildren(page, before);
              }
            }
          } catch {}
          await resetTo(here);
          await prepareMenus(page);
          await tagMenuItems(page);
        }

        // 2) Open items of lists (table rows / cards): schemesets, plans, employees... up to MAX_ROWS per list,
        //    nested up to DRILL_DEPTH levels. Opens only; nothing is saved or submitted.
        try {
          await drillRows(
            here,
            section,
            enqueue,
            [],
            rowDepthOf(here),
            null,
            drilled,
          );
          await resetTo(here);
        } catch {}

        // 3) Action buttons that open dialogs/panels (Add, Create, Edit, Filter...). Never submitted.
        for (const text of (await findActionButtons(page)).slice(
          0,
          MAX_DIALOGS,
        )) {
          try {
            await page
              .getByRole("button", { name: text })
              .first()
              .click({ timeout: 3000 });
            await page.waitForTimeout(900);
            const after = norm(page.url());
            const dlg = await readDialog(page);
            if (dlg) {
              dialogs.push({ opened: text, ...dlg });
              await page
                .screenshot({
                  path: path.join(
                    OUT,
                    "screenshots",
                    `${short(section)}__${slug(here)}__dialog-${short(text)}.png`,
                  ),
                })
                .catch(() => {});
            }
            if (after !== here) {
              clickViews.push({
                clicked: text,
                url: after,
                headings: await headingsNow(),
              });
              enqueue(after, {
                parent: here,
                steps: [`click button "${text}"`],
                kind: "button",
              });
              await resetTo(here);
            } else {
              await page.keyboard.press("Escape");
              await page.waitForTimeout(400);
            }
          } catch {}
        }
      }

      count++;
      pages.push({
        section,
        url: here,
        reachedVia: pathTo(here),
        clickViews,
        dialogs,
        drilled,
        ...data,
        links: data.links
          .filter((l) => isAllowed(l.href))
          .map((l) => `${l.text} -> ${new URL(l.href).pathname}`),
        apiCalls: pageApi,
        consoleErrors: pageErrors,
      });
      console.log(
        `[${section}] ${count}. ${here}  (menu clicks ${clickViews.length}, dialogs ${dialogs.length}, queue ${queue.length})`,
      );
    } catch (err) {
      console.warn(`FAILED ${requested}: ${err.message.split("\n")[0]}`);
      pages.push({
        section,
        url: requested,
        reachedVia: pathTo(requested),
        error: err.message.split("\n")[0],
      });
      count++;
    }
  }
}

// ---------- hub: record it, find the cards, choose which to explore ----------
crawling = true;
await crawlSection("Hub", hubUrl, { maxPages: 1, interact: false });
await resetTo(hubUrl);
const cards = await findCards(page);
fs.writeFileSync(
  path.join(OUT, "hub-cards.json"),
  JSON.stringify(cards, null, 2),
);

if (!cards.length) {
  console.error(
    "\nNo cards detected on the hub. Send me the hub page HTML structure (right-click a card > Inspect) and I will target it.",
  );
} else {
  console.log("Cards found on the hub (reading order):");
  cards.forEach((c, i) =>
    console.log(`  ${i + 1}. ${c.title}  |  ${c.text.slice(0, 80)}`),
  );

  let pick = (process.env.CARDS || "").trim();
  if (!pick)
    pick = process.stdin.isTTY
      ? (
          await ask("\nWhich cards should I explore? (e.g. 1,2 or all): ")
        ).trim()
      : "all";
  const parts = pick
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const chosen = /^all$/i.test(pick)
    ? cards
    : cards.filter((c, i) =>
        parts.some((p) =>
          /^\d+$/.test(p)
            ? Number(p) === i + 1
            : c.text.toLowerCase().includes(p.toLowerCase()),
        ),
      );

  for (const c of chosen) {
    page = hubPage;
    await resetTo(hubUrl);
    const now = await findCards(page);
    const target =
      now.find((x) => x.text.startsWith(c.text.slice(0, 40))) || now[c.idx];
    if (!target) {
      console.warn(`  ! Could not find card "${c.title}" again; skipping.`);
      continue;
    }

    acceptNextPopup = true;
    acceptedPopup = null;
    await page
      .locator(`[data-explore-card="${target.idx}"]`)
      .click({ timeout: 5000 })
      .catch((e) =>
        console.warn(`  ! Click failed: ${e.message.split("\n")[0]}`),
      );
    for (
      let i = 0;
      i < 40 && !acceptedPopup && norm(page.url()) === hubUrl;
      i++
    )
      await page.waitForTimeout(300);
    acceptNextPopup = false;
    if (acceptedPopup) {
      page = acceptedPopup;
      attachListeners(page);
      await page.waitForLoadState("domcontentloaded").catch(() => {});
    }
    await settle(page);
    const landing = norm(page.url());
    if (landing === hubUrl) {
      console.warn(
        `  ! Card "${c.title}" did not navigate anywhere; skipping.`,
      );
      continue;
    }

    allowedOrigins.add(new URL(landing).origin);
    reachedBy.set(landing, {
      parent: hubUrl,
      steps: [`click card "${c.title}"`],
      kind: "card",
    });
    console.log(`\n=== Section "${c.title}" -> ${landing}`);
    await crawlSection(c.title || `Card ${c.idx + 1}`, landing);

    if (page !== hubPage) {
      await page.close().catch(() => {});
      page = hubPage;
    }
  }
}

await browser.close();

// ---------- output ----------
fs.writeFileSync(
  path.join(OUT, "software-roadmap.json"),
  JSON.stringify(
    pages.map((p) => ({ ...p })),
    null,
    2,
  ),
);

const fmtUrl = (u) => {
  const x = new URL(u);
  return `${x.origin === new URL(BASE_URL).origin ? "" : x.origin}${x.pathname}${x.search}${x.hash}`;
};
const md = [
  `# Software roadmap`,
  ``,
  `Base URL: ${BASE_URL}`,
  ...(TENANT ? [`Tenant: ${TENANT}`] : []),
  `Pages explored: ${pages.length}`,
  ``,
];

// Navigation tree: how every screen is reached, from the hub down.
const crawledUrls = new Set(pages.map((p) => p.url));
const kidsOf = new Map();
for (const p of pages) {
  const r = reachedBy.get(p.url);
  const parent =
    r && r.parent && crawledUrls.has(r.parent) && r.parent !== p.url
      ? r.parent
      : null;
  kidsOf.set(parent, [...(kidsOf.get(parent) || []), p]);
}
const tree = [];
const visited = new Set();
const walk = (parent, depth) => {
  for (const p of kidsOf.get(parent) || []) {
    if (visited.has(p.url)) continue;
    visited.add(p.url);
    const r = reachedBy.get(p.url);
    tree.push(
      `${"  ".repeat(depth)}- ${r ? r.steps.join(" → ") : "Hub"}  [${fmtUrl(p.url)}]`,
    );
    for (const d of (p.drilled || []).filter((x) => x.kind === "inline")) {
      tree.push(
        `${"  ".repeat(depth + 1)}- open ${d.path.map((l) => `"${l}"`).join(" → ")} (inline panel)`,
      );
    }
    walk(p.url, depth + 1);
  }
};
walk(null, 0);
md.push(`## Navigation tree`, ``, ...tree, ``);

for (const section of [...new Set(pages.map((p) => p.section))]) {
  const sp = pages.filter((x) => x.section === section && !x.error);
  const counts = new Map();
  sp.forEach((p) =>
    new Set(p.apiCalls).forEach((c) => counts.set(c, (counts.get(c) || 0) + 1)),
  );
  const threshold = Math.max(2, Math.ceil(sp.length * 0.8));
  const shared = new Set(
    [...counts]
      .filter(([, n]) => sp.length >= 3 && n >= threshold)
      .map(([c]) => c),
  );

  md.push(`# Section: ${section}`, ``);
  if (shared.size)
    md.push(
      `Shared API calls (made on most pages of this section, e.g. app shell): ${[...shared].join("; ")}`,
      ``,
    );

  for (const p of pages.filter((x) => x.section === section)) {
    md.push(`## ${fmtUrl(p.url)}`);
    md.push(`- Reached via: ${p.reachedVia || "(unknown)"}`);
    if (p.error) {
      md.push(`- Could not load: ${p.error}`, ``);
      continue;
    }
    md.push(`- Title: ${p.title}`);
    if (p.headings.length) md.push(`- Headings: ${p.headings.join(" | ")}`);
    if (p.tabs.length) md.push(`- Tabs: ${p.tabs.join(", ")}`);
    if (p.buttons.length) md.push(`- Buttons: ${p.buttons.join(", ")}`);
    for (const f of p.forms) {
      md.push(
        `- Form (${f.method} ${f.action || "same page"}): ` +
          f.fields
            .map(
              (x) =>
                `${x.label || x.name || "?"} [${x.type}${x.required ? ", required" : ""}]`,
            )
            .join("; "),
      );
    }
    if (p.inputsOutsideForms.length)
      md.push(
        `- Inputs: ` +
          p.inputsOutsideForms
            .map((x) => `${x.label || x.name || "?"} [${x.type}]`)
            .join("; "),
      );
    for (const t of p.tables)
      if (t.length) md.push(`- Table columns: ${t.join(", ")}`);
    for (const d of p.dialogs) {
      md.push(
        `- Dialog via "${d.opened}": ${d.headings.join(" | ") || "(untitled)"}; fields: ${d.fields.join("; ") || "none"}; buttons: ${d.buttons.join(", ")}`,
      );
    }
    if (p.testIds.length) md.push(`- data-testid: ${p.testIds.join(", ")}`);
    const own = p.apiCalls.filter((c) => !shared.has(c));
    if (own.length) md.push(`- API calls (this page): ${own.join("; ")}`);
    if (p.consoleErrors.length)
      md.push(`- Console errors: ${p.consoleErrors.join(" | ")}`);
    for (const v of p.clickViews) {
      const heads =
        v.headings && v.headings.length ? ` (${v.headings.join(" | ")})` : "";
      if (v.children)
        md.push(
          `- Group "${v.clicked}" reveals: ${v.children.join(", ") || "(nothing new)"}`,
        );
      else md.push(`- Click "${v.clicked}" -> ${fmtUrl(v.url)}${heads}`);
    }
    for (const d of p.drilled || []) {
      const label = d.path.join(" → ");
      if (d.kind === "page") {
        md.push(
          `- Open "${label}" -> ${fmtUrl(d.url)}${d.headings && d.headings.length ? ` (${d.headings.join(" | ")})` : ""}`,
        );
      } else {
        const bits = [
          d.headings && d.headings.length
            ? `headings: ${d.headings.join(" | ")}`
            : "",
          d.tabs && d.tabs.length ? `tabs: ${d.tabs.join(", ")}` : "",
          d.tables && d.tables.length
            ? `table columns: ${d.tables.map((c) => c.join(", ")).join(" / ")}`
            : "",
          d.fields && d.fields.length ? `fields: ${d.fields.join("; ")}` : "",
          d.buttons && d.buttons.length
            ? `buttons: ${d.buttons.join(", ")}`
            : "",
          d.dialog
            ? `dialog: ${(d.dialog.headings || []).join(" | ") || "(untitled)"}`
            : "",
        ].filter(Boolean);
        md.push(
          `- Open "${label}" (inline): ${bits.join("; ") || "(no new content detected)"}`,
        );
      }
    }
    md.push(`- Leads to: ${[...new Set(p.links)].slice(0, 25).join("; ")}`, ``);
  }
}
fs.writeFileSync(path.join(OUT, "SOFTWARE_ROADMAP.md"), md.join("\n"));
console.log(`\nDone. See ${OUT}/SOFTWARE_ROADMAP.md`);
