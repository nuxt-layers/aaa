import * as core from './core'
import type { Value, DisplayOptions, RelativeOptions, Duration, DurationStyle, Instant, ZoneDescription } from './core'

/** The portable public surface. Implementation helpers stay package-private. */
export {
  ClockError, createClock, createRequiredClock, displayCalendars,
  now, today, parse, isValid, serialise, toZone, toInstant, resolveLocal,
  add, compare, difference, midpoint, format,
  htmlDateTime, resolveLocale, formatPattern, parsePattern,
  formatInterchange, parseInterchange, isValidTimeZone, timeZones,
  parseDuration, isValidDuration, serialiseDuration, negateDuration,
  totalDuration, compareDurations, parseInterval, isValidInterval,
  serialiseInterval, contains, overlaps, intersect, intervalLength,
  calendarFacts, calendarDifference, periodOf, civilDay, round,
  transition, runtimeZoneHint,
} from './core'
export type {
  Instant, CalendarDate, ClockTime, LocalDateTime, ZonedDateTime, TemporalKind,
  Value, Disambiguation, DateUnits, TimeUnits, ArithmeticOptions, Amount,
  DisplayCalendar, HourCycle, DisplayOptions, ClockPort, ClockSettings,
  ReadingSource, Reading, ClockInstance, ClockErrorCode, ElapsedUnit, PatternKind,
  PatternOptions, InterchangeFormat, CalendarFacts, CalendarUnit, Duration,
  DurationCategory, DurationStyle, Interval, IntervalKind, PeriodUnit,
  RelativeOptions, RelativeUnit, RoundingMode, RoundingUnit, ZoneDescription,
} from './core'

// Internal locale fallback parameters are not part of the public call signatures.
export function formatRange(a: Value, b: Value, options?: DisplayOptions): string {
  return core.formatRange(a, b, options)
}
export function formatRelative(value: Value, reference: Value, options?: RelativeOptions): string {
  return core.formatRelative(value, reference, options)
}
export function formatDuration(duration: Duration, options?: { locale?: string; style?: DurationStyle }): string {
  return core.formatDuration(duration, options)
}
export function describeZone(timeZone: string, at: Instant, locale?: string): ZoneDescription {
  return core.describeZone(timeZone, at, locale)
}
