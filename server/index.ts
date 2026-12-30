import { requireClockRequest } from './request-context'
import { useRuntimeConfig } from 'nuxt/server'
import { ClockError, createClock, createRequiredClock, isValidTimeZone, timeZones, type ClockErrorCode, type ClockPort, type ClockSettings, type Reading, type ReadingSource } from '@nuxt-layers/clock/core'

/**
 * Call inside a Nitro request handler. Never caches a caller's clock,
 * settings or injected provider between requests.
 */
export function useServerClock(overrides: ClockSettings = {}, provider?: ClockPort) {
  requireClockRequest()
  if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides)) throw new ClockError('CLOCK_INVALID_CONFIG')
  const config = useRuntimeConfig()
  const defaults = config.public.clock as ClockSettings
  return createClock({ ...defaults, ...overrides }, provider)
}

/** Explicit provider-required variant; caller must separately enforce source assurance. */
export function useRequiredServerClock(provider: ClockPort | null | undefined, overrides: ClockSettings = {}) {
  requireClockRequest()
  if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides)) throw new ClockError('CLOCK_INVALID_CONFIG')
  const defaults = useRuntimeConfig().public.clock as ClockSettings
  return createRequiredClock(provider, { ...defaults, ...overrides })
}

export { serverTimeRuleProvenance, resolveServerLocalWithProvenance } from './provenance'

export { clockDiagnosticsRoute, createClockDiagnosticsHandler, readClockDiagnosticSample, CLOCK_DIAGNOSTICS_PERMISSION, CLOCK_DIAGNOSTICS_RESOURCE } from './diagnostics'
export type { ClockCaller, ClockDiagnosticsPorts, ClockRequestEvent } from './diagnostics'
export { clockPreferenceDefaults, clockSettingDeclarations, validateClockPreferences, validateClockSetting } from '@nuxt-layers/clock/settings'
export type { ClockPreferences } from '@nuxt-layers/clock/settings'

export { ClockError, createClock, isValidTimeZone, timeZones }
export type { ClockErrorCode, ClockPort, ClockSettings, Reading, ReadingSource }
