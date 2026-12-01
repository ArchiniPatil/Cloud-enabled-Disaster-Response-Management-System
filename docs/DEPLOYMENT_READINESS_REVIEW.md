# AWS Phase 1 — read-only preflight, 28 October 2026 (Asia/Kolkata)

## RC2 current preflight — 10 November 2026

Read-only STS failed with the selected missing profile; a separate subprocess using existing direct environment credentials returned `ExpiredToken`. No live service inventory, secret retrieval, quota/billing API, migration, pipeline trigger or resource operation followed. Current IAM/SCP applicability, account plan, credits and regional quotas are NOT VERIFIED. The historical `ec2:DescribeAvailabilityZones` deny is not bypassed; an authorized organization policy administrator must review the effective SCP and approve any narrowly scoped correction after identity renewal. See [AWS_DEPLOYMENT_PLAN.md](AWS_DEPLOYMENT_PLAN.md) for exact ordered commands, permissions, costs and rollback. Offline synthesis is evidence about templates, not live deployment access.


## Task 4 current-source addendum — 31 October 2026

**Local release candidate only; live deployment readiness remains NOT TESTED.** The missing source identified in the historical 28 October preflight below has since been reconstructed: Task 1 fixture isolation, Task 2 production validation/schema readiness, Task 3 workflows and migration 008 are present. The historical instruction to recover those files is superseded. Current verification is in [RELEASE_VERIFICATION.md](RELEASE_VERIFICATION.md), not the old clean-HEAD observations below. No AWS identity/permissions/credits were checked in Task 4 and no resource was provisioned.

Source review and three offline assertion sets confirm migration ordering for API and worker consumers, separate owner/runtime secret references and the 10-second ALB readiness timeout. The reference/academic deployment paths, IAM inventory, ECS-only pipeline limitation, chargeable-resource inventory and rollback cautions below remain relevant. Effective IAM, organization SCPs, quotas, live prices and existing account resources are UNKNOWN. Historical permissions are not current authorization. Budget alerts are not spending caps.

Before any future live rollout: review a coordinated frontend/API/worker/migration release and backup/restore plan; use a separate approved account-specific preflight; pause incompatible consumers; migrate with owner credentials and grant the runtime role; verify readiness before serving traffic; publish the matching frontend separately. The ECS-only pipeline does not deploy schema, Lambda worker or frontend. Keep known-good matched artifacts; prefer forward schema fixes, never delete migration ledger entries or downgrade to the vulnerable source. Live RDS restore, rollback, provider acceptance, physical GPS and load tests remain NOT TESTED. Migration 008 gives pre-existing active assignments a bounded new deadline window at upgrade rather than claiming historical dispatch outcomes.


**Decision: BLOCKED for deployment approval. No resources were created, updated or deleted.** This is a new report because the requested earlier review document is absent from the supplied checkout. It does not reconstruct or reaffirm the previous run's test results.

Status terms: **VERIFIED** = observed in this checkout or an executed check; **BLOCKED** = an observed obstacle prevents the next step; **UNKNOWN** = available evidence does not establish the answer; **NOT CHECKED** = no check was executed. Source configuration is not evidence of a deployed resource or effective AWS permissions.

## 1. Checkout and release integrity

**VERIFIED:** branch `work`, HEAD `eb9e622e5c09fce799509efd90cf1984f8587c72` (`Provide verified short-path ZIP for local laptop download`). The tree was clean at the start of this preflight. No reset, checkout, restore, implementation changes or dependency installation was performed.

**BLOCKED:** this is not the completed working tree described in the previous conversation:

