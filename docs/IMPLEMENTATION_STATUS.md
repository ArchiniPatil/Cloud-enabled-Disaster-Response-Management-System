# Implementation status

## Local coordination repair — 17 November 2026

An explicit additive local repair now supplies separate Pune Medical/Fire exercise identities and missing RC2 Fire fixtures. It preserves existing Mumbai scope and incidents; backend role/geographic restrictions and GPS consent remain. See [LOCAL_REPAIR.md](LOCAL_REPAIR.md). The new four options require `repair:demo`; normal seed still prepares the original six. No migration or cloud change. Final checks are recorded in the repair release verification record.

## Current candidate: 2026.11.10-rc2

Medical and Fire demo workflows now have separate scoped identities and teams. The Fire regression suite covers visibility without eligible teams, negative scope, GPS/duty/capability/capacity, full lifecycle/audit, seed upgrade/idempotency and fixture security. Existing Medical behavior remains. See [FINAL_MASTER_REVIEW.md](FINAL_MASTER_REVIEW.md) for actual final results, source changes and provider classification. AWS deployment is **BLOCKED** by current credential/profile access, with effective SCP/quota/credit status **NOT VERIFIED**. This candidate is not actually deployed or certified production-ready; RC1's published artifact remains unchanged.


## Current release candidate — Task 4, 31 October 2026

Tasks 1–3 have been reconstructed and verified locally in this working tree, including migration 008. Task 4 re-ran 219 focused regressions, 272 full tests and 21 browser tests successfully. See [RELEASE_VERIFICATION.md](RELEASE_VERIFICATION.md) for the current evidence, archive verification and limitations. This is a local-verification release candidate, not a production-readiness approval. Older dated status entries below describe historical checkouts; statements there about missing fixes, remaining tasks or AWS access do not describe this candidate or establish current AWS permissions. No cloud deployment occurred in this task.


**Task 3 completed locally — 31 October 2026:** lifecycle/assignment cancellation, atomic unable-to-respond closure, persisted offer/dispatch/progress deadlines, finite deduplicated geographic alerts, department/jurisdiction/team scope, single-tab GPS continuity and transactional shelter/resource operations are implemented and verified. Migration **008_assignment_deadlines.sql** preserves 001–007 and is covered by clean/pre-008 upgrade and restricted-role tests; readiness now checks **8 migrations / 496 objects**. Final results: **219 focused / 272 full tests / 21 browser scenarios**, no skips, plus TypeScript, lint, production build, built migrator/API/worker restart smoke and three offline infrastructure syntheses/assertions. See [INCIDENT_WORKFLOW.md](INCIDENT_WORKFLOW.md), [POST_IMPLEMENTATION_AUDIT.md](POST_IMPLEMENTATION_AUDIT.md) and [TESTING.md](TESTING.md). Tasks 1/2 authentication/configuration/readiness protections and dependency lockfile remain intact. No AWS deployment, IAM/provider change or actual SMS/email occurred. Windows, physical/background GPS and live providers remain unverified. Previously published archives were not silently replaced; these changes are in the workspace source.

**Task 2 completed locally — 30 October 2026:** database readiness now validates migrations 001–007 and a 464-object schema contract with bounded, redacted probes; production configuration and resolved secrets fail closed. API, worker, optional receipt worker and migration entry points share validation. Final checks: **169 focused tests (100 Task 2 + 69 Task 1), 222 full tests and 11 browser scenarios passed**, plus lint, TypeScript, build, three offline infrastructure variants and built API/worker/migrator smoke/recovery. See [CONFIGURATION.md](CONFIGURATION.md), [POST_IMPLEMENTATION_AUDIT.md](POST_IMPLEMENTATION_AUDIT.md) and [TESTING.md](TESTING.md) for commands, earlier failures and limits. No SQL migration/dependency update, Windows or live AWS validation, or cloud deployment occurred. Emergency-workflow remediation remains pending. The previously published GitHub ZIP is the historical Task 1 artifact; it was not overwritten or republished as Task 2.

**Package baseline — 29 October 2026:** both uploaded archives contain the same compatible `package-lock.json`; preserve it unchanged. Reconciled the stronger workspace demo-auth fix with the pending repair's additional proxy checks and tests. Current Linux verification: **69 security tests / 122 full tests / 11 browser scenarios pass**, plus clean locked install, dependency-tree validation, lint, TypeScript, production build and built-API smoke. A fresh candidate ZIP extraction installs cleanly and passes all 69 security cases. See [PACKAGE_VERIFICATION.md](PACKAGE_VERIFICATION.md). This is a complete source distribution of the current auth-only baseline; Windows/live AWS and the missing readiness/configuration/workflow work are not certified or completed.

