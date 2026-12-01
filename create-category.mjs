// create-category.mjs: creates one or more CATEGORIES inside an existing schemeset.
// Flow: category tab -> search schemeset -> View -> Categories tab -> New Category -> name -> Create category.
// Run directly:  node create-category.mjs
// Flags: --dry-run (stop before the first "Create category" click), --headless, --close, --record
// Pick the schemeset per run: SS_SCHEMESET="my schemeset" node create-category.mjs
// Add more categories by adding more rows to data.categories below.
// Needs create-criteria.mjs in the same folder (it does the browser work).

globalThis.CRITERIA_SPEC = {
  tenant: "CMF Revamp v3.5 migration",
  vars: {
    category: "Test Multi Inc",
    search: "payout",
    schemeset: "payout",
  },
  data: {
    categories: [
      { categoryName: "new category {{timestamp}}" },
      // { categoryName: "another category {{timestamp}}" },
    ],
  },
  navigate: [
    { card: "Incentive Management" },
    { click: "Incentive Setup" },
    { click: "Manage Incentive Plans" },
  ],
  steps: [
    { click: "{{category}}" },
    { fill: "Search", value: "{{search}}" },
    { wait: 1500 },
    { clickRow: "{{schemeset}}", button: "View" },
    { record: true },
    { click: "Categories" },
    { wait: 1500 },
    {
      repeat: "categories",
      steps: [
        // Click "New Category" ONCE. A second click can toggle the inline row closed again.
        { click: "New Category" },
        { wait: 1000 },
        // Looser selector: matches the input by aria-label only (no dependency on the CSS class).
        { click: { css: "input[aria-label='Category name']" } },
        {
          type: { css: "input[aria-label='Category name']" },
          value: "{{categoryName}}",
        },
        { wait: 400 },
        {
          click: { css: "button[aria-label='Create category']:visible" },
          final: true,
        },
        // the inline input should disappear once the category is created (optional: just logs if it does not)
        { saved: "Category name", optional: true },
        { expect: "{{categoryName}}", optional: true },
        { wait: 1000 },
      ],
    },
  ],
};

await import("./create-criteria.mjs");