- `docs/DEPLOYMENT_READINESS_REVIEW.md`, `docs/CONFIGURATION.md` and `docs/POST_IMPLEMENTATION_AUDIT.md` were absent. `docs/SECURITY.md` exists and was read, along with the deployment guides and actual infrastructure/runtime code.
- `db/migrations` contains **001–007 only**. `008_assignment_deadlines.sql`, the schema contract, readiness/configuration helpers, assignment deadline module, session-owned GPS modules and their regression test files are absent.
- `apps/web/package.json` still runs `vite --host 0.0.0.0`; `apps/web/vite.config.ts` has the `/api` proxy without the reviewed local-request guard. `/api/v1/auth/demo` checks the configured Origin but lacks the reviewed socket/Host/forwarding restrictions. The API demo listener itself remains loopback-bound; that alone does not protect a network-exposed proxy.
- `apps/api/src/app.ts` readiness executes only `SELECT 1 FROM schema_migrations LIMIT 1` and returns 200 after a successful query. It does not enforce the broader schema contract.
- `apps/api/src/config.ts` has the older production guard: it checks key presence, authentication mode and HTTPS prefixes, but not the reviewed complete Cognito/database configuration and secret strength.
- Assignment transitions still allow ARRIVED → IN_PROGRESS only, and IN_PROGRESS → COMPLETED only. Resource updates still ignore the locked row's absence before updating/auditing. The previous remediation cannot be certified on this source.
- `infra/app.ts` makes ECS depend on migration, but lacks the reviewed equivalent worker-function dependency and explicit 10-second readiness timeout.

These are source observations, not newly executed vulnerability reproductions. **The earlier 114/161/12 passing counts and migration-008 upgrade result do not validate this checkout.** Recover the completed reviewed revision through the user's source/workspace handoff before any release decision. Do not recreate fixes or migrate using this earlier tree as part of this read-only phase.

## 2. Actual AWS access checks

Only local CLI version/configuration reads and **STS GetCallerIdentity** were attempted. No deployment helper, CDK bootstrap/synth/diff/deploy, CloudFormation change-set operation, migration, Lambda invocation, image push, frontend publication, secret retrieval, notification or billable workload was run. The local setup/test scripts were not run because this task is a read-only preflight.

| Check | Status | Actual result |
|---|---|---|
| CLI availability | **VERIFIED** | Absent from PATH, but existing `/workspace/.tools/awscli/bin/aws` works: AWS CLI **1.46.2**, Python 3.12.14. No installation performed. |
| Intended region | **VERIFIED — configuration only** | Project policy and `AWS_REGION` specify **ap-south-1**. `AWS_DEFAULT_REGION` and `CDK_DEFAULT_REGION` did not contain valid region values in the check. Every STS attempt explicitly used ap-south-1. |
| Selected profile | **BLOCKED** | `aws configure get region` and STS with the current profile exited **255**. CLI reported that the selected config profile could not be found. Profile/credential files were not modified. |
| Existing environment credentials | **BLOCKED** | Credential variable presence was checked without printing values. For one STS subprocess only, the missing profile selector was omitted so the existing environment credentials could be tested. AWS returned **ExpiredToken**, exit **255**. No credential values or tokens were printed or logged. |
| Account ID / principal ARN | **UNKNOWN** | STS did not succeed. No account ID, principal identity or usable session has been established in this preflight. |
| Project stack and CDK bootstrap inventory | **NOT CHECKED** | Stopped after the credential failure. Existence/status of `DisasterResponse-academic`, reference stacks and `CDKToolkit` are unknown. |
| ECS, ECR, RDS, Lambda, Cognito, S3, Amplify inventories | **NOT CHECKED** | No service inventory requests were sent after authentication failed. Existing project physical resource IDs and create-versus-update actions remain unknown. |
| Current IAM/SCP restrictions | **UNKNOWN** | No current AccessDenied/SCP result was obtained. ExpiredToken and missing local profile are authentication/configuration failures, not proof that deployment is denied. |
| Credits, plan, prices, quotas, regional eligibility | **NOT CHECKED** | Historical reports of a Free plan/$120 credits are not current evidence. No current cost or eligibility claim is made. |

Historical documentation records SCP `p-7hvdp5n3` denying `cloudformation:ListStacks` and `ec2:DescribeAvailabilityZones` on 25 October 2026. **Current applicability is UNKNOWN.** A read-only denial would establish only the denied operation and stated policy reason, not automatically denial of every deployment action. Do not attempt writes to test permission. An explicit SCP deny, when applicable, cannot be overridden by granting IAM AdministratorAccess.

