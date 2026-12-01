# Source package reconciliation — 29 October 2026

## Historical Task 1 package record

This document records the **29 October auth-only archive**, which is retained unchanged. It is not the current release inventory. The Task 4 package includes Task 2/3 fixes and migration 008; see [RELEASE_VERIFICATION.md](RELEASE_VERIFICATION.md) for current package evidence. References below to absent migration 008 or pending workflow repairs apply only to that earlier archive.


Scope: repair the source distribution and establish a local demo-authentication verification baseline. This is not the missing database-readiness, production-configuration or emergency-workflow implementation, nor a deployment-readiness approval. Migration 008 is not present; migrations 001–007 are preserved.

## Provenance and the reported missing lockfile

Authoritative working root: `/workspace/Cloud-enabled-Disaster-Response-Management-System`, branch `work`, base revision `eb9e622e5c09fce799509efd90cf1984f8587c72`, with the existing uncommitted security repair retained. This Linux environment cannot access either Windows folder. No Windows file was inspected or changed remotely.

Both user uploads were inspected directly without extracting over the project:

| Upload | Files | SHA-256 |
|---|---:|---|
| `Response-Local (1).zip` | 123 | `605a2c064d0960472cfa42bf5675e6fa7fab41fd602dd1e423ba84aea0538703` |
| `Response-Local-DemoAuth-Repair-PENDING-VERIFICATION.zip` | 126 | `49f88819c35dada51bebbbb32f6804b0125857956e58c7d2d549f822028cf5e5` |

**Both contain `Response/package-lock.json`.** Its bytes match the workspace lock exactly: SHA-256 `be61276c93065e57793366acc852d5c1062a55930a14cc89129954b5ff5819c7`. Root `package.json` is also identical across all three. Dependency/dev-dependency/workspace/engine metadata matches lockfile v3 at the root and for both workspaces. The web startup script differs but has no dependency change and does not require lockfile regeneration. No manifest or lockfile was regenerated or replaced. The missing-file error in the inaccessible Windows extraction cannot be attributed conclusively to these uploaded archives; verify the extracted `Response` subfolder rather than its parent.

The uploaded pending repair is a different, partially verified implementation. It retains the `vite --host 0.0.0.0` npm override, checks the API boundary after preflight handling, and lacks the workspace's refresh-material/session-mode isolation and callback/fixture-profile restrictions. Those stronger workspace protections are retained. Its six extra integration tests and Cognito cookie assertion are merged unchanged. Its helper test cases are preserved against the shared active API/Vite implementation in `tests/local-access-metadata.test.ts`, rather than shipping a second unused helper. Its three additional proxy metadata checks and valid 127/8 loopback support are merged and regression-tested.

Before edits, 127 source/config/documentation files plus the working diff/status were backed up to `/workspace/task1-backup-20261029`. Uploaded ZIPs, old exports and original project data remain unchanged. Only new dedicated local `_test` databases were used for tests; no original database or volume was reset/deleted.

## Verification

Environment: Linux, Node 24.19.0, npm 11.9.0, local PostgreSQL 16/PostGIS 3.5 and Chromium. Remote socket peers are simulated only inside tests on loopback listeners; HTTP, Vite proxying and database/session operations are real local operations. Native Windows and live AWS/Cognito are not verified.

Logs are under `.local/task1-*.log` in the working root and excluded from the source ZIP.

| Check | Actual result |
|---|---|
| Manifest/lock metadata and archive comparison | **PASS**; root and both workspaces match, identical lock in both uploads and source. |
| Workspace locked install / dependency tree | **PASS**; 391 packages in 12s using writable cache; `npm ls --all` exit 0. Initial default-cache failure is recorded below. |
| Focused regressions | **PASS**, 69/69, two files, 3.25s, no skips. |
| Full suite | **PASS**, 122/122, four files, 13.61s, no skips. |
| Browser suite | **PASS**, 11/11, 1.4m, local Chromium and separate test database. |
| TypeScript / lint | **PASS**, each exit 0. |
| Production build | **PASS**, exit 0; web/API/worker/Lambda/migration bundles built. Existing large MapLibre chunk warning remains. |
| Local smoke against built API | **PASS**, exit 0; healthy-schema readiness, citizen cookie login, scoped incident list and logout. This does not test the known missing-schema readiness defect. |
| Candidate archive extraction / clean install | **PASS**, 129 source files; manifests and unchanged lock present; 391 packages in 10s. |
| Security suite from extracted candidate | **PASS**, 69/69, two files, 3.58s, no skips. |
| Working diff / package content checks | **PASS**; no unrelated source/dependency/migration changes, unsafe archive paths, private-key/AWS-key markers, actual env files or generated dependency/build/cache content. |
| Windows / physical devices / live AWS/Cognito | **NOT RUN**; this environment cannot establish these results. |

