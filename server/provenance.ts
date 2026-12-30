import { requireClockRequest } from './request-context'
import { nodeTimeRuleProvenance, resolveNodeLocalWithProvenance } from '@nuxt-layers/clock/node'
import type { Disambiguation, LocalDateTime } from '@nuxt-layers/clock/core'

/** Existing server interface retains its active-request requirement. */
export function serverTimeRuleProvenance() {
  requireClockRequest()
  return nodeTimeRuleProvenance()
}

export function resolveServerLocalWithProvenance(local: LocalDateTime, timeZone: string, disambiguation: Disambiguation = 'reject') {
  requireClockRequest()
  return resolveNodeLocalWithProvenance(local, timeZone, disambiguation)
}
