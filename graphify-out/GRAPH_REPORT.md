# Graph Report - InternLink  (2026-12-07)

## Corpus Check
- 98 files · ~80,656 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .toml 1, .ico 1)

## Summary
- 797 nodes · 1290 edges · 52 communities (19 shown, 33 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3b6cdbae`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PartnerAgenciesPageComponent
- options
- StudentApplicantsPageComponent
- ContractsMoasPageComponent
- AccountsManagementPageComponent
- DocumentChecklistPageComponent
- FormsTemplatesPageComponent
- package.json
- @angular/core
- ReportsAnalyticsPageComponent
- profile.service.ts
- admin-dashboard/pages/partner-agencies/partner-agencies-page.ts
- supabase.config.ts
- StudentProfilePageComponent
- audit-logs-page.ts
- notifications-dropdown.component.ts
- app.config.server.ts
- AdminAuditLogsPageComponent
- internship-postings-page.ts
- InternshipPostingsPageComponent
- AccountSettingsPageComponent
- dependencies
- notification-logs-page.ts
- MyApplicationPageComponent
- AdminAccountSettingsPageComponent
- DashboardPageComponent
- app.routes.ts
- DocumentChecklistPageComponent
- AdminDashboardComponent
- Dashboard
- server.ts
- Login
- FirstLoginChangePasswordPageComponent
- scripts
- AdminNavbarComponent
- AdminDashboardPageComponent
- RegisterComponent
- MobileMenuService
- TopbarComponent
- vercel.json
- NewsCarouselComponent
- RegisterModalComponent
- playwright
- @tailwindcss/postcss
- reports-analytics-page.stub-backup.ts
- dashboard/pages/partner-agencies/partner-agencies-page.ts
- generate-env.sh
- vercel-build.sh
- environment.prod.template.ts
- environment.template.ts

## God Nodes (most connected - your core abstractions)
1. `PartnerAgenciesPageComponent` - 52 edges
2. `@angular/core` - 46 edges
3. `StudentApplicantsPageComponent` - 44 edges
4. `ContractsMoasPageComponent` - 43 edges
5. `AccountsManagementPageComponent` - 38 edges
6. `DocumentChecklistPageComponent` - 35 edges
7. `@angular/common` - 33 edges
8. `FormsTemplatesPageComponent` - 32 edges
9. `supabase` - 29 edges
10. `ReportsAnalyticsPageComponent` - 26 edges

## Surprising Connections (you probably didn't know these)
- `RegisterComponent` --references--> `RegisterFormData`  [EXTRACTED]
  src/app/register/register.component.ts → src/app/auth/auth.service.ts
- `RegisterModalComponent` --references--> `RegisterFormData`  [EXTRACTED]
  src/app/register/register-modal.component.ts → src/app/auth/auth.service.ts

## Import Cycles
- None detected.

## Communities (52 total, 33 thin omitted)

### Community 1 - "options"
Cohesion: 0.05
Nodes (45): build, serve, test, builder, configurations, defaultConfiguration, options, cli (+37 more)

### Community 7 - "package.json"
Cohesion: 0.10
Nodes (27): devDependencies, @angular/build@^22.1.4, @angular/cli@^22.1.4, @angular/compiler-cli@^22.1.0, jsdom@^28.0.0, @netlify/angular-runtime@^4.0.0, postcss@^8.5.26, prettier@^3.8.1 (+19 more)

### Community 8 - "@angular/core"
Cohesion: 0.14
Nodes (13): @angular/common, @angular/core, @angular/router, AdminSidebarComponent, SidebarItem, NewsItem, NewsItem, StatCard (+5 more)

### Community 10 - "profile.service.ts"
Cohesion: 0.11
Nodes (13): AccountSettingsForm, PasswordChangeForm, ProfileService, StudentProfile, AccountSettingsForm, PasswordChangeForm, InternshipApplication, InternshipPosting (+5 more)

### Community 11 - "admin-dashboard/pages/partner-agencies/partner-agencies-page.ts"
Cohesion: 0.12
Nodes (14): DocumentItem, DocumentStatus, StudentDocumentGroup, Category, CATEGORY_CONFIG, FormTemplate, AGENCY_CATEGORY_LABELS, AgencyCard (+6 more)

### Community 12 - "supabase.config.ts"
Cohesion: 0.20
Nodes (10): @angular/forms, Account, PasswordRequirements, ApplicationRow, DateRangePreset, StatCard, AuthService, RegisterFormData (+2 more)

### Community 14 - "audit-logs-page.ts"
Cohesion: 0.15
Nodes (14): ActionFilter, AuditRow, changedFields(), changesSummaryText(), DELETED_LABEL_KEYS, deletedSummary(), FieldChange, fieldLabel() (+6 more)

### Community 15 - "notifications-dropdown.component.ts"
Cohesion: 0.15
Nodes (6): actionWord(), auditBody(), friendlyColumn(), NotificationsDropdownComponent, tableLabel(), timeAgo()

### Community 16 - "app.config.server.ts"
Cohesion: 0.18
Nodes (9): @angular/ssr@^22.1.4, @angular/platform-browser, @angular/ssr, App, appConfig, config, serverConfig, routes (+1 more)

### Community 18 - "internship-postings-page.ts"
Cohesion: 0.13
Nodes (12): ContractCategory, ContractItem, ContractStatus, Applicant, ApplicationStatus, RequirementRow, StudentRequirements, DEFAULT_REQUIREMENTS (+4 more)

### Community 19 - "InternshipPostingsPageComponent"
Cohesion: 0.15
Nodes (3): extractCountry(), InternshipPostingsPageComponent, shortDescription()

### Community 21 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @angular/common@^22.1.0, @angular/compiler@^22.1.0, @angular/core@^22.1.0, @angular/forms@^22.1.2, @angular/platform-browser@^22.1.0, @angular/platform-server@^22.1.0, @angular/router@^22.1.0 (+8 more)

### Community 22 - "notification-logs-page.ts"
Cohesion: 0.20
Nodes (7): actionWord(), AdminNotification, auditBody(), friendlyColumn(), NotificationLogsPageComponent, tableLabel(), timeAgo()

### Community 26 - "app.routes.ts"
Cohesion: 0.27
Nodes (6): requireAuth(), requireGuest(), requireRole(), AppNotification, NotificationsPageComponent, timeAgo()

### Community 30 - "server.ts"
Cohesion: 0.25
Nodes (6): express@^5.1.0, express, angularApp, app, browserDistFolder, reqHandler

### Community 31 - "Login"
Cohesion: 0.25
Nodes (3): vitest@^4.0.8, vitest, Login

### Community 33 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, ng, serve:ssr:InternLink, start, test, watch

### Community 39 - "vercel.json"
Cohesion: 0.33
Nodes (5): buildCommand, installCommand, outputDirectory, routes, version

### Community 42 - "playwright"
Cohesion: 0.50
Nodes (3): npx, playwright, @playwright/mcp

## Knowledge Gaps
- **2 isolated node(s):** `npx`, `@playwright/mcp`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 395 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@angular/core` connect `@angular/core` to `MobileMenuService`, `package.json`, `profile.service.ts`, `admin-dashboard/pages/partner-agencies/partner-agencies-page.ts`, `supabase.config.ts`, `reports-analytics-page.stub-backup.ts`, `audit-logs-page.ts`, `dashboard/pages/partner-agencies/partner-agencies-page.ts`, `app.config.server.ts`, `internship-postings-page.ts`, `dependencies`, `notification-logs-page.ts`, `app.routes.ts`, `Login`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **What connects `npx`, `@playwright/mcp` to the rest of the system?**
  _2 weakly-connected nodes found - possible missing edges._
- **Should `PartnerAgenciesPageComponent` be split into smaller, more focused modules?**
  _Cohesion score 0.05647058823529412 - nodes in this community are weakly interconnected._
- **Why does `PartnerAgenciesPageComponent` connect `PartnerAgenciesPageComponent` to `app.routes.ts`, `admin-dashboard/pages/partner-agencies/partner-agencies-page.ts`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `options` be split into smaller, more focused modules?**
  _Cohesion score 0.04541062801932367 - nodes in this community are weakly interconnected._
- **Why does `StudentApplicantsPageComponent` connect `StudentApplicantsPageComponent` to `internship-postings-page.ts`, `app.routes.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `StudentApplicantsPageComponent` be split into smaller, more focused modules?**
  _Cohesion score 0.07419712070874862 - nodes in this community are weakly interconnected._