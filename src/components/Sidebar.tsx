import { Plus } from 'lucide-react'
import type { SocialChannel } from '../types/channel'

type SidebarProps = {
  channels: SocialChannel[]
  activeId: string
  onSelect: (id: string) => void
  onAddChannel: () => void
}

export function Sidebar({
  channels,
  activeId,
  onSelect,
  onAddChannel,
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
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              title={name}
              aria-label={name}
              aria-current={active ? 'true' : undefined}
              className={
                active
                  ? 'rounded-xl bg-violet-600/25 p-2.5 text-violet-300 ring-1 ring-violet-500/40'
                  : 'rounded-xl p-2.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100'
              }
            >
              <Icon className="mx-auto size-6 shrink-0" strokeWidth={1.75} />
            </button>
          )
        })}
      </nav>
      <div className="border-t border-zinc-800 p-2">
        <button
          type="button"
          onClick={onAddChannel}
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
