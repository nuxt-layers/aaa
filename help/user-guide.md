# Clock diagnostics user guide

**Summary:** Inspect server readings and preview date/time behaviour without changing settings or the time source. The host must authorise access to the workspace and its help.

## Contents

| Task | Contextual help |
|---|---|
| Open the workspace and navigate its sections | [Diagnostics](en-GB/clock.diagnostics.md) |
| Read sample states and compare clocks | [Overview](en-GB/clock.diagnostics.overview.md) |
| Preview locale, zone, calendar and patterns | [Preferences](en-GB/clock.diagnostics.preferences.md) |
| Understand source assurance and runtime evidence | [Assurance](en-GB/clock.diagnostics.assurance.md) |
| Explore daylight saving, arithmetic and protocols | [Verification facilities](en-GB/clock.diagnostics.facilities.md) |

## Read the server sample

Open the host application's Clock diagnostics workspace. In **Overview**, wait for a server sample or select **Refresh server sample**. The selected-zone display converts that same sample; browser comparison shows your device separately.

![How to interpret a server sample](diagrams/sample-states.svg)

| State | Meaning and action |
|---|---|
| Checking | A sample has not yet arrived; wait for the request |
| Observed | The last request succeeded; the value is an observation, not a continuously advancing trusted clock |
| Stale | A request failed after a successful sample; the earlier value remains labelled for reference |
| Unavailable | No successful sample is available; retry or contact the host operator |
| No access | The host refused access; server values and preview preferences are cleared |

A stale value is never current time. The browser/server difference includes request delay and is not evidence of synchronisation. Clock never replaces a failed server reading with your device's clock.

## Preview without saving

Under **Preferences**, choose a locale, time zone, hour cycle, display calendar, week start or supported pattern. Search narrows the common zone list. **Reset to server values** restores the latest sample's preferences. Changes are local and disappear when the workspace is removed; use your application's settings to save preferences.

Different browsers can show different spacing, zone labels or calendar field order for the same value. The underlying instant and numeric offset still have their defined meaning. A zone absent from the common list is not guaranteed across supported browsers.

## Interpret assurance and failures

Every Clock sample is **not verified**, including a synchronised server's reading. Infrastructure evidence, when the host supplies it, is separate. A newer runtime or time-zone rule set can change future local-time resolution; record the reported provenance when investigating differences.

Failures show a localised explanation and a Clock error code. Invalid input requires correction; provider failure requires restoring the selected source. If access is lost, ask the host administrator to review your permission. Verification simulations demonstrate behaviour only and do not alter the real provider, permissions or saved settings.