**Auth-only reconstruction — 28 October 2026:** reconstructed the demo socket/Host/Origin/forwarding boundary in Vite and the API on the uploaded ZIP baseline; Vite dev/preview bind to loopback, production rejects fixtures, and Cognito rejects old fixture sessions. Verification: original 47 tests preserved, **34 security regressions / 81 full tests / 11 browser scenarios pass**, plus lint, TypeScript and build. See [DEMO_AUTH_REPAIR.md](DEMO_AUTH_REPAIR.md) for evidence, intermediate failures, exact changed files and in-place Windows instructions. Live AWS/Cognito, physical remote clients and native Windows remain unverified. Broader database readiness/production validation and emergency-workflow fixes (including migration 008) remain missing and were not reconstructed in this task. Existing ZIP downloads are not updated by this source patch.

Updated 26 October 2026. The repository was initially empty. **The core application is implemented and locally verified; no AWS resources have been provisioned and no public deployment URL exists.** Do not interpret local fixtures or SDK stubs as live AWS testing.

**Current user constraints:** academic demonstration with test users; $0 cash budget; no custom domain. User reports a Free plan with $120 credits and 169 days remaining. A concrete one-day credit-funded plan is in `ACADEMIC_DEMO.md`; the user has now instructed deployment within the reviewed 24-hour/$30-credit scope. Approval and administrator/budget email are recorded. Live STS and the Free Tier API now confirm access and an ACTIVE FREE plan with $120 credits, expiring 10 April 2027. An AWS Organizations SCP explicitly denies CloudFormation inventory, blocking deployment. The cash-funded reference stays blocked.

## Local laptop UI release

The integrated frontend/API/PostgreSQL/worker workflow remains locally runnable with `setup:demo` / `dev:demo`. [LOCAL_TEST_WALKTHROUGH.md](../LOCAL_TEST_WALKTHROUGH.md) supplies exact Windows commands, four-role access, test coordinates/values, dispatch/completion checks, stock allocation, restart/persistence and troubleshooting. `doctor:local` performs read-only setup diagnostics. The downloadable archive uses the short `Response/` root to avoid deeply nested Windows paths.

The warm light/dark visual system adds a labelled illustrative sign-in timeline, compact identity disclosure, persistent emergency notice, remembered collapsible navigation, mobile bottom bar, keyboard shortcuts, notification preview, refresh/count feedback, six-service oversight grid, visible-row table sorting, skeletons and dismissible feedback. See [DESIGN.md](../DESIGN.md) for file ownership and deliberately deferred provider/logic changes. No backend, database, permission or Cognito-flow rewrite was made in this pass.

Final validation: **47 unit/integration tests and 11 browser scenarios passed**, plus lint, TypeScript, production build and repeated local setup. Native Windows and live AWS remain unverified. The normal login button still requires Cognito; the AWS-free local walkthrough deliberately uses labelled fixture identities. Maps, evidence and external sends still require the configured providers.

## Operational redesign

See [REDESIGN_REPORT.md](REDESIGN_REPORT.md) for the complete ten-part handoff and [REDESIGN_AUDIT.md](REDESIGN_AUDIT.md) for the initial findings. The application now has role-specific dashboards, server-scoped totals/filtering/search, priority queues, recent activity and a synchronized optional map. Development access is separate from normal Cognito login. Reports include people/hazards/uncertainty, immutable supplements and required assignment outcome notes. Current-cycle acceptance pauses automatic escalation, with authorized manual override.

Local SMS/email processing uses an explicitly labelled simulator with no external calls. The optional SES adapter records provider acceptance only; verified sender, opt-in and live validation remain required. Authentication now handles loopback aliases only in development, reports session-refresh errors, exits revoked sessions and applies protected API limits per user. Migration 007 preserves existing data.

## Completed implementation

