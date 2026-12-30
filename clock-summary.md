# `@nuxt-layers/clock` — Repository Summary

*Source: CONTRACT.md, README.md and capability.json (status: **target-contract**, version 0.0.0; the contract describes the target surface, not verified released behaviour).*

## 1. What it offers

A Foundation capability giving dates, times, instants, durations, intervals and time zones one explicit, deterministic meaning across server and browser. It is a framework-free TypeScript core (`/core`) plus optional Nuxt integration.

- Canonical string values (`Instant`, `CalendarDate`, `ClockTime`, `LocalDateTime`, `ZonedDateTime`) with strict parsing and validation; no `Date` objects, no guessing.
- Explicit-pattern parsing/formatting and protocol interchange (RFC 3339, HTTP date, RFC 5322, ISO 8601 basic, ASN.1, epoch ms, numeric date).
- Calendar and elapsed arithmetic, durations, half-open intervals, calendar facts and periods.
- Time-zone and DST handling (explicit disambiguation), locale-aware formatting, relative and duration formatting, display calendars.
- Rule provenance (Node/ICU/tzdb versions) for DST resolutions.
- Injectable per-instance clock (`ClockPort`) for deterministic tests and trusted host time.
- Optional Nuxt composable, settings declarations, i18n messages, help pages, error catalogue and a protected diagnostics workspace/route.

**Not offered:** time synchronisation or assurance, scheduling, persistence, IAM, business deadlines, date pickers or pages.

## 2. Entry points

| Import | Needs | Runs in |
|---|---|---|
| `@nuxt-layers/clock/core` | nothing | server + browser |
| `/node` | nothing | Node only |
| `/messages`, `/settings` | nothing | server + browser |
| `/errors` | Error Normalisation | server + browser |
| `/server`, `/diagnostics-server` | Nuxt, Nitro, Error Normalisation | server request |
| `@nuxt-layers/clock` (layer) | Nuxt | server + browser |
| `<ClockDiagnostics>` | Nuxt, Error Normalisation, UI, Theme Manager | server + browser |
| `/tailwind.css`, `/i18n/en-GB.json`, `/settings/declarations.json`, `/help/*` | static | any |

## 3. API endpoints

| Method and path | Permission / resource | Responses |
|---|---|---|
| `GET /api/clock/diagnostics` (and `HEAD`) — **opt-in, off by default** | `clock.diagnostics.read` on `clock:diagnostics` | `200` diagnostic sample; `401` unauthenticated; `403` forbidden; `405` other method (`Allow: GET, HEAD`); `503` authority/provider unavailable; `500` |

Always `Cache-Control: no-store`; error bodies use the generic safe projection (distinguish by status). No CLI is provided. All other operations are in-process functions.

## 4. Type operations

**Value types:** `Instant`, `CalendarDate`, `ClockTime`, `LocalDateTime`, `ZonedDateTime`, `TemporalKind`, `Value {kind,value}`, `Duration {category,text}`, `Interval {kind,start,end}`, `Reading`, `ClockPort`, `ClockSettings`, `DisplayOptions`, `CalendarFacts`, `ZoneDescription`, `ClockError`/`ClockErrorCode`; unions for `Disambiguation`, `HourCycle`, `DisplayCalendar`, `PeriodUnit`, `RoundingUnit/Mode`, `RelativeUnit`, `ElapsedUnit`, `InterchangeFormat`, `PatternKind`.

| Group | Operations |
|---|---|
| Current time | `now()`, `read()` (instances only), `today(timeZone?)` |
| Parse / validate | `parse(kind, input)`, `isValid(kind, input)`, `serialise(value)`, `parsePattern(kind, input, pattern, options?)`, `parseInterchange(format, input)` |
| Format | `format(value, options?)`, `formatRange(a, b, options?)`, `formatRelative(value, reference, options?)`, `formatDuration(duration, options?)`, `formatPattern(value, pattern)`, `formatInterchange(value, format)`, `htmlDateTime(value\|duration)` |
| Zones | `toZone(instant, tz)`, `resolveLocal(local, tz, disambiguation?)`, `toInstant(zoned)`, `describeZone(tz, at, locale?)`, `transition(tz, at, 'next'\|'previous')`, `isValidTimeZone(tz)`, `timeZones()`, `runtimeZoneHint()` |
| Arithmetic / compare | `add(value, amount, options?)`, `compare(a, b)`, `difference(a, b, unit)`, `midpoint(a, b)`, `calendarDifference(a, b, unit)`, `round(value, unit, mode?)` |
| Durations | `parseDuration`, `isValidDuration`, `serialiseDuration`, `negateDuration`, `totalDuration`, `compareDurations` |
| Intervals | `parseInterval`, `isValidInterval`, `serialiseInterval`, `contains`, `overlaps`, `intersect`, `intervalLength` |
| Calendar | `calendarFacts(date)`, `periodOf(value, unit, options?)`, `civilDay(date, tz)` |
| Locale | `resolveLocale(requested?, fallback?)`, `displayCalendars` |
| Provenance | `serverTimeRuleProvenance()`, `resolveServerLocalWithProvenance(...)` (`/server`); `nodeTimeRuleProvenance()`, `resolveNodeLocalWithProvenance(...)` (`/node`) |
| Diagnostics | `readClockDiagnosticSample(options?)`, `createClockDiagnosticsHandler(ports)`, `clockDiagnosticsRoute`, `CLOCK_DIAGNOSTICS_PERMISSION`, `CLOCK_DIAGNOSTICS_RESOURCE` |
| Settings / errors / messages | `clockSettingDeclarations`, `clockPreferenceDefaults`, `validateClockPreferences`, `validateClockSetting`, `createClockSettingValidator`; `clockErrorCatalogue`, `normaliseClockFailure`, `clockErrorMessageKey`; `clockMessages`, `createClockMessages`, `createLocalisedClockMessages` |