After credentials and source are corrected, resume with STS first, then the known stack's metadata/resource inventory. Use discovered physical IDs for service-specific describe operations and project ownership tags before considering anything for modification. Read-only operations to assess include CloudFormation DescribeStacks/ListStackResources; ECS DescribeClusters/DescribeServices; ECR DescribeRepositories; RDS DescribeDBInstances; Lambda GetFunctionConfiguration metadata only; Cognito ListUserPools/DescribeUserPool; S3 bucket metadata for identified project buckets; Amplify ListApps/GetApp metadata. Assess bootstrap state and account-specific AZ/service availability separately. If no stack inventory is available, mark project ownership unknown rather than inventing IDs. Avoid dumping function/task environment variables or full account-wide service responses; project only identifiers/status/configuration needed for the review. Never retrieve secret values, ECR login passwords or presigned upload credentials during preflight. Review the metering of any proposed additional API before executing it under this phase's no-charge rule.

## 3. Deployment path defined by the current source

**VERIFIED — source only:** `scripts/academic-cloud.mjs` targets stack **DisasterResponse-academic**, `hosting=academic`, and **analytics=true**, with region from `config/academic-deployment.json`. No custom domain is needed. `pipeline=true` is added only when a CodeConnections ARN is supplied; an optional verified SES sender enables email. The paid reference path is `scripts/deploy.sh` / `DisasterResponse-dev` or `DisasterResponse-prod`, requiring existing domain/ACM inputs; it remains disabled by `config/deployment-policy.json` and is not the selected plan.

Academic routing: **Amplify dev branch → API Gateway HTTP API → VPC Link → internal ALB → private ECS/Fargate API → isolated RDS PostgreSQL/PostGIS**. HTTPS terminates at the managed frontend/gateway; gateway-to-internal-ALB/task traffic is HTTP, an explicit existing design tradeoff. Academic realtime mode is polling, not SSE.

Account resolution is not hardcoded: `infra/app.ts` uses `CDK_DEFAULT_ACCOUNT`, and its region uses `CDK_DEFAULT_REGION` or ap-south-1. This must be reconciled with verified STS identity and the selected region before any later deployment. A historical `provisioningApproved: true` policy field does **not** override the user's current read-only restriction or authorize Phase 2.

### Resource inventory / proposed change scope

The names below are **actual CDK construct IDs or explicit configured names**, not discovered physical AWS IDs. Exact physical names, existing resources, drift, replacements and whether to CREATE or UPDATE are **UNKNOWN** until a successful read-only inventory of the selected account. If the stack does not exist, the selected code defines creation of the following; if it exists, review an account-specific change plan after separate authorization. Do not alter unrelated resources.

