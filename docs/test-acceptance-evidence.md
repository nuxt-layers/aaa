# Clock executable acceptance evidence

Companion to [test-specification.md](test-specification.md). This is an execution checklist and evidence inventory, not an alternative requirements source or a claim of passed tests.

## Execution

Use the accepted toolchain and genuine locks. Use frozen root and minimal-host installs. The generated `dist/` distribution is tracked; regenerate it with `pnpm build` after source changes. Regenerate locks through the package manager only when dependency declarations change; never hand-edit them. Run from the repository root after authorised dependency installation. Existing quality workflow runs the normal Vitest, typecheck, minimal host and browser checks. Dedicated commands: `pnpm test:unit`, `pnpm test:contract`, `pnpm test:types`, `pnpm test:architecture`, `pnpm test:security`, `pnpm test:nuxt`, `pnpm test:browser`, `pnpm test:consumer`, `pnpm test:performance`, `pnpm test:traceability`. The browser harness installs missing selected Playwright binaries into `.cache/playwright` outside `node_modules`, so refreshing the local package preserves them. An explicit non-zero `PLAYWRIGHT_BROWSERS_PATH` is resolved from the repository root. Browser results are collected for every selected engine; successful server probes are summarised instead of printing the full zone list. `pnpm test:all` sequences applicable automated commands, stopping on failure. The minimal host consumes an installed `file:../..` package snapshot. `test:nuxt` and `test:browser` refresh that snapshot with a forced frozen installation so a Git update cannot leave the host testing older source or omit newly added files. Consumer verification performs package-manager operations in a disposable outside-workspace directory. Performance runs separately on the specified reference runner, not in the ordinary test suite.

Record revision, actual runtime and dependency versions, genuine lockfile, per-case outputs and environment. `test:traceability` creates a planned evidence inventory only; it cannot establish passed cases. Preserve raw Vitest/Playwright/benchmark outputs. Record failed, blocked and unassessed cases explicitly. Coverage collection requires a compatible approved coverage provider; the current repository does not declare one. Do not install unapproved dependencies or infer statement/branch/function coverage from passing tests. Until source-mapped TS/Vue coverage and thresholds are demonstrated, coverage acceptance remains outstanding.

## Required manual and additional evidence

| IDs | Evidence to record | Status |
|---|---|---|
| CLK-045/054 | Verify protected help delivery, public client bundle exclusion, no private data and applicable ASVS controls in supported composition | Not assessed |
| CLK-060 | Desktop/tablet/mobile, light/dark, zoom/reflow, visible focus, keyboard traversal, accessible names, screen-reader announcements, contrast, touch, error association, locale and owner visual review; record actual tools, findings and fixes | Not assessed |
| CLK-061/062 | Packed consumer, Nuxt and three-browser checks passed locally; retain results for accepted runtime/mode matrix review | Local execution passed; formal matrix review pending |
| CLK-064/065/066 | Reference-runner metrics, complete max-length input class inventory, diagnostic timing per status excluding port time, formatter LRU eviction and cache key review | Three local performance checks passed; additional evidence pending |
| CLK-067 | Dependency/schema/lockfile review, approved toolchain alignment, fixture-only exposure, no external business responsibilities | Not assessed |
| CLK-068 | Later integrated host with real Infrastructure UTC assurance, IAM and Configuration/Profile. External G4, not a Clock-local test | Deferred |

## Known scope limitations

The recorded run covers the candidate below. The development structural protected binding does not establish real application-composition authority. Broader context-change modes, source-mapped coverage and complete benchmark input classes still require evidence. Set `CLOCK_REFERENCE_BENCHMARK=1` when executing the real-request suite on the reference runner to enforce diagnostic status-path timing assertions. Subsequent code changes require affected verification again.

No operational host deployment, real UTC provisioning, IAM decision implementation or external domain business rules are included.

## Current owner-local execution

The owner supplied successful output for candidate `ae7eadcccd8188ec82d2ace211cfd5849a6c46c2` on 29 December 2026. Environment: Windows 11, Node 26.14.0, pnpm 12.25.1, ICU 78.3, tzdb 2026e, Intel Core i9-14900HX. These are owner-executed results; the assistant ran no tests.

| Command group | Observed result |
|---|---|
| `test` | 18 files, 199 tests passed |
| `test:types` | TypeScript check passed |
| `test:architecture` | Six tests passed; host composition 48/50 lines |
| `test:nuxt` | 18 tests passed after frozen package refresh |
| `test:browser` | Production build and Chromium 159.0.8154.6, Firefox 159.0 and WebKit 27.2 passed, including automated diagnostics presentation checks |
| `test:consumer` | Independent packed JS/declarations/resources passed; missing native features and missing common-zone support refused as expected |
| `test:performance` | Three checks passed locally; 100,000 mixed operations in 724.7499 ms |
| `test:traceability` | 68 requirement groups inventoried; this is not passed coverage evidence |

Browser execution retained exact temporal semantics and the common zone inventory, checked native text against independent same-runtime Intl references, and reported no hydration mismatch. The common inventory is `2026e-common.1`: 407 names; America/Coyhaique remains excluded until recognised by every supported engine. The governing amendment is recorded in RESOURCES.md.

These results replace the earlier browser failures. They do not establish manual WCAG/visual acceptance, source-mapped coverage, reference-runner performance or real-provider integrated acceptance. The additional evidence table above remains applicable.

## Acceptance gates

| Gate | Disposition |
|---|---|
| G1 — conceptual design | Owner approved the native-display/common-zone amendment; protected architecture merge remains pending |
| G2 — implementation | Candidate implemented and documented; owner review and formal acceptance remain separate |
| G3 — independent artefact | All eight owner-local command groups passed on the recorded candidate; additional evidence above remains outstanding |
| G4 — integrated application | Deferred: real authority, Infrastructure assurance and effective host settings remain host acceptance work |

Delivery branch: `codex/clock-contract-reconciliation-20261229`. No merge or release is authorised by these results.
