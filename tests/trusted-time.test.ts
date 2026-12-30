import { describe, expect, it, vi } from 'vitest'
import { ClockError, createClock, createRequiredClock, parse } from '../shared/core'
import { resolveServerLocalWithProvenance, serverTimeRuleProvenance } from '../server/provenance'
import { useServerClock, useRequiredServerClock, readClockDiagnosticSample, createClockDiagnosticsHandler } from '../server/index'

describe('explicit trusted host provider', () => {
  const instant = '2026-11-30T18:33:00.123456789Z'

  it('does not change the accepted clock or the provider value', () => {
    const clock = createRequiredClock({ now: () => instant }, { timeZone: 'Europe/London' })
    expect(clock.now()).toBe(instant)
    expect(clock.today()).toBe('2026-11-30')
    expect(createClock().now()).toMatch(/Z$/)
  })

  it('refuses an absent provider instead of falling back to system time', () => {
    for (const provider of [null, undefined]) {
      expect(() => createRequiredClock(provider)).toThrowError('CLOCK_INVALID_CONFIG')
    }
  })

  it('fails explicitly when a required reading is invalid or the provider fails', () => {
    const invalid = createRequiredClock({ now: () => 'not an instant' })
    const unavailable = createRequiredClock({ now: () => { throw new Error('source unavailable') } })
    expect(() => invalid.now()).toThrowError(ClockError)
    expect(() => invalid.now()).toThrowError('CLOCK_PROVIDER_UNAVAILABLE')
    expect(() => unavailable.now()).toThrowError('CLOCK_PROVIDER_UNAVAILABLE')
    expect(() => unavailable.today()).toThrowError('CLOCK_PROVIDER_UNAVAILABLE')
    expect(unavailable.parse('date', '2026-11-30')).toEqual(parse('date', '2026-11-30'))
  })

  it('keeps absolute protocol conversions available during an outage', () => {
    let reads = 0
    const clock = createRequiredClock({ now: () => {
      reads++
      throw new Error('source unavailable')
    } })
    const value = { kind: 'instant', value: '2026-11-08T17:00:00Z' } as const
    for (const format of ['rfc3339', 'numericDate', 'epochMilliseconds', 'httpDate', 'rfc5322', 'iso8601Basic', 'asn1UtcTime', 'asn1GeneralizedTime'] as const) {
      expect(clock.parseInterchange(format, clock.formatInterchange(value, format))).toEqual(value)
    }
    expect(clock.parseInterchange('httpDate', 'Sun Nov  6 08:49:37 1994').value).toBe('1994-11-06T08:49:37Z')
    expect(() => clock.parseInterchange('httpDate', 'invalid')).toThrowError('CLOCK_INVALID_INPUT')
    expect(() => clock.parseInterchange('unsupported' as never, 0)).toThrowError('CLOCK_UNSUPPORTED_OPERATION')
    expect(reads).toBe(0)
    expect(() => clock.parseInterchange('httpDate', 'Sunday, 06-Nov-94 08:49:37 GMT')).toThrowError('CLOCK_PROVIDER_UNAVAILABLE')
    expect(reads).toBe(1)
  })

  it('keeps providers isolated and does not claim monotonic wall time', () => {
    let current = instant
    const first = createRequiredClock({ now: () => current })
    const second = createRequiredClock({ now: () => '2026-01-01T00:00:00Z' })
    expect(first.now()).toBe(instant)
    current = '2026-11-30T18:32:59Z'
    expect(first.now()).toBe(current)
    expect(second.now()).toBe('2026-01-01T00:00:00Z')
  })
})

describe('CLK-047 server request boundary', () => {
  it('rejects all request-dependent server operations outside an active request', () => {
    expect(() => useServerClock()).toThrowError('CLOCK_UNSUPPORTED_OPERATION')
    expect(() => useRequiredServerClock({ now: () => '2026-11-05T00:00:00Z' })).toThrowError('CLOCK_UNSUPPORTED_OPERATION')
    expect(() => readClockDiagnosticSample()).toThrowError('CLOCK_UNSUPPORTED_OPERATION')
    expect(() => serverTimeRuleProvenance()).toThrowError('CLOCK_UNSUPPORTED_OPERATION')
    expect(() => resolveServerLocalWithProvenance('2026-11-05T12:00:00','UTC')).toThrowError('CLOCK_UNSUPPORTED_OPERATION')
  })

  it('permits startup binding construction but refuses execution without request context', async () => {
    const resolveCaller = vi.fn(() => ({ tenantId: null, subjectId: 'operator', assurance: 'test' }))
    const decide = vi.fn(() => ({ allowed: true }))
    const handler = createClockDiagnosticsHandler({ resolveCaller, decide })
    await expect(handler({ method: 'GET' })).rejects.toThrowError('CLOCK_UNSUPPORTED_OPERATION')
    expect(resolveCaller).not.toHaveBeenCalled()
    expect(decide).not.toHaveBeenCalled()
  })
})
