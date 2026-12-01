// create-value-criteria.mjs: creates ONE Value Adjustment qualification criterion inside an existing schemeset.
// Run directly:  node create-value-criteria.mjs
// Flags: --dry-run (stop before final Save), --headless, --close, --record
// Pick the schemeset per run: SS_SCHEMESET="my schemeset" node create-value-criteria.mjs
// In the expression, @[Field Name] inserts a real field chip (e.g. @[ACH PERCENT]).
// Needs create-criteria.mjs in the same folder (it does the browser work).

globalThis.CRITERIA_SPEC = {
  tenant: "CMF Revamp v3.5 migration",
  vars: {
    category: "Test Multi Inc",
    search: "payout",
    schemeset: "payout",
  },
  data: {
    criteria: [
      {
        type: "Value Adjustment",
        kpi: "POSITION WISE PRODUCT WISE ACH SECOND",
        name: "value adjust {{timestamp}}",
        expression:
          "if(@[ACH PERCENT] > 800, @[ACH PERCENT] * 3, @[ACH PERCENT] * 10)",
        metrics: [
          {
            output: "ACH_PERCENT",
            default: 0,
            baseParams: "yes",
          },
        ],
      },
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
    { click: "Qualifying Criteria" },
    { wait: 1000 },
    {
      repeat: "criteria",
      steps: [
        {
          click: {
            css: "button.v-btn--icon:has(path[d='M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z']):visible",
          },
        },
        { radio: "{{type}}" },
        { open: "Select KPI" },
        { option: "{{kpi}}" },
        { click: "Basic Details & KPI", optional: true },
        { fill: "e.g. CALL AVERAGE", value: "{{name}}" },
        { click: "Next" },
        {
          repeat: "metrics",
          steps: [
            { click: "Metric" },
            { open: "Select Output Field for" },
            { option: "{{output}}" },
            { fill: "Default Value", value: "{{default}}", when: "default" },
            { radio: "{{period}}", when: "period" },
            { check: "Base KPI parameters", when: "baseParams" },
            { click: "Save" },
            { wait: 800 },
          ],
        },
        { click: "Next" },
        {
          expression: { css: "[id^='highlight-exp-']" },
          value: "{{expression}}",
          when: "expression",
        },
        { wait: 500, when: "expression" },
        { click: "Generate Summary", when: "expression" },
        { wait: 3000, when: "expression" },
        { click: "Save", final: true },
        { saved: true },
        { wait: 1500 },
      ],
    },
  ],
};

await import("./create-criteria.mjs");