The final ZIP is `/workspace/exports/Response-Local-DemoAuth-Linux-Verified-2026-10-29.zip`. Its adjacent `.manifest.json` lists byte size, ZIP SHA-256 and every packaged file hash. The adjacent `.verification.json` records the fresh installation result for that exact final ZIP after the documentation is included. Download support depends on the chat client; a local export path alone is not proof of successful transfer to Windows.

Initial installation with npm's default cache failed with `ENOENT: no such file or directory, mkdir '/home/agent/.npm/_cacache'`; npm also emitted tarball retry warnings. The first attempted security invocation could not start for the same cache/dependency problem. Retrying `npm ci --cache .local/npm-cache --no-audit --no-fund` succeeded with 391 packages in 12 seconds and the lockfile unchanged. `npm ls --all` passed. No `npm audit fix`, dependency updates, integrity bypass or ignored install scripts were used. `--no-audit` suppresses the advisory request, not integrity validation; no vulnerability-audit result is claimed.

Before the compatibility/proxy-header merge, the expanded focused suite recorded **9 failed / 60 passed**: three unit proxy-header failures, three HTTP proxy-header login failures, two Vite dev/preview proxy failures, and one valid 127/8 loopback compatibility failure. Assertions were retained; fixes were made in the shared guard. These failures are not counted as passing runs.

## Package contents and local use

The deliverable contains a single `Response/` directory, root and workspace manifests, the unchanged verified lockfile, all source/tests/documentation, migrations 001–007, infrastructure/deployment files and `.env.example` / `.env.demo.example`. It excludes dependencies, build output, caches, Git metadata, historical downloadable archives, actual environment files, credentials and private keys. The archive is checked for unsafe paths, symlinks, forbidden file categories and private-key/AWS-key markers. These checks do not constitute an exhaustive security audit.

Extract into a new folder without replacing the original project. Open the inner `Response` folder in VS Code. Node 22 or later and Docker Desktop with Linux containers are required. From that folder:

```powershell
Test-Path .\package.json
Test-Path .\package-lock.json
npm ci --cache .local/npm-cache
npm run setup:demo
npm run dev:demo
```

Open `http://localhost:5173`. Keep local fixture ports private; do not expose or tunnel them. Normal Cognito startup remains separate and requires real provider configuration. After stopping the development app, verification commands are:

```powershell
npx vitest run tests/local-access.test.ts tests/local-access-metadata.test.ts
npm test
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

Tests reset their dedicated database (`response_test` by default, or `TEST_DATABASE_URL` ending in `_test`). Browser tests add labeled data to their configured database; use a disposable local database for isolated verification. `setup:demo` intentionally migrates/seeds the local demo database and installs dependencies; merely extracting this package does not modify any database. No source editing is required.

## Changes in this task

- `packages/core/src/local-access.ts`: merge three proxy headers and validated 127/8 loopback compatibility without trusting forwarded identity.
- `tests/local-access.test.ts`: add five proxy header cases (39 cases total) and dev/preview checks for the three uploaded repair headers; retain existing assertions.
- `tests/local-access-metadata.test.ts` (new): 30 cases preserving uploaded helper coverage against the active shared guard.
- `tests/integration.test.ts`: retain the uploaded repair's six additional API tests and Cognito fixture-cookie rejection assertion; existing tests unchanged.
- `docs/DEMO_AUTH_REPAIR.md`, `docs/SECURITY.md`: describe reconciliation and refer to this record, preserving historical results.
- `docs/TESTING.md`, `docs/IMPLEMENTATION_STATUS.md`: record current results and scope.
- `docs/PACKAGE_VERIFICATION.md` (new): provenance, package contents, install instructions, results and limitations.

All other previously present workspace changes are retained; the original 15-file security repair remains in the package. No database, migration, environment-secret, dependency, UI, authorization, deployment-provider or AWS-resource changes were made in this task.

## Remaining limitations

- Native Windows installation/PowerShell execution and physical remote clients/devices: NOT RUN here.
- Live Cognito login/refresh/logout, AWS integrations and deployment: NOT RUN; no AWS operations performed.
- A transparent local relay stripping identifying metadata is indistinguishable from a trusted local process; never tunnel fixture ports.
- Database readiness/production validation and emergency-workflow defects remain for later tasks. This is a complete source package for the current auth-only baseline, not a fully repaired production emergency system.
