# Clock developer guide

**Summary:** Use the portable core for temporal operations, add Nuxt integration where needed, and keep source assurance and application authority with their owners. [CONTRACT.md](../CONTRACT.md) defines the complete public interface.

## Contents

- [Choose an integration](#choose-an-integration)
- [Use explicit temporal values](#use-explicit-temporal-values)
- [Supply a clock](#supply-a-clock)
- [Compose Nuxt and diagnostics](#compose-nuxt-and-diagnostics)
- [Handle runtime and display differences](#handle-runtime-and-display-differences)
- [Maintain and verify](#maintain-and-verify)

## Choose an integration

![Clock integration boundaries](diagrams/integration.svg)

| Need | Public entry | Guidance |
|---|---|---|
| Temporal operations in Node or a bundled browser | `@nuxt-layers/clock/core` | Compiled JavaScript and declarations; no framework or provider required |
| Independent Node rule provenance | `@nuxt-layers/clock/node` | No Nuxt request context required |
| Nuxt composable | Package root in `extends`, then `useClock()` | Pass only authorised presentation preferences to the client |
| Request-bound server operations | `@nuxt-layers/clock/server` | Requires active Nitro request context and the contract's mode-specific peers |
| Settings, messages and error mapping | `/settings`, `/messages`, `/errors` | Error mapping needs Error Normalisation; settings and messages are independent |
| Optional diagnostics | `ClockDiagnostics` and the declared route ports | Protected host composition, UI and Theme Manager required |

Install and declare the dependencies for the selected mode using [Contract §1](../CONTRACT.md#1-install). The package root is the Nuxt layer; portable consumers import `/core` explicitly. Consume public entries rather than source files or internal helpers.

## Use explicit temporal values

```ts
import { createClock } from '@nuxt-layers/clock/core'

const clock = createClock({ locale: 'en-GB', timeZone: 'Europe/London' })
const date = clock.parse('date', '2026-11-05')
const display = clock.format(date)
const canonical = clock.serialise(date) // '2026-11-05'
```

Store and exchange canonical values. Use locale formatting for people, explicit patterns for a prescribed layout and interchange operations for protocol timestamps. Never parse a localised display string as a canonical value.

Local times require a zone and an explicit ambiguity policy when daylight saving makes them repeated or absent. The default refuses both. Calendar arithmetic and elapsed arithmetic answer different questions: a local calendar day need not contain 24 hours. See the operation tables in [Contract §5](../CONTRACT.md#5-client-and-server-functions).

## Supply a clock

```ts
import { createRequiredClock } from '@nuxt-layers/clock/core'

const clock = createRequiredClock({ now: () => '2026-11-05T14:30:00Z' })
const reading = clock.read()
```

Scope providers per instance, request or test. A missing callable provider is invalid configuration; a failed or invalid reading is provider unavailable. A required clock never falls back to another source. Pure conversions remain usable when its provider fails.

A valid reading remains `not-verified`. The consuming server operation must separately check Infrastructure's source assurance and freshness before making authoritative decisions. Clock does not synchronise time or certify a provider.

## Compose Nuxt and diagnostics

```ts
export default defineNuxtConfig({
  extends: ['@nuxt-layers/clock'],
  runtimeConfig: { public: { clock: { locale: 'en-GB', timeZone: 'UTC' } } },
})
```

Resolve scoped preferences server-side and pass only viewer-authorised values. Public runtime configuration is for shared public defaults, never another account's preferences. The layer enables Nitro async request context; server helpers reject calls outside a request.

Diagnostics is off by default. Follow [Contract §4](../CONTRACT.md#4-host-passes) for route ports and [§9](../CONTRACT.md#9-screens) for component composition, styling and slots. Reuse the declared protected handler; do not expose its internal sample operation directly. Missing required access ports refuse startup. Keep contextual help under the same access protection.

The [minimal host](../examples/minimal-host/README.md) demonstrates public composition with test doubles. Its authority and Configuration fixtures are not production providers. The [user guide](../help/user-guide.md) explains the workspace.

## Handle runtime and display differences

Runtime import requires native Temporal, Intl.DurationFormat and every name in Clock's fixed common zone inventory. `timeZones()` returns the same immutable list on every supported runtime. Validation of additional names remains runtime-specific; the list contains names, not bundled time-zone rules.

Native display strings can differ in spacing, punctuation, zone labels and calendar field order because engines ship different locale data. Canonical values, protocol encodings, explicit patterns, numeric offsets and temporal results retain their exact rules. A rule or offset disagreement is an incompatibility; changing text alone does not resolve it.

Preserve server-produced temporal text and effective preferences through initial hydration. Compute client-native previews after mounting. Do not suppress hydration warnings. Browser checks retain exact semantic and zone-list comparisons and compare localised text to independent Intl references in the same engine.

| Symptom | Action |
|---|---|
| Runtime refuses import | Check native features and common-zone recognition against [Contract §14](../CONTRACT.md#14-compatibility-and-versioning) |
| Invalid configuration | Check setting names, types, zone spelling and pattern grammar |
| Provider unavailable | Restore the selected provider; do not substitute browser or system time |
| Diagnostics has no access | Check authenticated caller and the host's authorisation decision |
| Server helpers reject a call | Call within an active Nitro request; use `/node` for independent provenance |
| Host appears to use old code | Refresh its installed local package snapshot through the root test commands |

## Maintain and verify

| Task | Reference |
|---|---|
| Ownership, source layout and distribution | [Implementation notes](design.md) |
| Required cases and acceptance criteria | [Test specification](test-specification.md) |
| Commands, recorded outcomes and outstanding evidence | [Acceptance evidence](test-acceptance-evidence.md) |
| Governing design and reviewed references | [Resources](../RESOURCES.md) |

Keep public behaviour, contract, declarations, tests and help consistent. Use the declared toolchain and genuine frozen locks. Regenerate tracked ESM and declarations with `pnpm build` only when authorised. Tests, builds and CI execution require authorisation; source inspection alone is not execution evidence. Zone inventory changes are reviewed through `scripts/time-zone-inventory.json` and regenerated with `node scripts/generate-time-zones.mjs`.
