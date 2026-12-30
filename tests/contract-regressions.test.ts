import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { add, createClock, parse, parseDuration, resolveLocal } from '@nuxt-layers/clock/core'
import { validateClockSetting } from '@nuxt-layers/clock/settings'

describe('CLK-005/010/019/039/042/063 contract reconciliation', () => {
  it('keeps all sixteen consumer-contract sections in ADR-0012 order', () => {
    const contract = readFileSync(new URL('../CONTRACT.md', import.meta.url), 'utf8')
    expect([...contract.matchAll(/^## (.+)$/gm)].map(x => x[1])).toEqual([
      '1. Install', '2. Operational requirements', '3. Settings', '4. Host passes',
      '5. Client and server functions', '6. API endpoints and typed operations',
      '7. Error codes', '8. Permissions', '9. Screens', '10. Headless surface',
      '11. Behaviour', '12. Security and privacy', '13. Contracts consumed and provided',
      '14. Compatibility and versioning', '15. Test doubles', '16. Important considerations',
    ])
  })

  it('rejects bad factory settings with the settings error vocabulary', () => {
    for (const value of [null, false, 42, [], {}]) {
      for (const key of ['locale', 'timeZone', 'hourCycle', 'calendar', 'firstDayOfWeek']) {
        expect(() => createClock({ [key]: value } as never)).toThrowError('CLOCK_INVALID_CONFIG')
        expect(() => validateClockSetting('clock.' + key, value)).toThrowError('CLOCK_INVALID_CONFIG')
      }
    }
    expect(() => createClock({ timeZone: '+01:00' })).toThrowError('CLOCK_INVALID_CONFIG')
  })

  it('rejects unknown disambiguation in resolution and arithmetic', () => {
    expect(() => resolveLocal('2026-11-05T12:00:00', 'UTC', 'unknown' as never)).toThrowError('CLOCK_INVALID_CONFIG')
    for (const kind of ['date', 'zonedDateTime'] as const) {
      const value = parse(kind, kind === 'date' ? '2026-11-05' : '2026-11-05T12:00:00+00:00[UTC]')
      expect(() => add(value, { days: 1 }, { disambiguation: 'unknown' as never })).toThrowError('CLOCK_INVALID_CONFIG')
    }
  })

  it('rejects line-ending suffixes, unknown inherited kinds and fractional duration overflow', () => {
    for (const kind of ['toString', 'constructor', '__proto__'])
      expect(() => parse(kind as never, '2026-11-05')).toThrowError('CLOCK_INVALID_INPUT')
    for (const suffix of ['\n', '\r', '\r\n', '\u2028', '\u2029']) {
      expect(() => parse('date', '2026-11-05' + suffix)).toThrowError('CLOCK_INVALID_INPUT')
      expect(() => parseDuration('PT1S' + suffix)).toThrowError('CLOCK_INVALID_INPUT')
    }
    for (const sign of ['', '-']) {
      expect(parseDuration(sign + 'PT315537897600.000000000S').category).toBe('elapsed')
      expect(() => parseDuration(sign + 'PT315537897600.000000001S')).toThrowError('CLOCK_INVALID_INPUT')
    }
  })
})