- [x] React/TypeScript mobile interface with citizen, authority, rescuer and administrator workspaces, loading/empty/error/offline states and explicit emergency-call fallback.
- [x] Citizen requests/reports, GPS capture with manual correction, severity/category validation, idempotent submission, personal history and cancellation.
- [x] Versioned PostgreSQL/PostGIS migrations, database catalog, spatial indexes, department/jurisdiction restrictions and separate organizations/teams/membership/capabilities.
- [x] Incident and assignment state machines, multiple assignments, capacity locks, acceptance distinct from dispatch, audited completion and guarded reopening.
- [x] Reopened incidents start a fresh escalation cycle; old completed dispatches do not satisfy new emergencies.
- [x] Durable deadlines, control-room notification persistence before matching, configurable radii/time stages, no-team outcomes, supervisor/manual review and restart-safe processing.
- [x] Transactional outbox, idempotent consumer, retry/backoff, SQS partial-batch handler and Lambda/Scheduler definitions.
- [x] On-duty location sessions, single active team source, authorized device updates, freshness/accuracy checks, retention, scope-checked reads and authenticated SSE.
- [x] Cognito code/PKCE/JWT/session implementation, encrypted server-side refresh tokens, CSRF, suspension/revocation, one-time verified-MFA admin bootstrap and invitation-only operational provisioning.
- [x] Administrative department/jurisdiction/category/policy/inventory/account-scope forms; privilege changes revoke existing sessions.
- [x] Inventory allocation/release limits and history; announcement audiences/expiry/revisions; private situation feed and possible-duplicate review.
- [x] AWS S3 private evidence adapter with bounded signed uploads, verified finalization outside the writable upload prefix and scoped downloads; AWS Location map and route adapter with explicit unavailable/stale behavior.
- [x] Real SNS SMS adapter with honest SUBMITTED/FAILED/UNKNOWN outcomes, bounded operator retries and disabled live sending by default.
- [x] CDK definitions for network, private ECS/RDS, HTTPS ALB, Cognito, S3, secrets, queues, worker/migrator Lambdas, Scheduler, monitoring, budget, Amplify and ECR. Optional controlled pipeline and aggregate analytics stack.
- [x] Separate migration/runtime database roles. Runtime DDL and audit-mutation denial are tested against PostgreSQL.
- [x] Node-based local setup and npm startup without a Bash dependency; missing-environment and Docker guidance. Verified on Linux; native Windows verification remains pending.
- [x] Docker image, CI verification, controlled deployment/cleanup scripts, database/operations/security/API documentation and OpenAPI contract.

## Validation evidence

| Check | Result | Scope |
|---|---|---|
| TypeScript, ESLint, production build | Passed | Local source and frontend/API bundles |
| Unit + integration suite | 47 tests passed | Real PostgreSQL/PostGIS plus explicitly stubbed AWS provider contracts |
| Playwright browser suite | 11 scenarios passed with SSE; 7 polling scenarios passed in the preceding release | Full role lifecycle, mobile GPS/layout, admin management, queue filters/supplements, visible login errors, revocation and missing-provider states |
| Docker image build + smoke | Passed | Node 22 container, health/readiness, cookie identity, database-backed scoped request |
| CDK synthesis and security assertions | Passed | Local CloudFormation structure; no account API deployment |
| SES + pipeline + analytics variant synthesis | Passed | Scoped SES worker sender grant and optional pipeline verified; resources not provisioned |
| Frozen installation and repeatable migrations/seed | Passed | Existing local checkout and persistent database |
| Production dependency audit | 0 known vulnerabilities reported | npm audit result at validation time; not a security certification |
| AWS STS identity | Passed, 25 October 2026 | Supplied runtime credentials authenticate `project-admin` after omitting the nonexistent workspace profile |
| AWS Free Tier account plan | Passed, 25 October 2026 | ACTIVE FREE; $120 credits; expiration 10 April 2027 |
| CloudFormation inventory | Blocked | Explicit deny of `cloudformation:ListStacks` by Organizations SCP `p-7hvdp5n3` |
| Live application integrations | Not run | Provisioning blocked by the organization policy |

See `TESTING.md` for commands and precise test boundaries. Test outcomes above describe executed checks, not a claim of emergency-service suitability.

## External prerequisites

