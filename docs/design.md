# Clock implementation notes

**Summary:** A dependency-free temporal core, separate Node provenance and optional Nuxt server and presentation integration. The public interface is defined only by [CONTRACT.md](../CONTRACT.md).

| Responsibility | Implementation |
|---|---|
| Public portable surface | `shared/public.ts` explicitly exports the documented operations and types; helpers in `shared/core.ts` remain private |
| Canonical values, arithmetic and provider-scoped clocks | `shared/core.ts`; `shared/temporal-more.ts` owns durations, intervals, periods and zone operations |
| Patterns and protocol interchange | `shared/pattern.ts`, `shared/interchange.ts` |
| Runtime checks and bounded formatters | `shared/temporal.ts`, `shared/intl.ts`, fixed common `shared/time-zones.ts`, generated from `scripts/time-zone-inventory.json` |
| Independent Node metadata and resolution | `server/node.ts`; no framework, HTTP, identity, synchronisation or persistence |
| Request-bound server functions | `server/index.ts`, `server/provenance.ts`, `server/request-context.ts`; the private Nitro plugin binds the public async request accessor at startup, keeping virtual runtime imports out of standalone consumers |
| Protected diagnostics | `server/diagnostics.ts` owns the declaration and structural binding; reusable current-authority application composition is required separately |
| Optional route registration | `integration/module.ts`, `server/diagnostics-route.ts`; missing access ports refuse startup |
| Settings, messages and error integration | `shared/settings.ts`, `shared/messages.ts`, `shared/error-normalisation.ts`; canonical source resources remain in `settings/`, `i18n/` and `help/` |
| Optional presentation | `app/`; imports the same compiled core and adapters as consumers so errors retain one class identity |

The build compiles the portable entries and their transitive modules, emits declarations and JSON resources, and finalises relative ESM specifiers. It uses the existing TypeScript compiler without a bundler or new runtime dependency. `dist/` is a required generated deliverable; compiler staging is disposable. Framework files remain Nuxt source contributions. Unit-test aliases select the explicit public source surface; independent packed-consumer checks deliberately use the real compiled exports without aliases.

The core does not import its consumers. Server request context uses the optional Nitro peer; standalone Node provenance does not. Infrastructure assurance, protected application authority, preferences and UI/theme composition remain with their documented owners. No persistent store or storage register is required.

Maintain the existing [test specification](test-specification.md) and [verification checklist](test-acceptance-evidence.md), including independent Node and Nuxt consumption, request-context rejection, settings and errors, browser parity and optional presentation. Do not infer acceptance from an implementation description.

Native presentation strings follow the selected runtime's CLDR data; exact comparisons belong to canonical values and temporal semantics. The common zone-name inventory is frozen and checked at import, without silent per-runtime filtering. The independent host serialises its SSR probe with Nuxt state and publishes independently computed browser results only after mounting. Browser acceptance uses same-runtime native formatting references while continuing exact semantic and common-inventory checks.
