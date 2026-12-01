# Task 3 emergency-workflow audit — 31 October 2026

## RC2 audit — 10 November 2026

Current baseline, resolved defects, regression evidence, actual errors and remaining live gates are in [FINAL_MASTER_REVIEW.md](FINAL_MASTER_REVIEW.md). The Fire-to-Medical visibility finding was a fixture coverage gap: separate Fire identities/team/jurisdiction/capability now provide a local Fire lifecycle while preserving both department and geographic isolation. The inbox shows the authenticated Authority's catalog-resolved scope. No old SQL migration, readiness contract, dependency lockfile or IAM definition changed. All older dated records below remain historical.


## Task 4 integration review — 31 October 2026

Tasks 1–3 are present in the uncommitted working tree over base eb9e622. Independent reruns passed 219 focused, 272 full and 21 browser tests. Migration 008 and the eight-migration/496-object readiness contract are present; all migration hashes match. [RELEASE_VERIFICATION.md](RELEASE_VERIFICATION.md) records the role-journey evidence, container and extracted-package checks, initial failures, dependency findings and remaining live acceptance gates. No emergency-workflow, authentication or database implementation was rewritten in Task 4.


Continued the preserved Task 2 working tree at Git revision `eb9e622e5c09fce799509efd90cf1984f8587c72`, without reset, replacement, dependency regeneration or cloud deployment. Baseline source and existing diff were backed up to `/workspace/task3-backup-20261030`. The original Task 2 audit is retained below as historical evidence. Current state rules and operator guidance are in [INCIDENT_WORKFLOW.md](INCIDENT_WORKFLOW.md); exact verification commands/results are in [TESTING.md](TESTING.md).

## Root causes and corrections

| Verified finding | Implemented behavior and evidence |
|---|---|
| ARRIVED/IN_PROGRESS assignments had no cancellation transition; incident closure refused active assignments | Reasoned withdrawal now works from every active assignment phase. Scoped incident CANCELLED/UNABLE_TO_RESPOND closure cancels its active assignments atomically. Reproduced old 409s, then verified outcomes, history and reassignment. Multi-team aggregation and cross-department closure restrictions are tested. |
| Acceptance consumed geographic escalation with no dispatch deadline | Migration 008 adds phase-specific persisted deadlines. Offer expiry withdraws the unanswered offer; accepted/field expiry records control-room review without inventing dispatch/failure/resolution. Concurrent workers, process restart and transaction-failure retry are tested. |
| Escalation locked execution before incident, unlike mutations; the same responder was alerted at every radius | Workers now lock incident before claiming execution/deadline rows. Automatic alerts deduplicate per recipient/response cycle, while explicit review has a separate execution key. Radius/time/outcome persist; the alerted count uses actual new job inserts rather than already-notified eligible teams. 5/10/25 km expansion, finite final review, manual-offer concurrency and stale/missing/ineligible/occupied teams are covered. |
| An offer remained acceptable after its team went off duty | New failing regression reproduced acceptance. Acceptance/dispatch now require availability; actual assignment outcome is not fabricated when duty ends. Scoped control-room notification accompanies unavailability. |
| Reporter ownership could bypass Authority scope after a role change | A regression reproduced cancellation outside the authority's department when its user ID matched the reporter. Owner access is now restricted to Citizen role; authority department/jurisdiction and rescuer membership remain mandatory. |
| Teams-page effect owned GPS and stopped it on navigation | Session-level controller continues across in-app routes. Stop/logout/off-duty/revocation/permission/network paths clean up; stale/inaccurate samples are rejected. Browser tests verify these paths using simulated GPS, including the single-tab response workflow. Citizens no longer receive precise responder coordinates/accuracy or route distance. |
| Missing resource UPDATE returned 200 and wrote a success audit | Missing/scoped-out resource returns 404 before auditing. Tests force audit and resource-write failures and verify rollback. Inventory reservations serialize; shelter occupancy uses the existing capacity model. Scoped authority editing and assigned-rescuer usage are integrated and tested. |
| Frontend offered actions without team-level checks and omitted returned outcome notes | Backend supplies scoped allowed actions, deadlines and outcome notes. Terminal reports cannot be ordinarily assigned/escalated. Resource controls reflect dispatch/role state. Existing visual design is preserved. |

## Final verification

