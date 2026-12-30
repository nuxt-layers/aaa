import { useRuntimeConfig } from '#imports'
import { ClockError, createClock, type ClockPort, type ClockSettings } from '@nuxt-layers/clock/core'

/**
 * Uses the same public defaults during SSR and hydration.
 * Callers may override preferences without mutating application-wide settings.
 */
export function useClock(overrides: ClockSettings = {}, provider?: ClockPort) {
  if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides)) throw new ClockError('CLOCK_INVALID_CONFIG')
  const config = useRuntimeConfig()
  const defaults = config.public.clock as ClockSettings
  return createClock({ ...defaults, ...overrides }, provider)
}
