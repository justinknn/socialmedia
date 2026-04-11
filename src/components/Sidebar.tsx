import { Plus, Trash2 } from 'lucide-react'
import type { SocialChannel } from '../types/channel'

type SidebarProps = {
  channels: SocialChannel[]
  activeId: string
  onSelect: (id: string) => void
  onOpenAddModal: () => void
  onRemoveChannel: (id: string) => void
  canRemoveChannel: boolean
}

export function Sidebar({
  channels,
  activeId,
  onSelect,
  onOpenAddModal,
  onRemoveChannel,
  canRemoveChannel,
}: SidebarProps) {
  return (
    <aside className="flex w-[4.25rem] shrink-0 flex-col border-r border-zinc-800 bg-zinc-900/80">
      <nav
        className="flex flex-1 flex-col gap-1 overflow-y-auto overflow-x-hidden px-2 py-3"
        aria-label="Kanäle"
      >
        {channels.map(({ id, name, Icon }) => {
          const active = id === activeId
          return (
            <div key={id} className="group relative">
              <button
                type="button"
                onClick={() => onSelect(id)}
                title={name}
                aria-label={name}
                aria-current={active ? 'true' : undefined}
                className={
                  active
                    ? 'w-full rounded-xl bg-violet-600/25 p-2.5 text-violet-300 ring-1 ring-violet-500/40'
                    : 'w-full rounded-xl p-2.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100'
                }
              >
                <Icon className="mx-auto size-6 shrink-0" strokeWidth={1.75} />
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
                  className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-md bg-zinc-800 text-zinc-500 opacity-0 shadow-sm ring-1 ring-zinc-700 transition hover:bg-red-950/80 hover:text-red-300 group-hover:opacity-100"
                >
                  <Trash2 className="size-3" strokeWidth={2} />
                </button>
              ) : null}
            </div>
          )
        })}
      </nav>
      <div className="border-t border-zinc-800 p-2">
        <button
          type="button"
          onClick={onOpenAddModal}
          title="Kanal per URL hinzufügen"
          aria-label="Kanal per URL hinzufügen"
          className="flex w-full items-center justify-center rounded-xl p-2.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
        >
          <Plus className="size-6" strokeWidth={1.75} />
        </button>
      </div>
    </aside>
  )
}