| Construct(s) in `infra/app.ts` | Defined resource/configuration |
|---|---|
| `Network`, `S3Endpoint` | VPC in up to two AZs; public, private-with-egress application and isolated database subnet groups; one NAT gateway/EIP, internet gateway, route tables/routes and S3 gateway endpoint. CDK generates subnet/security-group children. |
| `Database`, `DBParameters` | One private encrypted RDS PostgreSQL 16 instance, database `response`, PostGIS/pgcrypto installed by migration; academic db.t4g.micro, single AZ, 20-GiB GP3/max 20, seven-day backups, deletion protection and retain policy, forced SSL and PostgreSQL log export. RDS engine/minor/PostGIS availability in this account is unverified. |
| Database-generated owner secret, `ApplicationDatabaseCredentials`, `SessionEncryptionKey` | Generated owner credentials, separate `response_app` DB credentials and generated session encryption secret. Physical names unknown. |
| `Identity/WebClient`, `Identity/HostedLogin` | Cognito user pool, secretless OAuth authorization-code client, hosted domain. Required TOTP MFA, email verification, password policy, token revocation. Domain prefix expression `response-<resolved account>-academic`; do not substitute an invented account. |
| `Evidence` | Private encrypted/versioned S3 bucket, frontend CORS, TLS-only policy, 90-day current/30-day noncurrent retention and incomplete-upload cleanup; retained on removal. |
| `AcademicGateway`, `GatewayLink`, `GatewayLinkSecurity` | HTTP API named `response-academic`, `/api/{proxy+}` route, VPC Link/security group and private ALB integration. |
| `AcademicFrontend`, `FrontendBranch` | Amplify app named `response-academic`, branch `dev`, automatic builds off, `/api/<*>` proxy rewrite before SPA fallback. Actual hostname unknown. |
| `Cluster`, `Api`, `ApiLogs` | ECS cluster with Container Insights; Fargate API service/task definition/container `api`, 0.25 vCPU/512 MiB, desired 1, CPU autoscaling 1–2, internal ALB/listener/target group and security groups; one-month API logs. Rolling deployment allows 100–200% tasks. |
| `Images` and CDK asset prerequisites | Immutable ECR repository, scan-on-push, max 20 images, retained. Initial API image comes from CDK Docker asset publication to bootstrap ECR; the optional pipeline later uses `Images`. CDKToolkit roles/bucket/asset repository are prerequisites only if absent/incompatible—not automatically approved for creation. |
| `IncidentEvents`, `EventQueue`, `DeadLetters` | SNS topic → raw-message SQS subscription; encrypted queues, six-minute visibility, five receives before DLQ, 14-day DLQ retention and TLS policies. |
| `Worker`, `WorkerLogs`, SQS event mapping | Node 22 Lambda from `apps/api/src/lambda.ts`, private application subnets, 512 MiB, 50-second timeout, reserved concurrency 2, batch size 10 and partial-batch failures. This is the AWS worker target; the local long-running worker container is not deployed as another ECS service. |
| `ScheduleRole`, `EscalationTick` | Scheduler invokes worker every minute; up to three retries/300-second age and DLQ. |
| `DatabaseMigrator`, `MigrationLogs`, `MigrationProvider`, `SchemaMigration` | Private Node 22 administrative Lambda, 256 MiB/three-minute timeout; custom-resource provider and schema revision hash. Migrates SQL and grants restricted runtime role. No schema rollback on custom-resource Delete. |
| `Map`, `Routes`, `Places` | Three Amazon Location resources, each explicitly named `response-academic` in its own resource type; Esri map/style, route calculator and storage-use place index. |
| `OperationalAlerts`, `QueueBacklog`, `DeadLettersAlarm`, `WorkerErrors`, `DatabaseCpu`, `ApiErrors`, `OperationsDashboard`, `NotificationFailureMetric` | SNS email subscription, five alarms/actions, dashboard named `response-academic`, worker notification-failure log metric. Alert confirmation/delivery unverified. |
| `CostBudget` | Monthly budget named `response-academic`, helper supplies $30 threshold, Project-tag-filtered gross cost, 80% actual-spend email; no stop action. |
| `Analytics`, `AnalyticsCatalog`, `IncidentAnalytics`, `teamsAnalytics`, `resourcesAnalytics`, `AnalyticsWorkgroup` | **Included by the academic helper**: retained private S3 analytics bucket with 365-day lifecycle; Glue database `response_academic`, tables `incident_daily`, `teams_daily`, `resources_daily`; Athena workgroup `response-academic`, encrypted results and 1-GB/query cutoff. |
| `Build`, `DeliveryPipeline` | **Optional, not enabled by default**: privileged CodeBuild, V1 pipeline named `response-academic`, artifact bucket/KMS/roles, existing approved GitHub connection, manual approval and ECS action. No connection creation is defined here. |
| `SmsReceipts`, `SmsReceiptSubscription<n>` | **Optional, not selected**: receipt Lambda/log subscriptions for explicitly supplied existing SNS SMS log groups. SMS sending remains disabled. |
| Runtime, execution, migration, provider, schedule and optional pipeline IAM roles/policies | Generated by the constructs above; physical names and effective policies unknown until account/template review. |

### Hosting, configuration, health and dependencies