**PASS:** 219/219 focused regressions (six files, 61.57s); 272/272 full tests (eight files, 62.63s); 21/21 browser scenarios (2.7m), all without skips. TypeScript, lint and production build exit 0. Three offline infrastructure variants each synthesize and pass assertions. Built migrator/API/worker smoke passes, including restart of a worker with a persisted dispatch deadline. Clean and pre-007/pre-008 upgrades, restricted runtime-role operations, transaction rollback/retry, concurrent processing and Task 1/2 regressions pass. Exact commands/log paths are in TESTING.md.

**NOT RUN:** native Windows, physical/background GPS and multi-device failover, live AWS/Cognito/RDS/IAM/TLS/SMS/email, production load/restore, application container rebuild and dependency vulnerability audit. No unresolved final test failure is being reported as a pass. Earlier failures and their fixes are documented below.

## Migration and compatibility

Added **`db/migrations/008_assignment_deadlines.sql`**, forward-only. It adds three policy timeout columns (120/180/900-second defaults), `assignment_deadlines` with phase/pending uniqueness and due indexes, escalation radius, and allocation actor/status/usage timestamps. Existing active assignments receive a full window at upgrade; earlier outcomes are not rewritten. Historic released allocations become RELEASED; historic unreleased allocations remain reservations, not fabricated occupancy or consumption. Unknown historical allocation actors remain null.

Migrations 001–007 and dependency manifests/lockfile are byte-for-byte unchanged. Updated readiness contract: **8 migrations, 496 required objects** (44 relations, 236 columns, 139 constraints, 70 indexes, four triggers, one function, two extensions). The existing schema checker itself is unchanged. The pre-007 upgrade test still starts before 007; its migration-count assertions now use the actual required migration list. Added pre-008 active-record upgrade, repeated-migration, deadline constraint/index readiness and restricted runtime-role processing checks. No assertions were weakened or removed.

Existing owner-only administrative setup grants DML on new tables; runtime cannot perform DDL or mutate append-only history. No IAM policy changed. API/worker/migration assets include the contract through existing bundling, and the existing migration revision hashes include the new SQL/contract. Offline academic/reference/optional-receipt synthesis and assertions passed without credentials/lookups. Local Compose still checks database server availability before setup runs migrations. Docker image rebuilding and live AWS migration/restore were not performed.

## Task 3 changed files

Relative to the saved Task 2 tree; Git status also includes earlier Task 1/2 work which was preserved:

- `packages/core/src/domain.ts`: cancellation/triage transitions, shared assignment action selection and invalid location-state handling.
- `apps/api/src/incidents.ts`: scoped frontend actions, transition/deadline coordination, atomic closure, terminal guards, repeat-safe acceptance/citizen cancellation and assignment outcome metadata.
- `apps/api/src/workflow.ts` (new): transaction helpers for deadline scheduling, assignment notices, aggregate team state, cancellation and closure.
- `apps/api/src/jobs.ts`: incident-first worker locking, geographic deduplication/radius recording, persisted deadline recovery/review processing.
- `apps/api/src/policy.ts`: current-role ownership boundary, consistent 90-second eligible-location freshness, membership and duplicate-active-offer filtering.
- `apps/api/src/locations.ts`: session authorization probe, team-first locking, auditable stop and citizen location minimization.
- `apps/api/src/operations.ts`: availability notifications, scoped resource creation/edit/use, missing-row checks, allocation state/actor and repeat-safe release, configurable policy windows.
- `apps/api/src/management.ts`: shared scoped resource-location handler; existing administrative routes retained.
- `apps/web/src/location-sharing.tsx` (new): session-level GPS controller and stop/error handling.
- `apps/web/src/main.tsx`: permitted actions/outcomes/deadlines, session GPS integration, scoped inventory controls and policy timeout fields.
- `apps/web/src/management.tsx`: authority shelter/resource forms and permission-aware allocation usage/release controls.
- `db/migrations/008_assignment_deadlines.sql` (new), `db/schema-contract.json`: forward migration and matching required schema.
- `tests/workflow.test.ts` (new): lifecycle, scope, concurrency, deadlines, restart/retry, resource/audit, notification and runtime-role regressions.
- `tests/readiness.test.ts`: preserve existing migration tests through 008 and add upgrade/constraint regressions.
- `tests/browser/location-continuity.spec.ts`, `tests/browser/operational-repair.spec.ts` (new): eight GPS scenarios and two operational UI workflows.
- `LOCAL_TEST_WALKTHROUGH.md`, `docs/CONFIGURATION.md`, `docs/SECURITY.md`, `docs/INCIDENT_WORKFLOW.md` (new), `docs/TESTING.md`, `docs/IMPLEMENTATION_STATUS.md`, `docs/POST_IMPLEMENTATION_AUDIT.md`: current behavior, verified evidence, sample exercises and limitations.

