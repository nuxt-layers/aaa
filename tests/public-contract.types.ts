// Compile-only: tsc must reject these invalid public operands. Never execute this file.
import { createClock, parse, round, formatInterchange, formatRange, type ClockPort, type Reading } from '@nuxt-layers/clock/core'
const port: ClockPort = { now: () => '2026-11-05T00:00:00Z' }
const clock = createClock({}, port)
const reading: Reading = clock.read()
void reading
// @ts-expect-error only explicit supported kinds
parse('timestamp', '2026-11-05')
// @ts-expect-error no numeric coercion
parse('date', 20261105)
// @ts-expect-error unsupported rounding unit
round({kind:'time',value:'12:00:00'},'week')
// @ts-expect-error unknown interchange format
formatInterchange({kind:'instant',value:port.now()},'jwt')
// @ts-expect-error asynchronous provider is incompatible
createClock({}, {now:async () => port.now()})
// @ts-expect-error invalid hour cycle
createClock({hourCycle:'h25'})

import { nodeTimeRuleProvenance, resolveNodeLocalWithProvenance, type NodeRuleProvenance, type NodeProvenancedResolution } from '@nuxt-layers/clock/node'
const rules: NodeRuleProvenance = nodeTimeRuleProvenance()
const resolved: NodeProvenancedResolution = resolveNodeLocalWithProvenance('2026-11-05T12:00:00', 'UTC')
void rules
void resolved
// @ts-expect-error only supported disambiguation policies
resolveNodeLocalWithProvenance('2026-11-05T12:00:00', 'UTC', 'ignore')

// @ts-expect-error private formatter fallback parameters are not public
formatRange({kind:'date',value:'2026-11-05'}, {kind:'date',value:'2026-11-06'}, {}, 'fr-FR')