- Frontend code calls relative `/api/v1`. After an approved stack deployment, `scripts/publish-frontend.ps1` validates saved outputs against the live stack, builds `apps/web/dist`, creates a ZIP, requests an Amplify deployment/upload URL, uploads and starts publication to `dev`. **These are write operations and were not run.** Keep signed URLs in memory. Publication is manual; creating the Amplify app alone does not publish the UI.
- Initial CDK release builds the Docker asset and Lambda bundles; `Dockerfile` defaults to production and runs API as non-root `node`. The frontend is a separate artifact. `.dockerignore` excludes local environment/AWS credential files. Lambda asset hook copies RDS CA and, for the migrator, the `db` directory.
- Production env is Cognito, with matching APP_ORIGIN/API_ORIGIN, Cognito pool/client/domain, app DB and session secret ARNs, SNS topic, evidence bucket and Location names. Worker inherits API settings except AWS_REGION (provided by Lambda) and CA path. Analytics bucket is added to worker only. SMS=false. EVENT_TRANSPORT and NOTIFICATION_TRANSPORT rely on current runtime defaults/selection, not explicit environment settings in this version.
- RDS secrets are read at startup. API/worker use `response_app`; migrator reads owner credentials plus application secret and installs DML/sequence grants while revoking mutation of append-only audit/history and the migration ledger. Secrets/keys are not frontend variables. RDS TLS verification stays enabled; CA paths are `/app/certs/rds-global.pem` and `/var/task/certs/rds-global.pem`.
- API liveness `/api/v1/health` is separate from readiness `/api/v1/health/ready`; **current readiness is insufficient**, as documented above. ALB expects HTTP 200 and ECS has 90-second health grace. The reviewed explicit 10-second health timeout is absent. Dockerfile has no HEALTHCHECK. Compose `pg_isready` is an engine check for local migration bootstrapping, not application readiness.
- Current migrations use a transaction/advisory lock and ledger and contain only 001–007. The custom resource hashes those files, migrates and installs the restricted role. ECS depends on it. **Current worker/event schedule can race migration because the reviewed worker dependency/readiness gate is missing.** Even restored initial-deployment dependencies would not stop previously running workers during upgrades.
- Logs/alarms are defined, but their existence, ingestion and email delivery are unverified. Readiness success alone does not prove worker processing or correct schema in this checkout.

### Pipeline limitation

Source is explicitly `ArchiniPatil/Cloud-enabled-Disaster-Response-Management-System`, branch **main**, manual trigger (`triggerOnPush=false`). `buildspec.yml` installs, starts a local test DB, lints, runs tests/audit/build, builds/pushes an image and emits `imagedefinitions.json`. After approval, the pipeline updates **ECS only**. It does not run AWS schema migration, update the Lambda worker, deploy CDK changes, publish Amplify, bootstrap the first admin, populate operating jurisdictions/teams or perform live acceptance. Browser tests are not in the current buildspec. Ensure any later release uses the reviewed source revision, not merely whatever is on main.

## 4. Required permissions and roles

**All effective grants and deployment permission outcomes are UNKNOWN.** This is a source-derived permission inventory, not an instruction to grant wildcard administrative access or an approved least-privilege policy.

| Principal | Required scope to review |
|---|---|
| Read-only preflight principal | STS identity and project metadata describe/list actions for CloudFormation, EC2 AZ/network, ECS, ECR, RDS, Lambda, Cognito, S3, Amplify; optional IAM role/policy inspection and quotas/billing metadata. Secret values, object data, Lambda invocations and writes are unnecessary. |
| Deployer / CloudFormation execution / CDK bootstrap roles | Assume intended roles; CloudFormation stack/change-set lifecycle, asset S3/ECR publication, IAM create/update/attach/pass-role limited to project roles, provisioning permissions for every selected service in the inventory. Bootstrap may also require SSM/KMS/artifact-policy permissions. Existing bootstrap trust/boundaries must be inspected. |
| ECS task execution role | Pull the intended ECR image, ECR authorization token for runtime pull, and write API log streams. Token retrieval is needed for deployment/runtime, not this phase. |
| API task role | App/session Secrets Manager reads; SNS publish to its topic; evidence bucket read/write; Cognito AdminCreateUser/AdminGetUser/AdminDisableUser/AdminEnableUser/AdminUserGlobalSignOut on its pool; Location map/place/route calls on defined resources. No owner-secret read grant. |
| Worker Lambda role | SQS consumption/visibility/delete, app/session secrets, SNS publish, evidence/analytics bucket access; log/VPC ENI permissions. Optional SES SendEmail scoped to configured identity. |
| Migrator / custom-resource provider | Owner/app/session secret reads, VPC/log permissions, Cognito AdminGetUser for administrative bootstrap; provider invokes/inspects its migrator. Invocation can mutate DB/admin data and is excluded from preflight. |
| Scheduler role | Invoke its worker and send to its DLQ. |
| Optional pipeline/CodeBuild/action roles | Existing connection use, artifact S3/KMS, builds, ECR push/pull, ECS register/update/describe and PassRole for approved task/execution roles. Review generated policy scopes, conditions, trust and boundaries before enabling. |
| Operator / frontend publisher / initial admin bootstrap | Later Amplify deployment/upload/start permissions on the identified app; controlled administrative Lambda invoke; Cognito test-user enrollment; approved operational metadata/log access. All mutations require separate Phase 2 approval. |