- AWS identity, Free-plan account state and the scoped deployment authorization have been verified. The Organizations policy denies CloudFormation inventory and EC2 availability-zone lookup; an authorized administrator/AWS Support must resolve it before the user deploys. No custom domain is required for the academic stack.
- Current regional price/quota/service verification and confirmation that the existing scoped authorization still covers the planned deployment. Current pricing/documentation requests were network-denied; planning cost ranges are unverified allowances.
- Live Cognito managed registration/MFA/recovery/refresh/revocation tests, RDS restore drill, S3 IAM/finalization tests, real queue/Lambda/Scheduler behavior and Location routes/maps.
- India/recipient-country SMS sender/template registration, verified test numbers, spend cap and approved IAM before SMS activation. No real SMS has been sent.
- Amplify frontend publication and same-origin cookie/polling proxy validation for the default-hostname stack (DNS/certificate configuration applies only to the separate custom-domain reference). Source code has been published to the authorized GitHub repository; this does not deploy the application.

## Added academic demonstration capabilities

- Separate Cognito login, citizen registration and password-recovery links; pending invitation resend; real-account local startup with an isolated unseeded database and controlled first-admin bootstrap.
- Organization activation, team membership display, capacity/vehicle/capability editing with qualification expiry and active-assignment guards; notification preferences and attempt/retry UI.
- Announcement correction and withdrawal; bounded authorized response-time, escalation, team and inventory metrics.
- Authenticated address search and map-pin correction; administrator-published shelter/resource locations with private-by-default scope rules.
- Idempotent SNS delivery-receipt ingestion through optional allowlisted CloudWatch subscriptions; no phone/raw provider payload persistence.
- Encrypted incident, team and resource aggregate exports and three Glue/Athena tables.
- Domain-free academic AWS template: Amplify default hostname, API Gateway HTTPS, VPC Link to an internal ALB, private ECS/RDS; tested authenticated polling as an alternative to SSE.
- Identity-only CDK template and PowerShell-compatible setup/preflight/deployment helpers; no AWS account upgrade or automatic provisioning.

## Remaining external acceptance and operational limits

- SMS receipt ingestion is implemented and locally tested; live SNS logging/subscriptions, sandbox destinations and sender/template registration remain unconfigured. Browser push is optional and not implemented; in-app notices and authorized SSE/polling are available.
- Analytics exports and operational metrics are implemented. Live S3 exports and Athena queries remain unverified; no external BI dashboard is configured.
- Real Cognito enrollment/invitations/MFA/recovery, email delivery, S3 uploads, Location map/search/routes and hosted proxy/cookie behavior require actual provider configuration and live acceptance tests. A provider identity created immediately before a database failure requires operator reconciliation; no cross-service transaction is claimed.
- No independent penetration testing, sustained load/chaos testing, verified AWS disaster recovery, malware/EXIF scanning, legal retention review or operational field validation.
- CDK synthesis cannot prove account-specific IAM, quotas, regional data-provider support, successful migrations on RDS, or cloud transport behavior. These remain explicit deployment acceptance gates.

## Reusable development environment

The environment draft contains tested `install_script` and `start_skill` instructions, preserving the existing checkout, $0 AWS policy and no-domain evaluation path. Saving this draft is confirmed; publication is confirmed and runtime AWS variables are available; validation in a fresh restored task has not been performed. Current API/frontend/worker startup and the database heartbeat were verified.

## Real-account default (25 October 2026)

Normal `setup:local` / `dev:local` now require actual Cognito configuration and an unseeded real-account database. Fixture accounts are only available through explicit `setup:demo` / `dev:demo` commands using `.env.demo`; existing legacy `.env` files are not silently reused. `.env.example` is Cognito-based. AWS deployment approval is recorded for the previously reviewed scope. AWS operator authentication and Free Tier account checks now pass; application authentication remains untested. CloudFormation inventory is blocked by organization policy, so no deployment has occurred.


## VS Code handoff

The user elected to deploy personally. `START_HERE.md` and `AWS_WINDOWS_DEPLOYMENT.md` provide the complete Windows handoff, with VS Code tasks, a PowerShell frontend publisher, optional pipeline configuration and service-by-service acceptance. The normal test suite now uses a portable Node deployment-policy guard. A CloudWatch metric-log reference was corrected and asserted in synthesis. The build and 41 local tests pass; no native Windows or live AWS integration success is claimed.

`cloud:plan` is now an offline environment-agnostic preview so account lookup restrictions do not prevent source review. Deployment performs real account-specific resolution and remains blocked by the SCP. The optional pipeline still needs an authorized GitHub connection and deploys only the backend. SMS is disabled; country-specific registered sender/entity/template attributes still require adapter configuration before activation. Incident aggregate exports do not currently include geographic grouping. See the handoff guide for these boundaries and the corresponding external work.