**Errors** (`ClockError.code`): `CLOCK_INVALID_CONFIG`, `_INVALID_PATTERN`, `_INVALID_INPUT`, `_INVALID_TIME_ZONE`, `_AMBIGUOUS_LOCAL_TIME`, `_NONEXISTENT_LOCAL_TIME`, `_INCOMPATIBLE_TYPES`, `_UNSUPPORTED_OPERATION`, `_OUT_OF_RANGE`, `_PROVIDER_UNAVAILABLE`; route only: `_UNAUTHENTICATED`, `_FORBIDDEN`, `_AUTHORISATION_UNAVAILABLE`.

## 5. Commands a consuming module would call

```ts
// Install
// pnpm add @nuxt-layers/clock@github:nuxt-layers/clock#master

// Portable core
import { createClock, createRequiredClock, ClockError } from '@nuxt-layers/clock/core'
const clock = createClock({ timeZone: 'Europe/London' })
const date  = clock.parse('date', '2026-11-05')
clock.format(date)
const test  = createClock({}, { now: () => '2026-11-05T14:30:00.000Z' })       // deterministic time
const trusted = createRequiredClock(trustedProvider, { timeZone: 'UTC' })      // provider required

// Zones and DST
clock.resolveLocal('2026-10-25T01:30:00', 'Europe/London', 'later')
clock.toZone(clock.now(), 'Europe/London')
clock.add(date, { months: 1 })
clock.periodOf(date, 'week')

// Nuxt (nuxt.config.ts: extends: ['@nuxt-layers/clock'])
const c = useClock({ timeZone: 'Europe/London' })

// Server
import { useServerClock, useRequiredServerClock } from '@nuxt-layers/clock/server'
useServerClock().now()
useRequiredServerClock(trustedProvider).read()

// Independent Node worker
import { resolveNodeLocalWithProvenance } from '@nuxt-layers/clock/node'
resolveNodeLocalWithProvenance('2026-10-25T01:30:00', 'Europe/London', 'later')

// Diagnostics route (nuxt.config.ts)
// clock: { diagnostics: { route: true, ports: '~~/server/clock-ports' } }

// Error handling
try { clock.toZone(i, z) } catch (e) { if (e instanceof ClockError) e.code }
```

## 6. Inputs expected

**Operation inputs**
- Canonical strings only: instants `…Z`, dates `YYYY-MM-DD`, times `HH:mm:ss[.f]`, local date-times, zoned values `…+00:00[Europe/London]`; ISO 8601 durations and intervals.
- IANA zone names (never UTC-offset inference), BCP 47 locales, explicit patterns/interchange format names.
- Limits: text ≤ 256 chars, pattern ≤ 128, zone/locale ≤ 64; years 0001–9999.

**Settings** (`runtimeConfig.public.clock` or Configuration; scopes deployment/tenant/group)

| Key | Default |
|---|---|
| `clock.locale` | `en-GB` |
| `clock.timeZone` | `UTC` |
| `clock.hourCycle` | `h23` |
| `clock.firstDayOfWeek` | `1` |
| `clock.calendar` | `gregory` |
| `clock.datePattern` / `timePattern` / `dateTimePattern` | `dd/MM/yyyy` / `HH:mm:ss` / `dd/MM/yyyy HH:mm:ss` |
| `clock.diagnostics.route` | `false` (deployment only) |

Invalid settings throw `CLOCK_INVALID_CONFIG`. Precedence: call option > instance setting > viewer (Profile) > group > tenant > deployment > default.

**Host-supplied**
- `ClockPort { now(): string }` — synchronous, returns a valid UTC instant, scoped per request or test; mandatory for the provider-required clock (otherwise the system clock is used and readings are `not-verified`).
- `ClockDiagnosticsPorts` (only if the route is enabled): `resolveCaller(event)`, `decide(caller, action, resource)`; optional `resolvePreferences(event, caller)` and `provider`.
- Optional peers: Error Normalisation (schema 1; required for `/errors`, `/server`, diagnostics), Configuration, UI and Theme Manager (workspace only).

**Runtime:** native `Temporal`, `Intl` (including duration formatting) and IANA tz data 2024b or later; Nitro async context for server integration.