## Investigated failures

The initial four workflow regressions all failed: both 409 cases, missing deadline table and the false-success resource update. The first implementation attempt had **3 failures / 1 pass** caused by action metadata inserted into incident creation instead of detail; TypeScript also identified its variable scope and test helper parameter types. These were corrected without weakening assertions. Expanded intermediate suites passed 37 workflow cases, then 261/269/271 full tests as coverage grew.

Filtered reproductions for off-duty acceptance and historical reporter scope each failed once (39 and 46 other tests were unselected by the filter, not removed). Both now pass in the unfiltered final suites. First browser run: **18 passed / 1 failed**, because the new logout test searched for “Sign out” instead of existing “Log out”. Second: **20 passed / 1 failed**, because the outcome assertion matched both assignment and incident history. Corrected exact locators; final browser result **21/21**, with the original 11 scenarios retained. Injected audit/resource/provider failures are deliberate regression inputs, not concealed infrastructure failures. Final review also reproduced an inflated alert count (`ALERTED_2_TEAMS` versus one newly alerted team); insertion-based counting corrected it. A lint rerun found two errors in the ignored temporary smoke harness (unused variable and empty catch); the harness was corrected without changing lint rules or exclusions.

## Remaining limits and rollout requirements

Local tests are not emergency-operational approval. Native Windows, physical GPS, hidden/background mobile operation, multiple-device failover, live Cognito, real SMS/email, AWS/RDS/IAM/network acceptance and load/failover/restore remain unverified. Provider SDK tests are stubs; local external notifications are explicitly SIMULATED. Browser geolocation is permission-dependent and may be suspended; disconnected session cleanup can rely on expiry/freshness when DELETE cannot reach the server. Use one tracking tab.

Geographic escalation alerts eligible teams for coordinator review; it does not silently assign or dispatch. Existing noncritical-incident acknowledgement counts as authority intervention and can stop automatic rings; critical incidents continue until acceptance/dispatch or review. Offer/dispatch/progress timers concern actual assignment phases. Expired field progress requires human intervention and does not release an occupied team automatically. Shelter capacity is an aggregate reservation/occupancy register, not a verified resident registry. Resource reservations are explicitly released; incident closure does not silently return physical supplies.

Application transitions/locks protect concurrent API and worker operations; direct privileged SQL can bypass application transition rules and must remain restricted. Existing Task 1 transparent-loopback-relay limitation and Task 2 readiness/secret-validation limits remain. No dependencies, providers, IAM policies or cloud resources were changed. Previously exported/published ZIPs remain historical artifacts, not this Task 3 checkout.

Back up before any real migration and stop incompatible old writers/workers. Task 2 binaries reject unknown migration 008, so rollback needs a compatible database/application pair or a reviewed forward fix. No live restore or AWS deployment has been performed.

---

# Focused Task 2 audit — 30 October 2026

This document did not exist in the recovered checkout. It records findings verified during Task 2, not a reconstruction of a missing historical full-project audit. Scope is database readiness and production configuration; emergency workflows, UI redesign and deployment are excluded. Baseline is the preserved Task 1 implementation described in `PACKAGE_VERIFICATION.md`.

## Findings and dispositions

| Finding | Evidence and disposition |
|---|---|
| Readiness accepted an empty ledger or missing application tables | The original endpoint executed `SELECT 1 FROM schema_migrations LIMIT 1` without examining rows. Pre-fix tests got 200 for an empty ledger/no application schema and for a renamed `incidents` table. **FIXED:** ledger and required schema checked; failures return generic 503. |
| Production accepted missing database/Cognito settings and a one-character key | Original configuration only checked demo mode, nonempty key/reference and HTTPS prefixes. Pre-fix subprocess regressions accepted missing settings and `SESSION_KEY=x`. **FIXED:** shared mode-aware validator, verified database TLS settings and resolved-secret validation; exact rules in `CONFIGURATION.md`. |
| Migration setup could write schema before discovering an invalid runtime secret | Review regression showed that a one-character runtime database password was accepted and migration completed. **FIXED:** bounded secret fetch, validated payload/role before schema or role writes; production runtime/owner secret references must differ. |
| Entire-worker migration dependency caused a CloudFormation cycle | Offline synthesis reported `WorkerSecurityGroup -> SchemaMigration -> DatabaseSecurityGroup ingress -> WorkerSecurityGroup`. **FIXED:** only runtime Lambda resources depend on migration. ECS ordering retained; optional receipt Lambda ordering added. All three reviewed offline variants synthesize and pass assertions. |
| Exact catalog text rejected valid supported metadata changes | A regression failed with physical index tuning/stronger trigger enablement; another failed under `IntervalStyle=iso_8601`. **FIXED:** semantic index definitions ignore storage/tablespace tuning; ALWAYS-enabled audit triggers are accepted; inspection uses canonical transaction-local display settings. CRLF SQL/function compatibility and additive objects also pass. |
| Production configuration permitted unsupported/unsafe combinations | Added regressions accepted alternate loopback HTTPS origins, reserved dummy domains, FIFO SNS topics unsupported by this publisher, and disabled global TLS verification. **FIXED:** reject those combinations. |

