# Software roadmap

Base URL: https://admin.omega.kennectapi.com
Pages explored: 44

## Navigation tree

- Hub  [/hub]
  - click card "Organization Management"  [/ocm/org-management?tab=context-settings]
    - click "Widget Management"  [/ocm/org-management?tab=widget-management]
    - click "Section Management"  [/ocm/org-management?tab=section-management]
    - click "Query Configuration"  [/ocm/org-management?tab=query-configuration]
    - click "Incentive Collections"  [/ocm/org-management?tab=inc-collections]
      - open "Regular Incentives" (inline panel)
      - open "Test Multi Inc" (inline panel)
      - open "PSB Test" (inline panel)
      - open "new schemes" (inline panel)
      - open "Brand Incentives" (inline panel)
    - click "Global Autocopy"  [/ocm/org-management?tab=global-autocopy]
    - click "Business Unit Management"  [/ocm/bu-management]
    - click "Position Management"  [/ocm/position-management]
      - open "MGRID-P19" (inline panel)
      - open "MGRID-P43" (inline panel)
    - click "Employee Management"  [/ocm/employee-management]
    - click "Resource Management"  [/ocm/resource-management]
    - click "Policy Management"  [/ocm/privilege-management]
    - click "Deliveries Management"  [/ocm/error-page]
      - follow link "Go to homepage"  [/org-management]
    - click "Approval Workflow"  [/ocm/admin-resources]
    - click "Application Management"  [/ocm/application-management]
    - click "Notification Configuration"  [/ocm/notification-configuration]
      - open "Failure" (inline panel)
      - open "Warning" (inline panel)
      - open "Success" (inline panel)
    - click "EC Management"  [/ocm/ec-management]
      - open "tracker ec" (inline panel)
      - open "qms_ec_data" (inline panel)
      - open "text_display_inc_tracker_query_mgmt" (inline panel)
  - click card "Incentive Management"  [/dsm]
    - click "Data Management" → click "Dataset Management"  [/dsm/dsm]
      - click "Data Process Management"  [/dsm/journey-process-management?tab=dwProcessList]
        - open "No processes found" (inline panel)
      - follow link "Analytics Process Management"  [/dsm/analytics]
      - follow link "Report Gallery"  [/dsm/report-gallery]
      - follow link "Support Tickets"  [/dsm/ticketing]
    - click "Data Management" → click "Connectors"  [/dsm/connectors]
      - follow link "Scenario Modeling"  [/dsm/scenario-modeling]
      - follow link "Incentive Summary"  [/dsm/incentive-explorer]
      - follow link "Incentive Acknowledgment"  [/dsm/incentive-acknowledgment]
    - click "Incentive Setup" → click "CMF (Legacy)"  [/dsm/cmf]
      - open "zz cmfkp28 mixed type test" (inline panel)
      - open "cmf long text test 2026 june twenty four mumbai kennect plat" (inline panel)
      - open "Stockist wise Emp wise details 2026" (inline panel)
      - open "Stockist wise Emp wise detailscopy234" (inline panel)
      - open "Search and Filter Test" (inline panel)
      - open "NEW CMF WITH VARIANT" (inline panel)
    - click "Incentive Setup" → click "CMF - Attribution Pipeline"  [/dsm/cmf-pipeline]
      - open "No attribution pipelines found" (inline panel)
    - click "Incentive Setup" → click "KPI Builder"  [/dsm/kpi/basic]
      - open "COPY OF POSITION WISE PRODUCT WISE ACH COPY_OF_POSITION_WISE" (inline panel)
      - open "uniqueCmfKpi uniquecmfkpi" (inline panel)
      - open "new kpi for data new_kpi_for_data" (inline panel)
      - open "NOT BU WISE POSITION WISE PRODUCT WISE ACH NOT_BU_WISE_POSIT" (inline panel)
      - click "Advanced"  [/dsm/kpi/advanced]
        - open "SOS WITH NO COMBO sos_with_no_combo" (inline panel)
        - open "TOTAL MONTHLY SCORE total_monthly_score" (inline panel)
        - open "TEST ADV KPI XO test_adv_kpi_xo" (inline panel)
        - open "LEVEL 2 SOS SCHEME FOR Q1 2026 LEVEL_2_SOS_SCHEME_FOR_Q1_202" (inline panel)
        - open "sos test sos_test" (inline panel)
    - click "Incentive Setup" → click "Incentive Plans"  [/dsm/psb]
    - click "Run & Calculate" → click "Incentive Calculations"  [/dsm/incentive-calculation]
      - open "20s" (inline panel)
      - open "19s" (inline panel)
    - click "Payout" → click "Payouts"  [/dsm/payout/advice-management]
      - open "month + quat I9116686" (inline panel)
      - open "FEB 2026 SCHEMES u8055381" (inline panel)
      - open "new r0797110" (inline panel)
      - follow link "Payout Generation"  [/dsm/payout/payout-generation]
        - open "payout remark test Y2723390" (inline panel)
        - open "month + quat payout h5860904" (inline panel)
        - open "final pay E1264749" (inline panel)
        - open "individual Payout test E3517509" (inline panel)
      - follow link "Ledger"  [/dsm/payout/ledger-management/final-payable-advice]
        - follow link "/dsm/payout/ledger-management/locked-incentive-advice"  [/dsm/payout/ledger-management/locked-incentive-advice]
      - follow link "Payout Logs"  [/dsm/payout/payout-logs]
        - open "month + quat I9116686" (inline panel)
        - open "test approval J3657520" (inline panel)
        - open "test for paid date c6126352" (inline panel)
      - follow link "Advice Settings"  [/dsm/payout/advice-settings]
    - click "Queries"  [/dsm/engagement]
    - click "Support Tickets"  [/dsm/qms]

# Section: Hub

## /hub
- Reached via: Hub
- Title: Portal Hub
- Buttons: MS
- Inputs: Search [text]
- data-testid: app-bar-user-btn, gs-inline, gs-panel, gs-input, gs-chips, gs-chip-all, gs-chip-OCM_UI, gs-chip-DSM_UI, gs-chip-PORTAL_UI, gs-footer, gs-group, gs-result, gs-portal, gs-new-tab
- API calls (this page): GET /api/e -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200
- Leads to: 

# Section: Organization Management

Shared API calls (made on most pages of this section, e.g. app shell): GET /ocm/api/e -> 200; GET /ocm/_nuxt/builds/meta/df165430-f642-48f9-b840-48fc9240bbc1.json -> 200

