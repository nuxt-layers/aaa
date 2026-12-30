import { ClockError } from '@nuxt-layers/clock/core'

// The Nuxt-owned plugin binds Nitro's accessor at startup. No caller, provider,
// settings or event is retained here; every operation reads the current scope.
let currentRequest: (() => unknown) | undefined

/** Internal integration hook; not exported by any public package entry. */
export function bindClockRequestContext(accessor: () => unknown): void {
  currentRequest = accessor
}

/** Nitro owns request context; a caller-supplied event is never proof. */
export function requireClockRequest(): void {
  try {
    if (currentRequest?.()) return
  } catch { /* No active request, or async context is unavailable. */ }
  throw new ClockError('CLOCK_UNSUPPORTED_OPERATION')
}
