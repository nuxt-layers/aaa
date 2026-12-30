import { defineNitroPlugin, useEvent } from 'nitropack/runtime'
import { bindClockRequestContext } from './request-context'

// Import Nitro's virtual runtime only inside Nitro, never while a standalone
// consumer imports Clock's portable server re-exports or declarations.
export default defineNitroPlugin(() => {
  bindClockRequestContext(useEvent)
})
