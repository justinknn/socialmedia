import { BarChart3, Layers, Plus, Trash2 } from 'lucide-react'
import { BrandIcon } from './BrandIcon'
import { DASHBOARD_CHANNEL_ID } from '../constants'
import type { SocialChannel } from '../types/channel'

type SidebarProps = {
  channels: SocialChannel[]
  activeId: string
  onSelectChannel: (id: string) => void
  onOpenDashboard: () => void
  onOpenAddModal: () => void
  onRemoveChannel: (id: string) => void
  canRemoveChannel: boolean
}

const channelBtnBase =
  'relative flex w-full items-center justify-center rounded-xl p-2.5 transition duration-150'

export function Sidebar({
  channels,
  activeId,
  onSelectChannel,
  onOpenDashboard,
  onOpenAddModal,
  onRemoveChannel,
  canRemoveChannel,
}: SidebarProps) {
  const dashboardActive = activeId === DASHBOARD_CHANNEL_ID

  return (
    <aside className="flex w-[4.75rem] shrink-0 flex-col border-r border-slate-800/90 bg-slate-900/95">
      <div className="flex flex-col items-center border-b border-slate-800/80 px-2 pb-3 pt-3">
        <div
          className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/5 ring-1 ring-cyan-500/25"
          title="Relay"
        >
          <Layers className="size-[22px] text-cyan-400" strokeWidth={2} />
        </div>
        <span className="mt-2 max-w-full truncate px-0.5 text-center text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500">
          Relay
        </span>
      </div>
      <nav
        className="flex flex-1 flex-col gap-1.5 overflow-y-auto overflow-x-hidden px-2 py-3"
        aria-label="Navigation"
      >
        <button
          type="button"
          onClick={onOpenDashboard}
          title="Nutzung & Statistik"
          aria-label="Nutzung & Statistik"
          aria-current={dashboardActive ? 'true' : undefined}
          className={
            dashboardActive
              ? `${channelBtnBase} bg-cyan-500/15 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.35)]`
              : `${channelBtnBase} text-slate-500 hover:bg-slate-800/80 hover:text-slate-200`
          }
        >
          <BarChart3 className="size-[22px] shrink-0" strokeWidth={2} />
        </button>
        <div className="mx-auto h-px w-8 bg-slate-800/90" aria-hidden />
        {channels.map(({ id, name, iconKey }) => {
          const active = id === activeId
          return (
            <div key={id} className="group relative">
              <button
                type="button"
                onClick={() => onSelectChannel(id)}
                title={name}
                aria-label={name}
                aria-current={active ? 'true' : undefined}
                className={
                  active
                    ? `${channelBtnBase} bg-cyan-500/15 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.35)]`
                    : `${channelBtnBase} text-slate-500 hover:bg-slate-800/80 hover:text-slate-200`
                }
              >
                <BrandIcon iconKey={iconKey} className="size-[22px] shrink-0" />
              </button>
              {canRemoveChannel ? (
                <button
                  type="button"
                  title={`${name} entfernen`}
                  aria-label={`${name} entfernen`}
                  onClick={(e) => {
                    e.stopPropagation()
                    onRemoveChannel(id)
                  }}
                  className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-md bg-slate-800 text-slate-500 opacity-0 shadow-md ring-1 ring-slate-700/80 transition hover:bg-rose-950/90 hover:text-rose-300 hover:ring-rose-500/30 group-hover:opacity-100"
                >
                  <Trash2 className="size-3" strokeWidth={2} />
                </button>
              ) : null}
            </div>
          )
        })}
      </nav>
      <div className="border-t border-slate-800/80 p-2">
        <button
          type="button"
          onClick={onOpenAddModal}
          title="Kanal hinzufügen"
          aria-label="Kanal hinzufügen"
          className={`${channelBtnBase} text-slate-500 hover:bg-slate-800/80 hover:text-cyan-400/90`}
        >
          <Plus className="size-[22px]" strokeWidth={2} />
        </button>
      </div>
    </aside>
  )
}
