import { Columns2, LayoutGrid } from 'lucide-react'
import { ChannelWebView } from './ChannelWebView'
import type { SocialChannel } from '../types/channel'

type MainContentProps = {
  channels: SocialChannel[]
  primaryChannel: SocialChannel | undefined
  secondaryChannel: SocialChannel | undefined
  secondaryId: string
  onSecondaryIdChange: (id: string) => void
  activeId: string
  onActiveIdChange: (id: string) => void
  splitVisual: boolean
  canSplit: boolean
  onToggleSplitMode: () => void
}

export function MainContent({
  channels,
  primaryChannel,
  secondaryChannel,
  secondaryId,
  onSecondaryIdChange,
  activeId,
  onActiveIdChange,
  splitVisual,
  canSplit,
  onToggleSplitMode,
}: MainContentProps) {
  if (!primaryChannel) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center bg-zinc-950 p-6 text-zinc-500">
        Wähle einen Kanal in der Sidebar.
      </div>
    )
  }

  const secondaryOptions = channels.filter((c) => c.id !== activeId)
  const effectiveSecondary =
    secondaryChannel && secondaryChannel.id !== activeId
      ? secondaryChannel
      : undefined

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-zinc-950">
      <header className="flex shrink-0 flex-wrap items-center gap-3 border-b border-zinc-800 px-4 py-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-semibold tracking-tight text-zinc-100">
            {splitVisual ? 'Split-Ansicht' : primaryChannel.name}
          </h2>
          {!splitVisual && (
            <p className="mt-0.5 truncate text-sm text-zinc-500">
              {primaryChannel.url}
            </p>
          )}
          {splitVisual && (
            <p className="mt-0.5 text-sm text-zinc-500">
              Zwei Kanäle nebeneinander
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {splitVisual && (
            <>
              <label className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="hidden sm:inline">Links</span>
                <select
                  value={activeId}
                  onChange={(e) => onActiveIdChange(e.target.value)}
                  className="max-w-[10rem] rounded-lg border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-zinc-100 sm:max-w-[12rem]"
                >
                  {channels.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="hidden sm:inline">Rechts</span>
                <select
                  value={
                    secondaryOptions.some((c) => c.id === secondaryId)
                      ? secondaryId
                      : (secondaryOptions[0]?.id ?? '')
                  }
                  onChange={(e) => onSecondaryIdChange(e.target.value)}
                  disabled={secondaryOptions.length === 0}
                  className="max-w-[10rem] rounded-lg border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-zinc-100 disabled:opacity-50 sm:max-w-[12rem]"
                >
                  {secondaryOptions.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}
          <button
            type="button"
            onClick={onToggleSplitMode}
            disabled={!canSplit}
            title={
              canSplit
                ? splitVisual
                  ? 'Einzelansicht'
                  : 'Split-Ansicht (zwei WebViews)'
                : 'Mindestens zwei Kanäle für Split nötig'
            }
            className={
              splitVisual
                ? 'inline-flex items-center gap-2 rounded-lg bg-violet-600/30 px-3 py-2 text-sm font-medium text-violet-200 ring-1 ring-violet-500/50'
                : 'inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40'
            }
          >
            {splitVisual ? (
              <>
                <LayoutGrid className="size-4 shrink-0" strokeWidth={2} />
                Einzel
              </>
            ) : (
              <>
                <Columns2 className="size-4 shrink-0" strokeWidth={2} />
                Split
              </>
            )}
          </button>
        </div>
      </header>

      {splitVisual ? (
        <div className="grid min-h-0 min-w-0 flex-1 grid-cols-1 gap-px bg-zinc-800 md:grid-cols-2">
          <section className="flex min-h-0 min-w-0 flex-col bg-zinc-950">
            <div className="shrink-0 border-b border-zinc-800/80 px-3 py-2">
              <p className="truncate text-xs font-medium text-zinc-400">
                {primaryChannel.name}
              </p>
            </div>
            <div className="relative min-h-0 min-w-0 flex-1">
              <ChannelWebView channel={primaryChannel} />
            </div>
          </section>
          <section className="flex min-h-0 min-w-0 flex-col bg-zinc-950">
            <div className="shrink-0 border-b border-zinc-800/80 px-3 py-2">
              <p className="truncate text-xs font-medium text-zinc-400">
                {effectiveSecondary?.name ?? '—'}
              </p>
            </div>
            <div className="relative min-h-0 min-w-0 flex-1">
              {effectiveSecondary ? (
                <ChannelWebView channel={effectiveSecondary} />
              ) : (
                <div className="flex h-full items-center justify-center p-4 text-center text-sm text-zinc-500">
                  Wähle rechts einen zweiten Kanal oder füge einen weiteren hinzu.
                </div>
              )}
            </div>
          </section>
        </div>
      ) : (
        <div className="relative min-h-0 flex-1">
          <ChannelWebView channel={primaryChannel} />
        </div>
      )}
    </div>
  )
}