CDK `evidence.grantReadWrite` is used for both API and worker and is broader than a narrowly scoped upload-only policy. Generated VPC/Lambda service permissions and optional pipeline PassRole/ECS scopes need least-privilege review from the correct release template. No IAM grant was added or broadened here.

Possible organization restrictions to check after session renewal: the historically denied CloudFormation/EC2 reads, region/service allowlists, role creation/passing, permission boundaries, service-linked roles, bootstrap trust, and account-plan service eligibility. Only AWS/organization administrators can confirm current policies. Do not bypass organization restrictions using another provisioning route or upgrade the account plan automatically.

## 5. Cost exposure and uncertainties

**VERIFIED — source:** one academic NAT gateway, internal ALB, Fargate desired 1/max 2 with temporary rolling overlap, RDS t4g.micro/20-GiB storage, Lambda scheduled work/concurrency 2, and the listed managed services. **UNKNOWN:** current prices, account eligibility, remaining credits, actual existing spend, traffic, taxes/transfer and teardown residue. No numeric cost estimate is asserted from historical figures.

Chargeable dimensions include NAT hours/data and public IPv4/EIP; ALB hours/LCUs; Fargate CPU/memory; RDS instance/storage/CPU-credit/backup/snapshot usage; Amplify hosting/builds/transfer; API Gateway requests; Cognito features/users; Location calls; S3 storage/requests/versions; ECR assets; Secrets Manager; CloudWatch logs/alarms/metrics/dashboard/insights; Lambda/SNS/SQS/Scheduler; analytics S3/Glue/Athena scans; optional CodeBuild/CodePipeline/KMS and SES. Managed data transfer and retained resources can continue charging after application use ends.

The historical $30-credit / 24-hour / $0-cash policy is not enforced by a shutdown scheduler. The monthly budget alerts at **80% actual gross tagged usage**, excludes credits/refunds, depends on cost-allocation tag activation and billing/email latency, and is **not a spending cap**. Athena's 1-GB per-query cutoff is not an account or daily cap. RDS, Cognito, evidence/analytics buckets, image repositories, logs and bootstrap assets may be retained. An approved teardown must inventory retained resources and data before deletion; logging out does not stop charges. No cleanup or billing-setting changes were performed.

## 6. Proposed safe order — requires separate approval, NOT EXECUTED