Initial Task 2 reproduction: **4 failed / 4 passed**. The intermediate 89/89 focused result was rerun successfully on continuation, not assumed to prove completion. Review then added failing regressions and further fixes. No existing assertion was removed or weakened; the existing database-failure test's injected failure moved from `pool.query` to `pool.connect` to exercise the new transaction-based probe.

## Final local verification

| Check | Actual result |
|---|---|
| Task 2 plus Task 1 focused suites | **PASS — 169/169**, five files, 28.42s; 100 new Task 2 cases and the original 69 Task 1 security cases. No skips. |
| Complete suite | **PASS — 222/222**, seven files, 56.58s. No skips. |
| Browser workflows | **PASS — 11/11**, 1.6m, local Chromium and disposable demo database. |
| TypeScript / lint | **PASS**, exit 0. Generated-asset lint failure and resolution recorded below. |
| Production build | **PASS**, exit 0: frontend, API/worker/Lambda and migration/bootstrap bundles. |
| Infrastructure synthesis/assertions | **PASS**, academic, custom-domain reference, and academic with optional SMS-receipt subscription. All offline, no credential lookup/deployment. |
| Built runtime smoke/recovery | **PASS**: compiled migrator, fixture seed, built API/worker, schema readiness, cookie login/scoped list/logout. Removing a required index caused readiness 503 while liveness stayed 200; worker heartbeats stopped and resumed after restoration. Only a disposable test DB was modified. |
| Schema upgrade/compatibility | **PASS** in regressions: representative pre-007 schema upgraded while retaining an existing organization; CRLF assets; repeated migrations; incomplete/unknown ledger rejection; changed required objects; restricted runtime catalog access. |
| Task 1 preservation / final diff | **PASS**: auth, Vite, shared loopback guard and Task 1 regression files match the pre-Task-2 backup byte-for-byte. Package manifests/lockfile and SQL migration files unchanged. |
| Windows / physical remote devices / live AWS/Cognito/RDS/TLS/IAM | **NOT RUN**. No deployment-readiness certification is made. |
| Docker application-image rebuild | **NOT RUN** in Task 2. Dockerfile/assets/Compose compatibility reviewed; built Node runtime and existing local Docker PostgreSQL were exercised. |

Logs: `.local/task2/verified-*.log`; earlier diagnostic results remain in the same directory. Exact commands and environment inputs are in `TESTING.md`. Only isolated local databases ending in `_test` were used; no operational database/volume was reset. Backups were created at `/workspace/task2-backup-20261029` and `/workspace/task2-resume-backup-20261030`. No reset/revert/worktree replacement or dependency regeneration occurred.

## Investigated failures and warnings

- The first catalog prototype hit PostgreSQL `operator is not unique: "char" || unknown`; an explicit text cast corrected trigger metadata inspection before generating the contract.
- Review-only filtered regressions recorded **6 failed / 1 passed / 87 unselected**, and the IntervalStyle reproduction recorded **1 failed / 29 unselected**. Those were intentional focused reproductions, not full-suite passes. Final suites contain no skips.
- Initial offline synthesis failed with the dependency cycle above. The corrected final academic/reference/optional-receipts templates all passed. A newly introduced deprecated dependency call was replaced with `addResourceDependency`.
- Lint initially reported **308 errors** after synthesis staged duplicate source/config files beneath `.local/task2`. These were generated artifacts, not application failures. Only the four confirmed Task 2 synthesis output directories were moved into the existing ignored `cdk.out/task2-review-20261030` tree; lint rules/source coverage were unchanged. Final synthesis goes to `cdk.out/task2-verified-*`; final lint passes.
- Remaining nonfatal warnings: frontend chunk over the existing 900 kB limit, Lambda bundle-size notices, 84 unset CDK feature flags, existing optional receipt `logRetention` deprecation, and browser `NO_COLOR`/`FORCE_COLOR` notices. These were not suppressed to obtain passing checks.
- `worker_tick_failed` in built-runtime smoke logs is expected during the deliberate missing-index interval; the worker recovered after the index was restored.