## /ocm/org-management?tab=context-settings
- Reached via: Hub → click card "Organization Management"
- Title: OCM - Organization Client Management UI
- Tabs: Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, Base Context Settings, Cosmetics, Tenant Knowledge
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, Base Context Settings, Cosmetics, Tenant Knowledge, Edit Settings
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/get-tenant-level-context-settings -> 200
- Group "Explore" reveals: (nothing new)
- Group "Organization management" reveals: (nothing new)
- Group "Context Settings" reveals: (nothing new)
- Click "Widget Management" -> /ocm/org-management?tab=widget-management
- Click "Section Management" -> /ocm/org-management?tab=section-management
- Click "Query Configuration" -> /ocm/org-management?tab=query-configuration
- Click "Incentive Collections" -> /ocm/org-management?tab=inc-collections
- Click "Global Autocopy" -> /ocm/org-management?tab=global-autocopy
- Click "Business Unit Management" -> /ocm/bu-management
- Click "Position Management" -> /ocm/position-management
- Click "Employee Management" -> /ocm/employee-management
- Click "Resource Management" -> /ocm/resource-management (No Versions created :’()
- Click "Policy Management" -> /ocm/privilege-management
- Click "Deliveries Management" -> /ocm/deliveries-management
- Click "Approval Workflow" -> /ocm/admin-resources
- Click "Application Management" -> /ocm/application-management?tab=dashboard (Sales representative)
- Click "Notification Configuration" -> /ocm/notification-configuration (Dataset Manager — Upload)
- Click "Admin Resources" -> /ocm/admin-resources
- Click "EC Management" -> /ocm/ec-management
- Group "Cosmetics" reveals: Supported file formats JPEG, PNG.
- Click "Cosmetics → Supported file formats JPEG, PNG." -> /ocm/org-management?tab=context-settings
- Group "Tenant Knowledge" reveals: Edit
- Click "Tenant Knowledge → Edit" -> /ocm/org-management?tab=context-settings
- Leads to: 

## /ocm/org-management?tab=widget-management
- Reached via: Hub → click card "Organization Management" → click "Widget Management"
- Title: OCM - Organization Client Management UI
- Tabs: Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, Refresh, Create Widget
- Inputs: Search Widgets [text]; Show Inactive List [checkbox]
- Dialog via "Create Widget": (untitled); fields: Widget Name [text]; Search EC [text]; Open [text]; buttons: Cancel, Next
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/ExportConfigManagement/v3.0/export-configs -> 200; GET /op1/cmx/WidgetManagement/v3.0/widget -> 200
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Group "Widget Management" reveals: (nothing new)
- Click "Section Management" -> /ocm/org-management?tab=section-management
- Click "Query Configuration" -> /ocm/org-management?tab=query-configuration
- Click "Global Autocopy" -> /ocm/org-management?tab=global-autocopy
- Leads to: 

## /ocm/org-management?tab=section-management
- Reached via: Hub → click card "Organization Management" → click "Section Management"
- Title: OCM - Organization Client Management UI
- Tabs: Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, Create Section
- Inputs: Search Sections [text]
- Dialog via "Create Section": (untitled); fields: Enter Display Name [text]; Open [text]; Enter Section sequence [number]; buttons: Cancel, Save
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/SectionManagement/v3.0/app-sections -> 200
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Widget Management" -> /ocm/org-management?tab=inc-collections
- Group "Section Management" reveals: (nothing new)
- Click "Query Configuration" -> /ocm/org-management?tab=query-configuration
- Click "Incentive Collections" -> /ocm/org-management?tab=inc-collections
- Click "Global Autocopy" -> /ocm/org-management?tab=global-autocopy
- Leads to: 

## /ocm/org-management?tab=query-configuration
- Reached via: Hub → click card "Organization Management" → click "Query Configuration"
- Title: OCM - Organization Client Management UI
- Tabs: Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, inc tracker query, sales related query, qrestrict_-2_to_10, exception, Sales, drl_india, Mumbai, London, NOVARA
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, Clear, inc tracker query, sales related query, qrestrict_-2_to_10, exception, New Category, Publish, Sales, drl_india, Mumbai, London, NOVARA, Resolver Groups
- Inputs: Search [text]; ? [checkbox]; ? [checkbox]
- Table columns: , Employee ID, Employee Name, Role
- Dialog via "New Category": Create Query Category; fields: ? [text]; Enable Notifications for Resolvers [checkbox]; ? [checkbox]; buttons: Create
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/BUManagerManagement/v3.0/bu-managers/details -> 200; GET /op1/cmx/QMSCategoryManagement/v3.0/categories -> 200; GET /op1/cmx/QMSCategoryManagement/v3.0/category -> 200; GET /op1/cmx/GroupManagement/v3.0/groups -> 200; GET /op1/cmx/BUManagement/v3.0/business-units -> 200; GET /op1/cmx/QMSCategoryManagement/v3.0/attach/groups -> 200
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Widget Management" -> /ocm/org-management?tab=widget-management
- Click "Section Management" -> /ocm/org-management?tab=section-management
- Click "Incentive Collections" -> /ocm/org-management?tab=inc-collections
- Click "Global Autocopy" -> /ocm/org-management?tab=global-autocopy
- Group "inc tracker query" reveals: (nothing new)
- Group "exception" reveals: (nothing new)
- Group "Sales" reveals: (nothing new)
- Group "drl_india" reveals: (nothing new)
- Group "NOVARA" reveals: (nothing new)
- Leads to: 

## /ocm/org-management?tab=inc-collections
- Reached via: Hub → click card "Organization Management" → click "Incentive Collections"
- Title: OCM - Organization Client Management UI
- Tabs: Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, New Collection, First page, Previous page, Next page, Last page
- Inputs: Open [text]; Open [text]
- Table columns: Collection, Business Units, Plan Scheme Builder, Scheme Execution, Simulator, Payout Management, Incentive Explorer, Incentive Tracker, Next & Max Slab, 
- Dialog via "New Collection": Create New Collection; fields: Enter Collection Name [text]; Plan Scheme Builder [checkbox]; Scheme Execution [checkbox]; Simulator [checkbox]; Payout Management [checkbox]; Incentive Explorer [checkbox]; Incentive Tracker [checkbox]; All [checkbox]; Sales [checkbox]; drl_india [checkbox]; Mumbai [checkbox]; London [checkbox]; NOVARA [checkbox]; buttons: Save
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/OrgManagement/v3.0/org-flags' from origin 'https://admin.omega.kennectapi.com' has been bl | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee
- Click "Widget Management" -> /ocm/admin-resources
- Click "Section Management" -> /ocm/ec-management
- Click "Incentive Collections" -> /ocm/org-management?tab=widget-management
- Click "Global Autocopy" -> /ocm/org-management?tab=query-configuration
- Open "Regular Incentives" (inline): tabs: Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy; table columns: Collection, Business Units, Plan Scheme Builder, Scheme Execution, Simulator, Payout Management, Incentive Explorer, Incentive Tracker, Next & Max Slab; fields: Open [text]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, New Collection
- Open "Test Multi Inc" (inline): tabs: Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy; table columns: Collection, Business Units, Plan Scheme Builder, Scheme Execution, Simulator, Payout Management, Incentive Explorer, Incentive Tracker, Next & Max Slab; fields: Open [text]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, New Collection
- Open "PSB Test" (inline): tabs: Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy; table columns: Collection, Business Units, Plan Scheme Builder, Scheme Execution, Simulator, Payout Management, Incentive Explorer, Incentive Tracker, Next & Max Slab; fields: Open [text]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, New Collection
- Open "new schemes" (inline): tabs: Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy; table columns: Collection, Business Units, Plan Scheme Builder, Scheme Execution, Simulator, Payout Management, Incentive Explorer, Incentive Tracker, Next & Max Slab; fields: Open [text]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, New Collection
- Open "Brand Incentives" (inline): tabs: Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy; table columns: Collection, Business Units, Plan Scheme Builder, Scheme Execution, Simulator, Payout Management, Incentive Explorer, Incentive Tracker, Next & Max Slab; fields: Open [text]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, New Collection
- Leads to: 

## /ocm/org-management?tab=global-autocopy
- Reached via: Hub → click card "Organization Management" → click "Global Autocopy"
- Title: OCM - Organization Client Management UI
- Tabs: Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Context Settings, Widget Management, Section Management, Query Configuration, Incentive Collections, Global Autocopy, Edit Settings, Open
- Inputs: Enable Autocopy [checkbox]; Open [text]; Open [text]; Open [text]; ? [text]
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/global-autocopy-settings -> 200
- Click "Widget Management" -> /ocm/org-management?tab=widget-management
- Group "Section Management" reveals: (nothing new)
- Click "Query Configuration" -> /ocm/org-management?tab=query-configuration
- Click "Incentive Collections" -> /ocm/org-management?tab=inc-collections
- Group "Global Autocopy" reveals: (nothing new)
- Leads to: 

## /ocm/bu-management
- Reached via: Hub → click card "Organization Management" → click "Business Unit Management"
- Title: OCM - Organization Client Management UI
- Tabs: BU List, Managers
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, BU List, Managers, Filter, Create BU, Active
- Inputs: Search [text]
- Dialog via "Create BU": Create New Business Unit; fields: Enter Display Name [text]; Enter ID [text]; ? [text]; International(Default) [radio]; Indian [radio]; Open [text]; Open [text]; Open [text]; Enter Description [textarea]; ? [textarea]; buttons: Set Default, Clear Config, Save
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/BUManagement/v3.0/business-units -> 200; GET /op1/cmx/BUManagerManagement/v3.0/bu-managers/details -> 200
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Widget Management" -> /ocm/org-management?tab=widget-management
- Click "Section Management" -> /ocm/org-management?tab=section-management
- Click "Query Configuration" -> /ocm/org-management?tab=query-configuration
- Click "Incentive Collections" -> /ocm/org-management?tab=context-settings
- Click "Global Autocopy" -> /ocm/org-management?tab=global-autocopy
- Click "Base Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Cosmetics" -> /ocm/org-management?tab=context-settings
- Click "Tenant Knowledge" -> /ocm/org-management?tab=context-settings
- Leads to: 

## /ocm/position-management
- Reached via: Hub → click card "Organization Management" → click "Position Management"
- Title: OCM - Organization Client Management UI
- Tabs: Setup, Position List, Organization Tree, Logs, core series Core Series, s1
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Setup, Position List, Organization Tree, Logs, core series Core Series, s1, Filter, New Position, View Employees, First page, Previous page, Next page, Last page
- Inputs: Search Positions [text]; Open [text]; Open [text]
- Table columns: Position ID, Compartment, Business Unit, Position Boss, Position Validity Start, Position Validity End, Employees, Position Name, DIV_CODE PAT, HQ_CODE PAT, STATE PAT, ZONE PAT, POSITION_TYPE PAT, SUB_TEAM PAT, , 
- Dialog via "Filter": (untitled); fields: Search [text]; November-2026-2027 [checkbox]; October-2026-2027 [checkbox]; September-2026-2027 [checkbox]; August-2026-2027 [checkbox]; July-2026-2027 [checkbox]; June-2026-2027 [checkbox]; May-2026-2027 [checkbox]; April-2026-2027 [checkbox]; March-2025-2026 [checkbox]; February-2025-2026 [checkbox]; January-2025-2026 [checkbox]; December-2025-2026 [checkbox]; November-2025-2026 [checkbox]; October-2025-2026 [checkbox]; September-2025-2026 [checkbox]; August-2025-2026 [checkbox]; July-2025-2026 [checkbox]; June-2025-2026 [checkbox]; May-2025-2026 [checkbox]; April-2025-2026 [checkbox]; buttons: Compartment, Position Validity Start Date, Position Validity End Date, Position Boss, Business Unit, Position Id, PName, DIV_CODE PAT, HQ_CODE PAT, STATE PAT, ZONE PAT, POSITION_TYPE PAT, SUB_TEAM PAT, Clear All, Apply
- Dialog via "New Position": Create New Position; fields: Select Compartment [text]; Select [text]; Enter Position ID [text]; Enter Position Name [text]; Pick a Date [text]; Pick a Date [text]; Select DIV_CODE [text]; Select HQ_CODE [text]; Select STATE [text]; Select ZONE [text]; Select POSITION_TYPE [text]; Select SUB_TEAM [text]; buttons: Cancel, Save & Next
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/get-tenant-level-context-settings -> 200; GET /op1/cmx/PositionManagement/v3.0/setup/status -> 200; GET /op1/cmx/PrivilegeManagement/v3.0/privilege-by-feature-route -> 200; GET /op1/cmx/PositionManagement/v3.0/fields -> 200; GET /op1/cmx/PositionManagement/v3.0/series/ -> 200; GET /op1/cmx/PositionManagement/v3.0/compartments -> 200; GET /op1/cmx/PatManagement/v3.0/pat-values -> 200; GET /op1/cmx/PositionManagement/v3.0/positions -> 200
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Widget Management" -> /ocm/org-management?tab=widget-management
- Click "Section Management" -> /ocm/org-management?tab=global-autocopy
- Click "Query Configuration" -> /ocm/org-management?tab=context-settings
- Click "Incentive Collections" -> /ocm/org-management?tab=inc-collections
- Click "Global Autocopy" -> /ocm/org-management?tab=global-autocopy
- Click "Base Context Settings" -> /ocm/org-management?tab=context-settings
- Open "MGRID-P19" (inline): tabs: Setup, Position List, Organization Tree, Logs, core series Core Series, s1; table columns: Position ID, Compartment, Business Unit, Position Boss, Position Validity Start, Position Validity End, Employees, Position Name, DIV_CODE PAT, HQ_CODE PAT, STATE PAT, ZONE PAT, POSITION_TYPE PAT, SUB_TEAM PAT; fields: Search Positions [text]; Open [text]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Setup, Position List, Organization Tree, Logs, core series Core Series, s1, Filter, New Position, View Employees, Edit position, Delete position
- Open "MGRID-P43" (inline): tabs: Setup, Position List, Organization Tree, Logs, core series Core Series, s1; table columns: Position ID, Compartment, Business Unit, Position Boss, Position Validity Start, Position Validity End, Employees, Position Name, DIV_CODE PAT, HQ_CODE PAT, STATE PAT, ZONE PAT, POSITION_TYPE PAT, SUB_TEAM PAT; fields: Search Positions [text]; Open [text]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Setup, Position List, Organization Tree, Logs, core series Core Series, s1, Filter, New Position, View Employees, Edit position, Delete position
- Leads to: 

## /ocm/employee-management
- Reached via: Hub → click card "Organization Management" → click "Employee Management"
- Title: OCM - Organization Client Management UI
- Tabs: Setup, Employee List, Logs, Bulk Password Reset
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Setup, Employee List, Logs, Bulk Password Reset, Filter, Bulk password reset, View logs, Download data, Upload employees, New Employee, View Positions, First page, Previous page, Next page, Last page
- Inputs: Search Employees [text]; Open [text]; Open [text]
- Table columns: Status, Employee Id, Employee Name, Username, Email, DOJ - LWD, Manager, Position, STATUS, Currency, , 
- Dialog via "Filter": (untitled); fields: active [checkbox]; inactive [checkbox]; buttons: Employee Status, Date Of Joining, Last Working Day, Employee Name, Employee Id, Username, Email, Manager Id, STATUS, Currency, Clear All, Apply
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/EmployeeManagement/v3.0/fields -> 200; GET /op1/cmx/OrgManagement/v3.0/get-tenant-level-context-settings -> 200; GET /op1/cmx/PrivilegeManagement/v3.0/privilege-by-feature-route -> 200; GET /op1/cmx/EmployeeManagement/v3.0/employees -> 200
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Widget Management" -> /ocm/org-management?tab=section-management
- Click "Section Management" -> /ocm/org-management?tab=section-management
- Click "Query Configuration" -> /ocm/org-management?tab=query-configuration
- Click "Incentive Collections" -> /ocm/org-management?tab=inc-collections
- Click "Global Autocopy" -> /ocm/org-management?tab=context-settings
- Click "Cosmetics" -> /ocm/org-management?tab=context-settings
- Click "Tenant Knowledge" -> /ocm/org-management?tab=context-settings
- Leads to: 

## /ocm/resource-management
- Reached via: Hub → click card "Organization Management" → click "Resource Management"
- Title: OCM - Organization Client Management UI
- Headings: No Versions created :’(
- Tabs: Resource Versions (0), Logs
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Resource, Resource Versions (0), Logs, Version
- Inputs: Search [text]
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/ResourceManagement/v3.0/resources -> 200; GET /op1/cmx/ResourceManagement/v3.0/versions -> 200
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Widget Management" -> /ocm/org-management?tab=widget-management
- Click "Section Management" -> /ocm/org-management?tab=section-management
- Click "Query Configuration" -> /ocm/org-management?tab=query-configuration
- Click "Incentive Collections" -> /ocm/org-management?tab=inc-collections
- Click "Global Autocopy" -> /ocm/org-management?tab=global-autocopy
- Click "Base Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Tenant Knowledge" -> /ocm/org-management?tab=context-settings
- Leads to: 

## /ocm/privilege-management
- Reached via: Hub → click card "Organization Management" → click "Policy Management"
- Title: OCM - Organization Client Management UI
- Tabs: Draft, Published
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Draft, Published, Filter, Create new policy
- Inputs: Search Policy [text]; Open [text]
- Table columns: Policy Name, Date & Time, Validity, Status, Actions
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/BUManagerManagement/v3.0/bu-managers/details -> 200; GET /op1/cmx/PrivilegeManagement/v3.0/feature-list -> 200; GET /op1/cmx/PrivilegeManagement/v3.0/policy-list -> 200; GET /op1/cmx/PrivilegeManagement/v3.0/feature-item-list -> 200
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/BUManagerManagement/v3.0/bu-managers/details' from origin 'https://admin.omega.kennectapi. | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Widget Management" -> /ocm/org-management?tab=inc-collections
- Click "Section Management" -> /ocm/org-management?tab=global-autocopy
- Click "Query Configuration" -> /ocm/org-management?tab=query-configuration
- Click "Incentive Collections" -> /ocm/org-management?tab=inc-collections
- Click "Global Autocopy" -> /ocm/org-management?tab=global-autocopy
- Click "Tenant Knowledge" -> /ocm/org-management?tab=context-settings
- Leads to: 

## /ocm/error-page
- Reached via: Hub → click card "Organization Management" → click "Deliveries Management"
- Title: OCM - Organization Client Management UI
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/OrgManagement/v3.0/org-flags' from origin 'https://admin.omega.kennectapi.com' has been bl | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Widget Management" -> /ocm/admin-resources
- Click "Section Management" -> /ocm/ec-management
- Click "Query Configuration" -> /ocm/org-management?tab=context-settings
- Click "Incentive Collections" -> /ocm/org-management?tab=widget-management
- Click "Global Autocopy" -> /ocm/org-management?tab=section-management
- Click "Base Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Cosmetics" -> /ocm/org-management?tab=inc-collections
- Click "Tenant Knowledge" -> /ocm/org-management?tab=global-autocopy
- Leads to: Go to homepage -> /org-management

## /ocm/admin-resources
- Reached via: Hub → click card "Organization Management" → click "Approval Workflow"
- Title: OCM - Organization Client Management UI
- Tabs: Manage Apps, KBET Services, KBET Channels, Chart Builder, K-Environment
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Manage Apps, KBET Services, KBET Channels, Chart Builder, K-Environment, Clear, All, Active, Inactive, Reload, Create App
- Inputs: Search... [text]
- Dialog via "Create App": Create App; fields: Open [text]; App Name [text]; Reference Name (pref) [text]; buttons: Reload, Cancel, Create
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/OrgManagement/v3.0/org-flags' from origin 'https://admin.omega.kennectapi.com' has been bl | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Group "Widget Management" reveals: Manage Apps, KBET Services, KBET Channels, Chart Builder, K-Environment, All, Active, Inactive, Reload, Create App
- Click "Widget Management → Manage Apps" -> /ocm/admin-resources
- Click "Widget Management → KBET Services" -> /ocm/admin-resources
- Click "Widget Management → KBET Channels" -> /ocm/admin-resources
- Click "Widget Management → Chart Builder" -> /ocm/admin-resources
- Click "Widget Management → All" -> /ocm/admin-resources
- Click "Widget Management → Active" -> /ocm/admin-resources
- Click "Widget Management → Inactive" -> /ocm/admin-resources
- Click "Widget Management → Reload" -> /ocm/admin-resources
- Click "Widget Management → Create App" -> /ocm/admin-resources
- Click "Section Management" -> /ocm/ec-management
- Click "Query Configuration" -> /ocm/org-management?tab=widget-management
- Click "Incentive Collections" -> /ocm/org-management?tab=inc-collections
- Click "Global Autocopy" -> /ocm/org-management?tab=section-management
- Click "Base Context Settings" -> /ocm/org-management?tab=query-configuration
- Click "Cosmetics" -> /ocm/org-management?tab=inc-collections
- Click "Tenant Knowledge" -> /ocm/org-management?tab=context-settings
- Leads to: 

## /ocm/application-management
- Reached via: Hub → click card "Organization Management" → click "Application Management"
- Title: OCM - Organization Client Management UI
- Headings: Sales representative
- Tabs: Incentive Tracker Co..., General Configuratio..., App Feedbacks, Sales representative, Manager
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Incentive Tracker Co..., General Configuratio..., App Feedbacks, Sales representative, Manager, Preview, Save, Dashboard Title, Dashboard Disclaimer, CurrentYearTillDateAmount, PlanOverViewCards, FinancialYearFilter, Tracker Filters, Tab Layout, Parameter Table Fields, Tracker Query Management, Plan Disclaimer, Plan Net Earning, Incentive Type Breakdown, Net Earning Section, Metric Details Section, Criteria Details Section, General Configurations, CycleWise NetEarning Trends, Transient Scheme Columns, Transaction Scheme Configuration, Cycle-wise Performance, Number Formatting and Symbols Override, FY: 2026-2027, Dashboards, Plan, ₹101504.84 FY Total value, ₹101504.84 Mar value, ₹40000.00 FY Total value, ₹40000.00 Q4 value, ₹40000.00 HY 2 value, ₹10000.00 FY Total value
- Inputs: ? [checkbox]; ? [text]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/IncentiveTracker/v3.0/get-incentive-cycle-wise-performance -> 200; GET /op1/cmx/IncentiveTracker/v3.0/get-incentive-data-cycle-wise -> 200; GET /op1/cmx/OrgManagement/v3.0/inc-tracker-config -> 200; GET /op1/cmx/IncentiveTracker/v3.0/collections-list -> 200; GET /op1/cmx/IncentiveTracker/v3.0/incentive-tracker-config -> 200; GET /op1/cmx/IncentiveTracker/v3.0/templates -> 200; GET /op1/cmx/IncentiveTracker/v3.0/get-locale-config -> 200; GET /op1/cmx/IncentiveTracker/v3.0/template -> 200
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Widget Management" -> /ocm/org-management?tab=widget-management
- Click "Section Management" -> /ocm/org-management?tab=global-autocopy
- Click "Query Configuration" -> /ocm/org-management?tab=context-settings
- Click "Incentive Collections" -> /ocm/org-management?tab=inc-collections
- Click "Global Autocopy" -> /ocm/org-management?tab=global-autocopy
- Click "Base Context Settings" -> /ocm/org-management?tab=context-settings
- Leads to: 

## /ocm/notification-configuration
- Reached via: Hub → click card "Organization Management" → click "Notification Configuration"
- Title: OCM - Organization Client Management UI
- Headings: Dataset Manager — Upload
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, AM, PM, Add Receivers, Add Group Business Units, Apply to All, Save Configuration
- Inputs: ? [checkbox]; Open [text]; Open [text]; Notify Self [checkbox]; ? [radio]; ? [radio]; ? [radio]; ? [radio]; ? [radio]; ? [radio]; ? [radio]; ? [radio]; ? [radio]
- Table columns: Status, Instant, Batch email, Off
- Dialog via "Add Receivers": (untitled); fields: Search ORG Admins [text]; buttons: ORG Admins, BU Managers, Employees, Cancel, Save
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/OrgManagement/v3.0/org-flags' from origin 'https://admin.omega.kennectapi.com' has been bl | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Widget Management" -> /ocm/org-management?tab=widget-management
- Click "Section Management" -> /ocm/org-management?tab=section-management
- Click "Query Configuration" -> /ocm/org-management?tab=context-settings
- Click "Incentive Collections" -> /ocm/org-management?tab=widget-management
- Click "Global Autocopy" -> /ocm/org-management?tab=section-management
- Click "Base Context Settings" -> /ocm/org-management?tab=query-configuration
- Click "Cosmetics" -> /ocm/org-management?tab=context-settings
- Click "Tenant Knowledge" -> /ocm/org-management?tab=global-autocopy
- Open "Failure" (inline): headings: Dataset Manager — Upload; table columns: Status, Instant, Batch email, Off; fields: ? [checkbox]; Open [text]; Notify Self [checkbox]; ? [radio]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, AM, PM, Add Receivers, Add Group Business Units, Apply to All, Save Configuration
- Open "Warning" (inline): headings: Dataset Manager — Upload; table columns: Status, Instant, Batch email, Off; fields: ? [checkbox]; Open [text]; Notify Self [checkbox]; ? [radio]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, AM, PM, Add Receivers, Add Group Business Units, Apply to All, Save Configuration
- Open "Success" (inline): headings: Dataset Manager — Upload; table columns: Status, Instant, Batch email, Off; fields: ? [checkbox]; Open [text]; Notify Self [checkbox]; ? [radio]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, AM, PM, Add Receivers, Add Group Business Units, Apply to All, Save Configuration
- Leads to: 

## /ocm/ec-management
- Reached via: Hub → click card "Organization Management" → click "EC Management"
- Title: OCM - Organization Client Management UI
- Buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Clear, Create EC, Deps, Edit
- Inputs: Search by name or data model [text]
- Dialog via "Create EC": Create Export Config; fields: Unique name for new configuration [text]; ? [text]; Display name [text]; Creator note for new configuration [text]; on System Incentive Schemes [radio]; on Journey Process Logs [radio]; Big EC (Javascript Export Config) [checkbox]; buttons: Cancel, Create
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/ExportConfigManagement/v3.0/export-configs -> 200; GET /op1/cmx/ExportConfigManagement/v3.0/data-models -> 200
- Console errors: TypeError: Cannot convert object to primitive value
- Click "Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Widget Management" -> /ocm/org-management?tab=widget-management
- Click "Section Management" -> /ocm/org-management?tab=global-autocopy
- Click "Query Configuration" -> /ocm/org-management?tab=context-settings
- Click "Incentive Collections" -> /ocm/org-management?tab=inc-collections
- Click "Global Autocopy" -> /ocm/org-management?tab=global-autocopy
- Click "Base Context Settings" -> /ocm/org-management?tab=context-settings
- Click "Cosmetics" -> /ocm/org-management?tab=context-settings
- Open "tracker ec" (inline): fields: Search by name or data model [text]; JSON [radio]; JS [radio]; Editor content;Press Alt+F1 for Accessibility Options. [textarea]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Create EC, Deps, Edit, 13, Save, Parameters 0, Output Fields 0, Pre Processor, Post Processor; dialog: (untitled)
- Open "qms_ec_data" (inline): fields: Search by name or data model [text]; JSON [radio]; JS [radio]; Editor content;Press Alt+F1 for Accessibility Options. [textarea]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Create EC, Deps, Edit, 13, Save; dialog: (untitled)
- Open "text_display_inc_tracker_query_mgmt" (inline): fields: Search by name or data model [text]; JSON [radio]; JS [radio]; Editor content;Press Alt+F1 for Accessibility Options. [textarea]; buttons: Expand navigation, Search screens… (e.g. KPI, payouts, employees) Alt+K, MS, Create EC, Deps, Edit, 13, Save; dialog: (untitled)
- Leads to: 

## /org-management
- Reached via: Hub → click card "Organization Management" → click "Deliveries Management" → follow link "Go to homepage"
- Title: Portal Hub
- Headings: 404
- API calls (this page): GET /api/e -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200
- Leads to: GO HOME -> /login

## /hub
- Reached via: Hub
- Title: Portal Hub
- Buttons: MS
- Inputs: Search [text]
- data-testid: app-bar-user-btn, gs-inline, gs-panel, gs-input, gs-chips, gs-chip-all, gs-chip-OCM_UI, gs-chip-DSM_UI, gs-chip-PORTAL_UI, gs-footer, gs-group, gs-result, gs-portal, gs-new-tab, gs-breadcrumb
- API calls (this page): GET /api/e -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200
- Leads to: 

# Section: Incentive Management

Shared API calls (made on most pages of this section, e.g. app shell): GET /dsm/api/e -> 200

## /dsm
- Reached via: Hub → click card "Incentive Management"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Buttons: Expand sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Manage/View Datasets, Manage Connectors, Data Process Management, Legacy Attribution Pipelines, Attribution Pipelines, Manage/Build KPIs, Manage Incentive Plans, Calculate Incentives, Analytics Process Management, Report Gallery, Manage Payouts, Resolve Queries, Manage Support Tickets
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/OrgManagement/v3.0/org-flags' from origin 'https://admin.omega.kennectapi.com' has been bl
- Group "Explore" reveals: (nothing new)
- Group "Data Management" reveals: Dataset Management, Connectors
- Click "Data Management → Dataset Management" -> /dsm/dsm
- Click "Data Management → Connectors" -> /dsm/connectors (Connectors)
- Group "Incentive Setup" reveals: CMF (Legacy), CMF - Attribution Pipeline, KPI Builder, Incentive Plans
- Click "Incentive Setup → CMF (Legacy)" -> /dsm/cmf
- Click "Incentive Setup → CMF - Attribution Pipeline" -> /dsm/cmf-pipeline
- Click "Incentive Setup → KPI Builder" -> /dsm/kpi/basic
- Click "Incentive Setup → Incentive Plans" -> /dsm/psb
- Group "Run & Calculate" reveals: Incentive Calculations
- Click "Run & Calculate → Incentive Calculations" -> /dsm/incentive-calculation
- Group "Analytics" reveals: (nothing new)
- Group "Payout" reveals: Payouts
- Click "Payout → Payouts" -> /dsm/payout/advice-management
- Group "Employee Experience" reveals: (nothing new)
- Click "Queries" -> /dsm/engagement
- Click "Support Tickets" -> /dsm/qms
- Leads to:  -> /dsm/

## /dsm/dsm
- Reached via: Hub → click card "Incentive Management" → click "Data Management" → click "Dataset Management"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: All Catalogs, Update Tracker
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, All Catalogs, Update Tracker, Clear, Journey Management, Create New Catalog
- Inputs: Search Catalogs [text]; ? [checkbox]; Open [text]
- Dialog via "Create New Catalog": Create Catalog; fields: Catalog Name [text]; Catalog Description... [textarea]; buttons: Save Catalog
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/OrgManagement/v3.0/org-flags' from origin 'https://admin.omega.kennectapi.com' has been bl | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi
- Group "Dataset Management" reveals: (nothing new)
- Click "Connectors" -> /dsm/connectors (Connectors)
- Click "Data Process Management" -> /dsm/journey-process-management?tab=dwProcessList
- Click "Analytics Process Management" -> /dsm/analytics
- Group "All Catalogs" reveals: (nothing new)
- Group "Update Tracker" reveals: (nothing new)
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Incentive Calculations -> /dsm/incentive-calculation; Report Gallery -> /dsm/report-gallery; Payouts -> /dsm/payout/advice-management; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/connectors
- Reached via: Hub → click card "Incentive Management" → click "Data Management" → click "Connectors"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Headings: Connectors
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, + New connector, All8, Published8, Draft0, Needs attention0, AZ Local Azure test Azure Blob Storage · Tested 12 Nov 2026 Published Healthy La, S3 Local S3 test Amazon S3 · Tested 17 Nov 2026 Published Healthy Last checked 1, MAIL Local Email test Email inbox · Tested 12 Nov 2026 Published Healthy Last ch, GCS Local GCS test Google Cloud Storage · Tested 17 Nov 2026 Published Healthy L, SFTP Local SFTP test SFTP server · Tested 23 Nov 2026 Published Healthy Last che, FTP Local FTP test FTP server · Tested 12 Nov 2026 Published Healthy Last checke, SQL Local SQL test SQL Server database · Tested 12 Nov 2026 Published Healthy La, MDB Local Mongo test MongoDB · Tested 12 Nov 2026 Published Healthy Last checked
- Inputs: Search connectors [search]
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/BUManagement/v3.0/business-units -> 200; GET /op1/emx/Connectors/v3.0/connectors -> 200
- Click "User Engagement" -> /dsm/engagement
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/cmf
- Reached via: Hub → click card "Incentive Management" → click "Incentive Setup" → click "CMF (Legacy)"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: CMF List
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, CMF List, Group By, View All Logs, CIQC Migration Status, Create CMF, First page, Previous page, Next page, Last page
- Inputs: Search CMF [text]; Open [text]; Open [text]
- Table columns: Display Name, Unique Ref name, Source, CIQC, Main Cycle type, Business Units, 
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/OrgManagement/v3.0/org-flags' from origin 'https://admin.omega.kennectapi.com' has been bl | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee
- Group "CMF (Legacy)" reveals: (nothing new)
- Click "CMF - Attribution Pipeline" -> /dsm/cmf-pipeline
- Click "KPI Builder" -> /dsm/kpi/basic
- Click "Incentive Plans" -> /dsm/psb
- Click "CMF List" -> /dsm/qms
- Open "zz cmfkp28 mixed type test" (inline): tabs: CMF List; table columns: Display Name, Unique Ref name, Source, CIQC, Main Cycle type, Business Units; fields: Search CMF [text]; ? [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, CMF List, Group By, View All Logs, CIQC Migration Status, Create CMF
- Open "cmf long text test 2026 june twenty four mumbai kennect plat" (inline): tabs: CMF List; table columns: Display Name, Unique Ref name, Source, CIQC, Main Cycle type, Business Units; fields: Search CMF [text]; ? [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, CMF List, Group By, View All Logs, CIQC Migration Status, Create CMF
- Open "Stockist wise Emp wise details 2026" (inline): tabs: CMF List; table columns: Display Name, Unique Ref name, Source, CIQC, Main Cycle type, Business Units; fields: Search CMF [text]; ? [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, CMF List, Group By, View All Logs, CIQC Migration Status, Create CMF
- Open "Stockist wise Emp wise detailscopy234" (inline): tabs: CMF List; table columns: Display Name, Unique Ref name, Source, CIQC, Main Cycle type, Business Units; fields: Search CMF [text]; ? [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, CMF List, Group By, View All Logs, CIQC Migration Status, Create CMF
- Open "Search and Filter Test" (inline): tabs: CMF List; table columns: Display Name, Unique Ref name, Source, CIQC, Main Cycle type, Business Units; fields: Search CMF [text]; ? [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, CMF List, Group By, View All Logs, CIQC Migration Status, Create CMF
- Open "NEW CMF WITH VARIANT" (inline): tabs: CMF List; table columns: Display Name, Unique Ref name, Source, CIQC, Main Cycle type, Business Units; fields: Search CMF [text]; ? [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, CMF List, Group By, View All Logs, CIQC Migration Status, Create CMF
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Incentive Calculations -> /dsm/incentive-calculation; Report Gallery -> /dsm/report-gallery; Payouts -> /dsm/payout/advice-management; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/cmf-pipeline
- Reached via: Hub → click card "Incentive Management" → click "Incentive Setup" → click "CMF - Attribution Pipeline"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: Attribution, History Logs, Ongoing Logs
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Attribution, History Logs, Ongoing Logs, 1, Create, Open
- Inputs: Search [text]; ? [text]
- Table columns: Name, Status, Sources, Output, Main Cycle Type, Business Units, Created By, Last updated By, Last Run On, 
- Dialog via "Create": (untitled); fields: e.g. Primary Sales Attribution [text]; Name [text]; Describe what this pipeline does... [textarea]; Select business units... [text]; buttons: Next
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/CmfV3Management/v3.0/cmf-list?pageNumber=1&pageSize=10' from origin 'https://admin.omega.k | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/BUManagement/v3.0/business-units' from origin 'https://admin.omega.kennectapi.com' has bee | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be
- Group "Attribution" reveals: (nothing new)
- Group "History Logs" reveals: Refresh, Re-run Attribution pipeline test 2
- Click "History Logs → Refresh" -> /dsm/cmf-pipeline
- Click "History Logs → Re-run Attribution pipeline test 2" -> /dsm/ticketing
- Group "Ongoing Logs" reveals: (nothing new)
- Open "No attribution pipelines found" (inline): tabs: Attribution, History Logs, Ongoing Logs; table columns: Name, Status, Sources, Output, Main Cycle Type, Business Units, Created By, Last updated By, Last Run On; fields: Search [text]; ? [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Attribution, History Logs, Ongoing Logs, 1, Create, Open
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Incentive Calculations -> /dsm/incentive-calculation; Report Gallery -> /dsm/report-gallery; Payouts -> /dsm/payout/advice-management; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/kpi/basic
- Reached via: Hub → click card "Incentive Management" → click "Incentive Setup" → click "KPI Builder"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: KPI List, KPI Global Settings, Basic, Advanced
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, KPI List, KPI Global Settings, Basic, Advanced, Filter, Create KPI, View, First page, Previous page, Next page, Last page
- Inputs: Search KPI [text]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; Open [text]; Open [text]
- Table columns: , Display Name, CIQC Dataset, Output Type, Tagged BU, Main Cycle type, Status, 
- Dialog via "Filter": (untitled); fields: Published [radio]; Draft [radio]; Unpublished Changes [radio]; buttons: Reset, Apply
- Dialog via "Create KPI": Create KPI; fields: Display Name [text]; Unique Ref Name [text]; Search & Select CIQC [text]; Select BU [text]; Open [text]; Multi o/p KPI [checkbox]; buttons: + Add, Reset, Save
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/BUManagement/v3.0/business-units -> 200; GET /op1/cmx/KPIManagement/v3.0/kpi-list -> 200
- Click "Scenario Modeling" -> /dsm/scenario-modeling
- Group "KPI List" reveals: (nothing new)
- Group "KPI Global Settings" reveals: Open, Help, Details, Add Variant, Output number format and rounding, Show Advanced, Add Extra Field, Discard, Save Changes, Got It
- Click "KPI Global Settings → Got It" -> /dsm/kpi/basic
- Group "Basic" reveals: (nothing new)
- Click "Advanced" -> /dsm/kpi/advanced
- Open "COPY OF POSITION WISE PRODUCT WISE ACH COPY_OF_POSITION_WISE" (inline): tabs: KPI List, KPI Global Settings, Basic, Advanced; table columns: Display Name, CIQC Dataset, Output Type, Tagged BU, Main Cycle type, Status; fields: Search KPI [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, KPI List, KPI Global Settings, Basic, Advanced, Filter, Create KPI, View
- Open "uniqueCmfKpi uniquecmfkpi" (inline): tabs: KPI List, KPI Global Settings, Basic, Advanced; table columns: Display Name, CIQC Dataset, Output Type, Tagged BU, Main Cycle type, Status; fields: Search KPI [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, KPI List, KPI Global Settings, Basic, Advanced, Filter, Create KPI, View
- Open "new kpi for data new_kpi_for_data" (inline): tabs: KPI List, KPI Global Settings, Basic, Advanced; table columns: Display Name, CIQC Dataset, Output Type, Tagged BU, Main Cycle type, Status; fields: Search KPI [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, KPI List, KPI Global Settings, Basic, Advanced, Filter, Create KPI, View
- Open "NOT BU WISE POSITION WISE PRODUCT WISE ACH NOT_BU_WISE_POSIT" (inline): tabs: KPI List, KPI Global Settings, Basic, Advanced; table columns: Display Name, CIQC Dataset, Output Type, Tagged BU, Main Cycle type, Status; fields: Search KPI [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, KPI List, KPI Global Settings, Basic, Advanced, Filter, Create KPI, View
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/psb
- Reached via: Hub → click card "Incentive Management" → click "Incentive Setup" → click "Incentive Plans"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: Regular Incentives, Test Multi Inc, PSB Test, Test Newwwwwwwwww, Test New Coll, Test Inc Collection New, New Schemes, Brand Incentives
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Regular Incentives, Test Multi Inc, PSB Test, Test Newwwwwwwwww, Test New Coll, Test Inc Collection New, New Schemes, Brand Incentives, mQuote, Migrate Collections, Create Schemeset, View, Previous page, 1, 2, 3, 4, 5, 6, 7, 8, Next page
- Inputs: Search [text]; ? [checkbox]
- Dialog via "Create Schemeset": Create Scheme Set; fields: Enter Display Name [text]; Select Collection [text]; Open [text]; ? [checkbox]; buttons: Cancel, Save
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/IncCollectionsMgmt/v3.0/inc-collections -> 200; GET /op1/cmx/Common/v3.0/get-company-config -> 200; POST /op1/cmx/PSBManagement/v3.0/scheme-elements -> 200; GET /op1/cmx/Common/v3.0/tenant-privilages -> 200
- Group "Regular Incentives" reveals: (nothing new)
- Group "Test Multi Inc" reveals: (nothing new)
- Group "PSB Test" reveals: (nothing new)
- Group "Test Newwwwwwwwww" reveals: (nothing new)
- Group "Test Inc Collection New" reveals: (nothing new)
- Group "New Schemes" reveals: (nothing new)
- Group "Brand Incentives" reveals: (nothing new)
- Group "2" reveals: (nothing new)
- Group "3" reveals: (nothing new)
- Group "4" reveals: (nothing new)
- Group "5" reveals: (nothing new)
- Group "7" reveals: (nothing new)
- Group "8" reveals: (nothing new)
- Group "Next page" reveals: (nothing new)
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/incentive-calculation
- Reached via: Hub → click card "Incentive Management" → click "Run & Calculate" → click "Incentive Calculations"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: Processes History, Scheduled Processes, Running Processes
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Processes History, Scheduled Processes, Running Processes, Create, View, First page, Previous page, Next page, Last page
- Inputs: Open [text]; Open [text]
- Table columns: Time Taken, Started At, Display name, Type, Cycle, BU, Runtime Period, Rows Added, Rows Deleted, Started By, Status, 
- Dialog via "Create": (untitled); fields: Open [text]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; ? [checkbox]; buttons: Next
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/IncCollectionsMgmt/v3.0/inc-collections -> 200; GET /op1/cmx/SequencerManagement/v3.0/history-logs -> 200
- Group "Incentive Calculations" reveals: (nothing new)
- Group "Processes History" reveals: (nothing new)
- Group "Scheduled Processes" reveals: (nothing new)
- Group "Running Processes" reveals: (nothing new)
- Open "20s" (inline): tabs: Processes History, Scheduled Processes, Running Processes; table columns: Time Taken, Started At, Display name, Type, Cycle, BU, Runtime Period, Rows Added, Rows Deleted, Started By, Status; fields: Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Processes History, Scheduled Processes, Running Processes, Create, View
- Open "19s" (inline): tabs: Processes History, Scheduled Processes, Running Processes; table columns: Time Taken, Started At, Display name, Type, Cycle, BU, Runtime Period, Rows Added, Rows Deleted, Started By, Status; fields: Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Processes History, Scheduled Processes, Running Processes, Create, View
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/payout/advice-management
- Reached via: Hub → click card "Incentive Management" → click "Payout" → click "Payouts"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Generate new advice
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/OrgManagement/v3.0/org-flags' from origin 'https://admin.omega.kennectapi.com' has been bl | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b
- Group "Payouts" reveals: (nothing new)
- Click "Advice Management" -> /dsm/qms
- Click "Payout Generation" -> /dsm/ticketing
- Click "Ledger" -> /dsm/payout/ledger-management/final-payable-advice
- Click "Payout Logs" -> /dsm/payout/payout-logs
- Click "Advice Settings" -> /dsm/payout/advice-settings
- Open "month + quat I9116686" (inline): tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings; table columns: Advice Name & ID, Incentive Period, Created On, Updated On, Last Relocked On, Business Units, Incentive Collection, Advice Status, Payout Status; fields: Search Advice [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Compile Final Payables, Lock Incentive & Generate Advice
- Open "FEB 2026 SCHEMES u8055381" (inline): tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings; table columns: Advice Name & ID, Incentive Period, Created On, Updated On, Last Relocked On, Business Units, Incentive Collection, Advice Status, Payout Status; fields: Search Advice [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Compile Final Payables, Lock Incentive & Generate Advice
- Open "new r0797110" (inline): tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings; table columns: Advice Name & ID, Incentive Period, Created On, Updated On, Last Relocked On, Business Units, Incentive Collection, Advice Status, Payout Status; fields: Search Advice [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Compile Final Payables, Lock Incentive & Generate Advice
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Incentive Calculations -> /dsm/incentive-calculation; Report Gallery -> /dsm/report-gallery; Payouts -> /dsm/payout/advice-management; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing; Advice Management -> /dsm/payout/advice-management; Payout Generation -> /dsm/payout/payout-generation; Ledger -> /dsm/payout/ledger-management/final-payable-advice; Payout Logs -> /dsm/payout/payout-logs; Advice Settings -> /dsm/payout/advice-settings

## /dsm/engagement
- Reached via: Hub → click card "Incentive Management" → click "Queries"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Download User wise Report, DIV_CODE, HQ_CODE, STATE, ZONE, POSITION_TYPE, SUB_TEAM
- Inputs: Open [text]
- Table columns: BUSINESS UNIT, ENGAGED USERS, TOTAL USERS, ENGAGEMENT %, ACTIONS, SESSIONS / USER / DAY, ACTIONS / USER / DAY, 
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/EngagementReports/v3.0/bu-options -> 200; GET /op1/cmx/EngagementReports/v3.0/engagement-dashboard -> 200; GET /op1/cmx/EngagementReports/v3.0/pat-breakdown -> 200; GET /op1/cmx/EngagementReports/v3.0/app-pref-breakdown -> 200; GET /op1/cmx/EngagementReports/v3.0/bu-breakdown -> 200
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/EngagementReports/v3.0/pat-breakdown?fromDate=2026-10-31&toDate=2026-11-30' from origin 'h | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee
- Click "Incentive Acknowledgment" -> /dsm/incentive-acknowledgment
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/qms
- Reached via: Hub → click card "Incentive Management" → click "Support Tickets"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: For your Action, Pending At Manager, Sales, drl_india, Mumbai, London, NOVARA
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, For your Action, Pending At Manager, QMS AI Analytics Dashboard, Dashboard, Sales, drl_india, Mumbai, London, NOVARA, Clear, Close Query, Transfer Query, View Details, Status History 13:04 14/04/2026
- Inputs: Open [text]; Search [text]; Open [text]
- Table columns: parameters, period, year, netEarnings, target, sales, baseMetric, value
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/bx/QMSManagementV3/v0.1/get-bus -> 200; GET /op1/bx/QMSManagementV3/v0.1/whoami -> 200; GET /op1/bx/QMSManagementAdmin/v0.1/qms-ai/bus -> 200; GET /op1/bx/QMSManagementV3/v0.1/analytics -> 200; GET /op1/bx/QMSManagementV3/v0.1/filters -> 200; GET /op1/bx/QMSManagementV3/v0.1/for-me-queries -> 200; GET /op1/cmx/DataManagement/v3.0/incentive-kpi-extra-config -> 200; GET /op1/bx/QMSManagementV3/v0.1/qms-closing-query-config -> 200; GET /op1/bx/QMSManagementV3/v0.1/categories -> 200; GET /op1/bx/QMSManagementV3/v0.1/query -> 200; GET /op1/cmx/QMSIncentiveDrill/v3.0/qms-inc-collections -> 200
- Group "For your Action" reveals: (nothing new)
- Group "Pending At Manager" reveals: (nothing new)
- Group "London" reveals: (nothing new)
- Group "NOVARA" reveals: (nothing new)
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/journey-process-management?tab=dwProcessList
- Reached via: Hub → click card "Incentive Management" → click "Data Management" → click "Dataset Management" → click "Data Process Management"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Retry
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/OrgManagement/v3.0/org-flags' from origin 'https://admin.omega.kennectapi.com' has been bl | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi
- Open "No processes found" (inline): tabs: Process List, Process Logs, Tag Manager, Master, Core, Jrn_cmf_formulatest; table columns: Process Name, Schedule, Last Updated, Revisions, Outputs, Last Run, Actions; fields: Search Processes [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Process List, Process Logs, Tag Manager, Master, Core, Jrn_cmf_formulatest
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Incentive Calculations -> /dsm/incentive-calculation; Report Gallery -> /dsm/report-gallery; Payouts -> /dsm/payout/advice-management; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/analytics
- Reached via: Hub → click card "Incentive Management" → click "Data Management" → click "Dataset Management" → follow link "Analytics Process Management"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: Scripts, Running, History Logs
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Scripts, Running, History Logs, Clear, Sync
- Inputs: Search by name [text]; Open [text]
- Table columns: Script Name, Last Updated On, Output File Name, Output Mode, Action
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/AnalyticsManagement/v3.0/get-analytics-list -> 200
- Group "Scripts" reveals: (nothing new)
- Group "Running" reveals: (nothing new)
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/report-gallery
- Reached via: Hub → click card "Incentive Management" → click "Data Management" → click "Dataset Management" → follow link "Report Gallery"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, CREATE NEW REPORT, View Reports
- Inputs: Search [text]
- Dialog via "CREATE NEW REPORT": Create Report; fields: Search & Select Catalog [text]; Search & Select Dataset [text]; buttons: Cancel, Create
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/ReportResource/v3.0/get-reports -> 200; GET /op1/cmx/Explorer/v3.0/report-categories -> 200; GET /op1/cmx/DatasetManagement/v3.0/datasets/catalog -> 200
- Click "Incentive Summary" -> /dsm/incentive-explorer
- Group "Report Gallery" reveals: (nothing new)
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/ticketing
- Reached via: Hub → click card "Incentive Management" → click "Data Management" → click "Dataset Management" → follow link "Support Tickets"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Analytics, New Ticket, Clear, Filters, Refresh
- Inputs: Search by ticket ID, title, or description... [text]; Open [text]
- Dialog via "New Ticket": Create Support Ticket; fields: Title * [text]; Open [text]; Description * [textarea]; Open [text]; Expected Resolution Time * [number]; Open [text]; Billable [checkbox]; Attachments (optional) [file]; buttons: Cancel, Submit Ticket
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/TicketingManagement/v3.0/list -> 200; GET /op1/cmx/TicketingManagement/v3.0/analytics -> 200
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/journey-process-management?tab=dwProcessList
- Reached via: Hub → click card "Incentive Management" → click "Data Management" → click "Dataset Management" → click "Data Process Management"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: Process List, Process Logs, Tag Manager, Master, Core, Jrn_cmf_formulatest
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Process List, Process Logs, Tag Manager, Master, Core, Jrn_cmf_formulatest, Clear
- Inputs: Search Processes [text]; Open [text]
- Table columns: Process Name, Schedule, Last Updated, Revisions, Outputs, Last Run, Actions
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/JourneyManagement/v3.0/process-screen -> 200; POST /op1/cmx/JourneyTagManagement/v3.0/register-master-and-core-tags -> 200; GET /op1/cmx/JourneyTagManagement/v3.0/get-all-journey-tags -> 200; GET /op1/cmx/JourneyManagement/v3.0/get-journeys -> 200
- Group "Process List" reveals: (nothing new)
- Group "Master" reveals: (nothing new)
- Group "Core" reveals: (nothing new)
- Group "Jrn_cmf_formulatest" reveals: 8, Run Process
- Click "Jrn_cmf_formulatest → 8" -> /dsm/journey-process-management?tab=dwProcessList
- Click "Jrn_cmf_formulatest → Run Process" -> /dsm/journey-process-management?tab=dwProcessList
- Open "No processes found" (inline): tabs: Process List, Process Logs, Tag Manager, Master, Core, Jrn_cmf_formulatest; table columns: Process Name, Schedule, Last Updated, Revisions, Outputs, Last Run, Actions; fields: Search Processes [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Process List, Process Logs, Tag Manager, Master, Core, Jrn_cmf_formulatest
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/scenario-modeling
- Reached via: Hub → click card "Incentive Management" → click "Data Management" → click "Connectors" → follow link "Scenario Modeling"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Scenarios, Datasets, Create Scenario
- Inputs: Search Scenario [text]
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/OrgManagement/v3.0/org-flags' from origin 'https://admin.omega.kennectapi.com' has been bl | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Incentive Calculations -> /dsm/incentive-calculation; Report Gallery -> /dsm/report-gallery; Payouts -> /dsm/payout/advice-management; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/incentive-explorer
- Reached via: Hub → click card "Incentive Management" → click "Data Management" → click "Connectors" → follow link "Incentive Summary"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: EMPLOYEE EARNINGS, PLAN SUMMARY, ANALYTICS, DATA QUALITY
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, TOUR, BUSINESS UNIT, SCHEME SET, CATEGORY, SCHEMES, PAYEE ATTRIBUTES, Clear Select FY, Clear e.g. BG423391, APPLY, EMPLOYEE EARNINGS, PLAN SUMMARY, ANALYTICS, DATA QUALITY
- Inputs: Select FY [text]; e.g. BG423391 [text]
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/IncExplorerAi/v3.0/status -> 200; GET /op1/cmx/OrgManagement/v3.0/get-tenant-level-context-settings -> 200; GET /op1/cmx/DataManagement/v3.0/incentive-fy-options -> 200; GET /op1/cmx/DataManagement/v3.0/incentive-kpi-extra-config -> 200; GET /op1/cmx/DataManagement/v3.0/incentive-issue-config -> 200; GET /op1/cmx/IncCollectionsMgmt/v3.0/inc-collections -> 200
- Group "EMPLOYEE EARNINGS" reveals: (nothing new)
- Group "PLAN SUMMARY" reveals: (nothing new)
- Group "ANALYTICS" reveals: (nothing new)
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/incentive-acknowledgment
- Reached via: Hub → click card "Incentive Management" → click "Data Management" → click "Connectors" → follow link "Incentive Acknowledgment"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: BATCHES, TRACKING
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, NEW ACKNOWLEDGMENT REQUEST, BATCHES, TRACKING, Clear FY, Clear Cycles, VIEW RECIPIENTS, DOWNLOAD, RECALL BATCH
- Inputs: FY [text]; Cycles [text]
- Dialog via "NEW ACKNOWLEDGMENT REQUEST": New Acknowledgment Request; fields: Open [text]; Financial Year [text]; Cycles (required) [text]; Open [text]; Open [text]; Open [text]; ? [number]; Note to include with the request (optional) [textarea]; buttons: 1 Scope, 2 Preview, 3 Confirm & Send, PAYEE ATTRIBUTES, IN N DAYS, ON DATE, CANCEL, PREVIEW RECIPIENTS
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/OrgManagement/v3.0/get-tenant-level-context-settings -> 200; GET /op1/cmx/IncAcknowledgment/v3.0/ack-config -> 200; GET /op1/cmx/IncCollectionsMgmt/v3.0/inc-collections -> 200; GET /op1/cmx/DataManagement/v3.0/incentive-fy-options -> 200; GET /op1/cmx/IncAcknowledgment/v3.0/ack-requests -> 200; GET /op1/cmx/IncAcknowledgment/v3.0/ack-request-detail -> 200
- Group "BATCHES" reveals: (nothing new)
- Group "TRACKING" reveals: ACTIVE, ALL, PAYEE ATTRIBUTES, APPLY, First page, Previous page, Next page, Last page
- Click "TRACKING → ACTIVE" -> /dsm/incentive-acknowledgment
- Click "TRACKING → APPLY" -> /dsm/incentive-acknowledgment
- Click "TRACKING → Next page" -> /dsm/incentive-acknowledgment
- Click "TRACKING → Last page" -> /dsm/incentive-acknowledgment
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/kpi/advanced
- Reached via: Hub → click card "Incentive Management" → click "Incentive Setup" → click "KPI Builder" → click "Advanced"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: KPI List, KPI Global Settings, Basic, Advanced
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, KPI List, KPI Global Settings, Basic, Advanced, Filter, Create Adv KPI, First page, Previous page, Next page, Last page
- Inputs: Search Advanced KPI [text]; Open [text]; Open [text]
- Table columns: , Display Name, Input Type, Output Type, Tagged BU, Main Cycle type, Status, 
- Dialog via "Filter": (untitled); fields: Published [radio]; Draft [radio]; Unpublished Changes [radio]; buttons: Reset, Apply
- Dialog via "Create Adv KPI": (untitled); fields: Display Name [text]; Unique Ref Name [text]; Basic KPI [radio]; Scheme [radio]; Select BU [text]; Open [text]; Open [text]; buttons: Next
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/AdvKPIManagement/v3.0/advanced-kpi?pageNumber=1&pageSize=10' from origin 'https://admin.om | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/BUManagement/v3.0/business-units' from origin 'https://admin.omega.kennectapi.com' has bee | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee
- Group "KPI List" reveals: (nothing new)
- Click "KPI Global Settings" -> /dsm/kpi/basic
- Group "Basic" reveals: (nothing new)
- Group "Advanced" reveals: (nothing new)
- Open "SOS WITH NO COMBO sos_with_no_combo" (inline): tabs: KPI List, KPI Global Settings, Basic, Advanced; table columns: Display Name, Input Type, Output Type, Tagged BU, Main Cycle type, Status; fields: Search Advanced KPI [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, KPI List, KPI Global Settings, Basic, Advanced, Filter, Create Adv KPI, View
- Open "TOTAL MONTHLY SCORE total_monthly_score" (inline): tabs: KPI List, KPI Global Settings, Basic, Advanced; table columns: Display Name, Input Type, Output Type, Tagged BU, Main Cycle type, Status; fields: Search Advanced KPI [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, KPI List, KPI Global Settings, Basic, Advanced, Filter, Create Adv KPI, View
- Open "TEST ADV KPI XO test_adv_kpi_xo" (inline): tabs: KPI List, KPI Global Settings, Basic, Advanced; table columns: Display Name, Input Type, Output Type, Tagged BU, Main Cycle type, Status; fields: Search Advanced KPI [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, KPI List, KPI Global Settings, Basic, Advanced, Filter, Create Adv KPI, View
- Open "LEVEL 2 SOS SCHEME FOR Q1 2026 LEVEL_2_SOS_SCHEME_FOR_Q1_202" (inline): tabs: KPI List, KPI Global Settings, Basic, Advanced; table columns: Display Name, Input Type, Output Type, Tagged BU, Main Cycle type, Status; fields: Search Advanced KPI [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, KPI List, KPI Global Settings, Basic, Advanced, Filter, Create Adv KPI, View
- Open "sos test sos_test" (inline): tabs: KPI List, KPI Global Settings, Basic, Advanced; table columns: Display Name, Input Type, Output Type, Tagged BU, Main Cycle type, Status; fields: Search Advanced KPI [text]; ? [checkbox]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, KPI List, KPI Global Settings, Basic, Advanced, Filter, Create Adv KPI, View
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing

## /dsm/payout/payout-generation
- Reached via: Hub → click card "Incentive Management" → click "Payout" → click "Payouts" → follow link "Payout Generation"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Download, Compile Final Payable
- Inputs: Search [text]; Open [text]
- Table columns: Payout Name & ID, Advice Included, Business Units, Unique Employees, Status, Created On, Payment Date, Payout, 
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- Console errors: Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/OrgManagement/v3.0/org-flags' from origin 'https://admin.omega.kennectapi.com' has been bl | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b
- Click "Advice Management" -> /dsm/payout/advice-management
- Click "Payout Generation" -> /dsm/ticketing
- Click "Ledger" -> /dsm/payout/advice-management
- Group "Payout Logs" reveals: (nothing new)
- Click "Advice Settings" -> /dsm/payout/advice-settings
- Open "payout remark test Y2723390" (inline): tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings; table columns: Payout Name & ID, Advice Included, Business Units, Unique Employees, Status, Created On, Payment Date, Payout; fields: Search [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Download, Compile Final Payable
- Open "month + quat payout h5860904" (inline): tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings; table columns: Payout Name & ID, Advice Included, Business Units, Unique Employees, Status, Created On, Payment Date, Payout; fields: Search [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Download, Compile Final Payable
- Open "final pay E1264749" (inline): tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings; table columns: Payout Name & ID, Advice Included, Business Units, Unique Employees, Status, Created On, Payment Date, Payout; fields: Search [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Download, Compile Final Payable
- Open "individual Payout test E3517509" (inline): tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings; table columns: Payout Name & ID, Advice Included, Business Units, Unique Employees, Status, Created On, Payment Date, Payout; fields: Search [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Download, Compile Final Payable
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Incentive Calculations -> /dsm/incentive-calculation; Report Gallery -> /dsm/report-gallery; Payouts -> /dsm/payout/advice-management; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing; Advice Management -> /dsm/payout/advice-management; Payout Generation -> /dsm/payout/payout-generation; Ledger -> /dsm/payout/ledger-management/final-payable-advice; Payout Logs -> /dsm/payout/payout-logs; Advice Settings -> /dsm/payout/advice-settings

## /dsm/payout/ledger-management/final-payable-advice
- Reached via: Hub → click card "Incentive Management" → click "Payout" → click "Payouts" → follow link "Ledger"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Final Payable Advice, Locked Incentive Advice
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Final Payable Advice, Locked Incentive Advice, Clear, Open
- Inputs: Search Employee ID or Name [text]
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/PayoutManagement/v3.0/advice-settings -> 200; GET /op1/cmx/Common/v3.0/get-company-config -> 200; GET /op1/cmx/EmployeeManagement/v3.0/employees -> 200
- Click "Advice Management" -> /dsm/payout/advice-management
- Click "Payout Generation" -> /dsm/payout/payout-logs
- Click "Ledger" -> /dsm/payout/advice-settings
- Click "Payout Logs" -> /dsm/payout/payout-logs
- Click "Advice Settings" -> /dsm/payout/advice-settings
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing; Advice Management -> /dsm/payout/advice-management; Payout Generation -> /dsm/payout/payout-generation; Ledger -> /dsm/payout/ledger-management/final-payable-advice; Payout Logs -> /dsm/payout/payout-logs; Advice Settings -> /dsm/payout/advice-settings;  -> /dsm/payout/ledger-management/final-payable-advice;  -> /dsm/payout/ledger-management/locked-incentive-advice

## /dsm/payout/payout-logs
- Reached via: Hub → click card "Incentive Management" → click "Payout" → click "Payouts" → follow link "Payout Logs"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Advice history, Payout history
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Advice history, Payout history
- Inputs: Search [text]; Open [text]
- Table columns: Advice Name & ID, Incentive Period, Business Units, UserName, Created On, Total Emps, Status, , 
- Dialog via "View Details": (untitled); fields: none; buttons: 
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 401; POST /kx/auth/v3.0/issue-session-token -> 200
- Console errors: Failed to load resource: the server responded with a status of 401 () | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-creator' from origin 'https://admin.omega.kennectapi.com' has bee | Failed to load resource: net::ERR_FAILED | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/is-approver' from origin 'https://admin.omega.kennectapi.com' has be | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/common/v3.0/tenant-privilages' from origin 'https://admin.omega.kennectapi.com' has been b | Access to XMLHttpRequest at 'https://api.omega.kennectapi.com/op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags' from origin 'https://admin.omega.kennectapi
- Click "Advice Management" -> /dsm/payout/advice-management
- Click "Payout Generation" -> /dsm/payout/payout-generation
- Click "Ledger" -> /dsm/payout/advice-management
- Click "Payout Logs" -> /dsm/payout/payout-generation
- Click "Advice Settings" -> /dsm/payout/ledger-management/final-payable-advice
- Group "Advice history" reveals: (nothing new)
- Group "Payout history" reveals: View Details
- Click "Payout history → View Details" -> /dsm/payout/payout-logs
- Open "month + quat I9116686" (inline): tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Advice history, Payout history; table columns: Advice Name & ID, Incentive Period, Business Units, UserName, Created On, Total Emps, Status; fields: Search [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Advice history, Payout history, View Details
- Open "test approval J3657520" (inline): tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Advice history, Payout history; table columns: Advice Name & ID, Incentive Period, Business Units, UserName, Created On, Total Emps, Status; fields: Search [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Advice history, Payout history, View Details
- Open "test for paid date c6126352" (inline): tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Advice history, Payout history; table columns: Advice Name & ID, Incentive Period, Business Units, UserName, Created On, Total Emps, Status; fields: Search [text]; Open [text]; buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Advice history, Payout history, View Details
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Incentive Calculations -> /dsm/incentive-calculation; Report Gallery -> /dsm/report-gallery; Payouts -> /dsm/payout/advice-management; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing; Advice Management -> /dsm/payout/advice-management; Payout Generation -> /dsm/payout/payout-generation; Ledger -> /dsm/payout/ledger-management/final-payable-advice; Payout Logs -> /dsm/payout/payout-logs; Advice Settings -> /dsm/payout/advice-settings

## /dsm/payout/advice-settings
- Reached via: Hub → click card "Incentive Management" → click "Payout" → click "Payouts" → follow link "Advice Settings"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Additional Fields Configuration, Currency Decimal Format, Payout Remarks
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Additional Fields Configuration, Currency Decimal Format, Payout Remarks, Save, Clear PAT Field, Open
- Inputs: ? [text]; ? [text]; ? [checkbox]; PAT Field [text]; Display Text [text]; ? [checkbox]; ? [text]; ? [text]; ? [checkbox]; ? [text]; ? [text]; ? [checkbox]; ? [text]; ? [text]; ? [checkbox]
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 401; POST /kx/auth/v3.0/issue-session-token -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/PositionManagement/v3.0/fields -> 200; GET /op1/cmx/PayoutManagement/v3.0/advice-settings -> 200
- Console errors: Failed to load resource: the server responded with a status of 401 ()
- Click "Advice Management" -> /dsm/payout/advice-management
- Click "Payout Generation" -> /dsm/payout/payout-logs
- Group "Ledger" reveals: (nothing new)
- Click "Payout Logs" -> /dsm/payout/payout-logs
- Group "Advice Settings" reveals: (nothing new)
- Group "Additional Fields Configuration" reveals: (nothing new)
- Group "Currency Decimal Format" reveals: (nothing new)
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing; Advice Management -> /dsm/payout/advice-management; Payout Generation -> /dsm/payout/payout-generation; Ledger -> /dsm/payout/ledger-management/final-payable-advice; Payout Logs -> /dsm/payout/payout-logs; Advice Settings -> /dsm/payout/advice-settings

## /dsm/payout/ledger-management/locked-incentive-advice
- Reached via: Hub → click card "Incentive Management" → click "Payout" → click "Payouts" → follow link "Ledger" → follow link "/dsm/payout/ledger-management/locked-incentive-advice"
- Title: CG INC UI - Composition Ground for Incentive UI V3
- Tabs: Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Final Payable Advice, Locked Incentive Advice
- Buttons: Collapse sidebar, Search screens… (e.g. KPI, payouts, employees) Alt+K, Guide, MS, Advice Management, Payout Generation, Ledger, Payout Logs, Advice Settings, Final Payable Advice, Locked Incentive Advice, Clear, Open
- Inputs: Search Employee ID or Name [text]
- data-testid: gs-bar, gs-bar-pill, app-bar-user-btn
- API calls (this page): GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 401; POST /kx/auth/v3.0/issue-session-token -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-creator -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/is-approver -> 200; GET /op1/cmx/OrgManagement/v3.0/org-flags -> 200; GET /op1/cmx/common/v3.0/tenant-privilages -> 200; GET /op1/cmx/ApprovalWorkflow/v3.0/approval-workflow-flags -> 200; GET /op1/cmx/Common/v3.0/get-company-config -> 200; GET /op1/cmx/EmployeeManagement/v3.0/employees -> 200
- Console errors: Failed to load resource: the server responded with a status of 401 ()
- Click "Advice Management" -> /dsm/payout/advice-management
- Click "Payout Generation" -> /dsm/payout/payout-logs
- Click "Ledger" -> /dsm/payout/ledger-management/final-payable-advice
- Click "Payout Logs" -> /dsm/payout/payout-logs
- Click "Advice Settings" -> /dsm/payout/advice-settings
- Click "Final Payable Advice" -> /dsm/payout/ledger-management/final-payable-advice
- Group "Locked Incentive Advice" reveals: (nothing new)
- Leads to: Explore -> /dsm/; Dataset Management -> /dsm/dsm; Connectors -> /dsm/connectors; Data Process Management -> /dsm/journey-process-management; Analytics Process Management -> /dsm/analytics; CMF (Legacy) -> /dsm/cmf; CMF - Attribution Pipeline -> /dsm/cmf-pipeline; KPI Builder -> /dsm/kpi/basic; Incentive Plans -> /dsm/psb; Scenario Modeling -> /dsm/scenario-modeling; Incentive Calculations -> /dsm/incentive-calculation; Incentive Summary -> /dsm/incentive-explorer; Report Gallery -> /dsm/report-gallery; Incentive Acknowledgment -> /dsm/incentive-acknowledgment; Payouts -> /dsm/payout/advice-management; User Engagement -> /dsm/engagement; Queries -> /dsm/qms; Support Tickets -> /dsm/ticketing; Advice Management -> /dsm/payout/advice-management; Payout Generation -> /dsm/payout/payout-generation; Ledger -> /dsm/payout/ledger-management/final-payable-advice; Payout Logs -> /dsm/payout/payout-logs; Advice Settings -> /dsm/payout/advice-settings;  -> /dsm/payout/ledger-management/final-payable-advice;  -> /dsm/payout/ledger-management/locked-incentive-advice