1. **Recover the correct reviewed source** containing auth/readiness/configuration/workflow fixes and migration 008; preserve this checkout until its relationship is resolved. Recheck the correct diff/artifacts and tests. Do not claim the previous results apply to HEAD eb9e622.
2. **Renew the AWS session and resolve the missing profile.** Obtain successful STS identity in ap-south-1. Inspect existing stack/bootstrap/resource metadata, account policy/quotas and current credits/costs. Identify exact create/update/replacement actions. Do not use a write as a permission probe.
3. **Present Phase 2 scope for approval:** actual account/region, corrected source revision, resource plan, cost window/monitoring/teardown owner, IAM roles and coordinated release/rollback. Bootstrap, change sets, stack deployment, backups, object/image uploads, publication and all live mutations require that separate approval. This preflight grants none.
4. If an existing DB is found, plan a controlled maintenance/write pause, pause old schedules/consumers, record queue/outbox positions and take an approved recoverable backup/snapshot plus object/configuration retention. Rehearse restoration to a separate database before release. Snapshot creation/storage can cost money and was not done here. For a genuinely new DB there is no prior application snapshot, but schema and recovery acceptance are still needed.
5. After approval and prerequisite inspection, create/reuse authorized bootstrap resources; publish the matched API image and worker/migrator bundles; provision network, DB, secrets, identity, queues/storage/hosting dependencies through the corrected coordinated stack. Ensure migrations/extensions/runtime grants finish before API **and worker consumers** start. Never seed fixture users in AWS. Migration 008 backfill must be reviewed for immediately overdue existing work.
6. Deploy matched API and worker code, verify complete schema readiness and actual worker heartbeat/progress, then publish the matched frontend using the manual Amplify process. Validate exact origins/callbacks/cookies. Enable/resume consumers deliberately; old workers are not automatically stopped by migration dependencies.
7. Enroll/verify the initial administrator with Cognito MFA, then use the restricted admin bootstrap operation. Configure real test users, jurisdictions, departments, teams and operational policies through protected paths. Confirm operations email subscription and budget delivery. Keep SMS disabled and real emergency contacts out of test workflows.
8. Run the live acceptance gates below, monitor, and execute only an approved teardown at the agreed end time. Inventory retained resources and actual account charges afterwards.

**Rollback:** keep previous known-good, security-fixed API/worker/frontend artifacts and protected backups. Stop writes/consumers on failure; prefer a forward fix. CloudFormation rollback, ECS circuit-breaker rollback or an image downgrade does not undo SQL, restore worker/frontend parity or reconcile queued events. Migration custom-resource Delete is a no-op; do not delete migration-ledger rows. If restore is needed, restore to a separate database, validate schema/TLS/app-role grants and data, reconcile post-snapshot writes/events/object versions, then explicitly switch the approved connection configuration. Preserve the failed database until retention decisions are approved. Never restore a known vulnerable release for convenience. **Live rollback, RDS restore and reconciliation are NOT CHECKED.**

Manual work omitted by the ECS-only pipeline: coordinated CDK/migration/worker rollout, migration/backup verification, frontend publication, initial Cognito/admin enrollment, operational configuration, alert confirmation, live acceptance, cost tracking and cleanup. The uncoordinated pipeline must not be used as the full-system release path.

## 7. Live acceptance gates — all NOT CHECKED

- Verified identity/effective IAM and actual stack/service/target health; schema readiness independent of liveness; CA/TLS and least-privilege database grants.
- Cognito registration/email verification/TOTP/login/refresh/logout/revocation; no fixture access; CSRF/cookies and same-origin API proxy through Amplify.
- Citizen/Authority/Rescuer/Admin scopes, jurisdiction and multi-team boundaries, incident creation/dispatch/arrival/cancellation/inability/resolution, transactional audit history and missing-resource 404.
- Persisted deadlines/backfill, worker restart/concurrency/retry/DLQ behavior and review-only expiry; no fabricated dispatch or notification outcomes.
- Private S3 upload/finalization/download authorization, Location map/place/route access, SNS/SQS/Scheduler delivery and alarms; optional SES verified sandbox/delivery path. No real SMS/emergency-service calls.
- Physical-device GPS consent, navigation continuity, permission denial, off-duty/logout/revocation and device/browser background limits; synthetic coordinates cannot establish field behavior.
- RDS backup/restore/failover, operational load, monitoring delivery, cost-tag visibility/current credits, teardown/retained-resource inventory. Evidence scanning/EXIF and distributed rate-limit risks remain in SECURITY.md.

## 8. Handoff and final diff

Only this previously missing documentation file was added in Phase 1. No implementation/configuration file, migration, credential file, repository branch or AWS resource was changed. `git diff --check` and final status inspection are the local review checks; no new test/build/deployment success is claimed.

**Next user action:** make the completed reviewed revision (including migration 008 and the missing review/configuration documents) available in this workspace, and refresh AWS access through secure environment/CLI settings while selecting an existing valid profile. Reply with the reviewed commit/branch identifier and confirmation that access is refreshed—never credentials. Then resume this same read-only preflight. Resource creation approval remains a separate later step.