## Schema and deployment compatibility

No new SQL migration was added. Migrations 001–007 retain their original bytes. The schema contract covers 43 relations (including sequences), 221 columns, 127 constraints, 66 indexes, four audit/history triggers, one audit function and two extensions. The runner validates migration asset hashes, accepts a known ordered applied prefix, checks the completed schema in the migration transaction, and logs application only after commit. Unknown future migration versions are intentionally rejected; rollback must use a compatible application/database pair or a reviewed compatibility change.

Compose's `pg_isready` check remains a server-availability check, allowing fresh databases to start before migrations. Existing local setup and browser startup ordering remain unchanged. ALB readiness stays `/api/v1/health/ready` with 200 success and now has a ten-second timeout; application probes default to two seconds and cannot exceed five. The Dockerfile has no standalone HEALTHCHECK; it retains compiled runtime and SQL/DB assets. Lambda bundles embed the contract; administrative migration bundles retain SQL assets and CA material. Environment/IAM definitions still separate runtime credentials from owner migration credentials. Runtime-role denial of DDL/audit/ledger mutation is exercised locally; live role memberships and effective AWS permissions are not established by this review.

## Changed files in Task 2

Compared with the preserved Task 1 tree (not merely Git HEAD, which also contains earlier uncommitted work):

- `.env.example`, `.env.demo.example`, `.env.production.example` (new), `.gitignore`: readiness setting, production reference template and template tracking; no actual environment files modified.
- `apps/api/src/config.ts`, `apps/api/src/config-validation.ts` (new): shared redacted parser and mode-aware rules.
- `apps/api/src/db.ts`, `apps/api/src/database-config.ts` (new): validated secret loading and enforced production TLS.
- `apps/api/src/app.ts`, `apps/api/src/readiness.ts` (new), `apps/api/src/schema-readiness.ts` (new): bounded safe probes and schema/ledger checks.
- `apps/api/src/worker.ts`, `apps/api/src/lambda.ts`, `apps/api/src/sms-receipts.ts`: schema gate before background processing; no emergency state-machine changes.
- `db/schema-contract.json` (new), `scripts/schema-inspection.ts` (new), `scripts/generate-schema-contract.ts` (new): maintainable contract and safe isolated generation.
- `scripts/migrations.ts`, `scripts/migrate.ts`, `scripts/prepare-database.ts`: asset/ledger/completed-schema validation, redacted CLI failure, commit-accurate logging and pre-write runtime-secret validation.
- `infra/app.ts`, `scripts/verify-infra.ts`: health deadline, migration ordering, contract revision and configuration/dependency assertions; no resources deployed or live permissions changed.
- `tests/configuration.test.ts`, `tests/readiness.test.ts`, `tests/readiness-timeout.test.ts` (new), `tests/integration.test.ts`: 100 new cases and updated failure injection with existing assertions preserved.
- `docs/CONFIGURATION.md`, `docs/POST_IMPLEMENTATION_AUDIT.md` (new), `docs/IMPLEMENTATION_STATUS.md`, `docs/TESTING.md`, `docs/SECURITY.md`: rules, actual results and limitations.

## Remaining risks and scope

Emergency-workflow remediation and migration 008 remain pending. Schema readiness does not validate application data, disk capacity, load, all privileges or external service delivery. Cryptographic randomness cannot be proven by secret syntax heuristics; operators must use secure generation and plan reauthentication when replacing weak existing session keys. Supported schema checks target PostgreSQL 16 and this release's public-schema migrations; arbitrary hand-modified schemas and different PostgreSQL majors require review.

Task 1's transparent-local-relay limitation remains: a trusted local process can strip transport metadata, so demo ports must never be tunneled or shared. Native Windows, provider login/renewal, deployed proxy/cookies, RDS TLS/restore, live IAM/SCP permissions and actual AWS health checks remain acceptance gates. Previously published Task 1 archives were preserved, not silently replaced with Task 2. No AWS resources, IAM permissions, providers or emergency integrations were changed.
