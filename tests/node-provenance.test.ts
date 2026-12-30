import { describe, expect, it, vi } from 'vitest'
import * as node from '@nuxt-layers/clock/node'
import { ClockError } from '@nuxt-layers/clock/core'

describe('CLK-046/047 independent Node provenance', () => {
  it('exports only the two documented operations and actual runtime metadata', () => {
    expect(Object.keys(node).sort()).toEqual(['nodeTimeRuleProvenance', 'resolveNodeLocalWithProvenance'])
    const rules = node.nodeTimeRuleProvenance()
    expect(rules).toEqual({ runtime: 'node', nodeVersion: process.versions.node, v8Version: process.versions.v8, icuVersion: process.versions.icu ?? null, tzdbVersion: process.versions.tz ?? null, evidence: 'runtime-reported' })
    expect(Object.isFrozen(rules)).toBe(true)
  })

  it.each([
    ['2026-03-29T01:30:00', 'earlier', '2026-03-29T00:30:00+00:00[Europe/London]', '2026-03-29T00:30:00Z'],
    ['2026-03-29T01:30:00', 'later', '2026-03-29T02:30:00+01:00[Europe/London]', '2026-03-29T01:30:00Z'],
    ['2026-10-25T01:30:00', 'earlier', '2026-10-25T01:30:00+01:00[Europe/London]', '2026-10-25T00:30:00Z'],
    ['2026-10-25T01:30:00', 'later', '2026-10-25T01:30:00+00:00[Europe/London]', '2026-10-25T01:30:00Z'],
  ] as const)('retains local intent and explicit policy: %s %s', (local, policy, zoned, instant) => {
    const result = node.resolveNodeLocalWithProvenance(local, 'Europe/London', policy)
    expect(result).toEqual({ localDateTime: local, timeZone: 'Europe/London', disambiguation: policy, zonedDateTime: zoned, instant, rules: node.nodeTimeRuleProvenance() })
    expect(Object.isFrozen(result)).toBe(true)
  })

  it('preserves default rejection and stable errors', () => {
    for (const [local, code] of [['2026-03-29T01:30:00', 'CLOCK_NONEXISTENT_LOCAL_TIME'], ['2026-10-25T01:30:00', 'CLOCK_AMBIGUOUS_LOCAL_TIME']])
      expect(() => node.resolveNodeLocalWithProvenance(local!, 'Europe/London')).toThrowError(code)
    expect(() => node.resolveNodeLocalWithProvenance('invalid', 'UTC')).toThrowError(ClockError)
    expect(() => node.resolveNodeLocalWithProvenance('2026-11-05T12:00:00', 'UTC', 'unknown' as never)).toThrowError('CLOCK_INVALID_CONFIG')
  })

  it('reports unknown versions as null and refuses non-Node environments', () => {
    try {
      vi.stubGlobal('process', { versions: { node: 'test-node', v8: 'test-v8' } })
      expect(node.nodeTimeRuleProvenance()).toMatchObject({ icuVersion: null, tzdbVersion: null })
      vi.stubGlobal('process', undefined)
      expect(() => node.nodeTimeRuleProvenance()).toThrowError('CLOCK_UNSUPPORTED_OPERATION')
      expect(() => node.resolveNodeLocalWithProvenance('2026-11-05T12:00:00', 'UTC')).toThrowError('CLOCK_UNSUPPORTED_OPERATION')
    } finally { vi.unstubAllGlobals() }
  })
})
