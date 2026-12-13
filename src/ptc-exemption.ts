/**
 * Register the official `wait_agent` tool with the shared PTC deadline-exemption
 * service.
 *
 * `wait_agent` is registered by the official `tool-subagent-control` row, not by
 * this package; the exemption matches by binding name, so it only takes effect
 * when that official tool is visible to the program. Registering it from this
 * row keeps the wait policy next to the subagent prompts and child guard that
 * depend on it.
 *
 * The service row is inserted by this bundle's patch and by the ask-user
 * bundle; the Loader keeps one dsh-better-ptc row. When the service is absent
 * (older profile or a deployment without PTC) this is a no-op, so the rest of
 * the subagent plugin still loads.
 */
import type { Context } from '@deepseek-ai/cordis'

export function mountPtcExemption(ctx: Context) {
  if (typeof ctx.inject !== 'function') return
  ctx.inject(['betterPtc'], (runtime) => {
    if (runtime?.betterPtc === undefined) return
    const dispose = runtime.betterPtc.register('wait_agent')
    if (typeof runtime.effect === 'function') {
      runtime.effect(() => dispose, 'better-subagent: PTC deadline exemption')
    }
  })
}
