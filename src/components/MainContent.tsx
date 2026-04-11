import { useMemo } from 'react'
import { Columns2, LayoutGrid } from 'lucide-react'
import { BrandIcon } from './BrandIcon'
import { ChannelStatsStrip } from './ChannelStatsStrip'
import { ChannelWebView } from './ChannelWebView'
import { StatsDashboard } from './StatsDashboard'
import {
  sumTrackedSeconds,
  type ChannelStatsMap,
} from '../lib/channelStats'
import type { SocialChannel } from '../types/channel'

type MainContentProps = {
  channels: SocialChannel[]
  isDashboardView: boolean
  statsMap: ChannelStatsMap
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

const selectClass =
  'max-w-[10rem] rounded-lg border border-slate-700/90 bg-slate-900/90 py-2 pl-2.5 pr-8 text-sm font-medium text-slate-100 shadow-sm outline-none transition hover:border-slate-600 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 disabled:opacity-40 sm:max-w-[13rem]'

export function MainContent({
  channels,
  isDashboardView,
  statsMap,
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
  const totalTrackedSeconds = useMemo(
    () => sumTrackedSeconds(statsMap),
    [statsMap],
  )

  if (isDashboardView) {
    return <StatsDashboard channels={channels} statsMap={statsMap} />
  }

  if (!primaryChannel) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-slate-950 px-6 py-12">
        <div className="max-w-sm text-center">
          <p className="text-sm font-medium text-slate-300">
            Kein Kanal ausgewählt
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Wähle ein Netzwerk in der linken Leiste oder füge einen neuen Kanal
            hinzu.
          </p>
        </div>
      </div>
    )
  }

  const secondaryOptions = channels.filter((c) => c.id !== activeId)
  const effectiveSecondary =
    secondaryChannel && secondaryChannel.id !== activeId
      ? secondaryChannel
      : undefined

  const primaryStats = statsMap[primaryChannel.id]
  const secondaryStats = effectiveSecondary
    ? statsMap[effectiveSecondary.id]
    : undefined

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-slate-950">
      <header className="flex shrink-0 flex-wrap items-start gap-3 border-b border-slate-800/90 bg-slate-950/80 px-4 py-3.5 backdrop-blur-sm sm:items-center sm:px-5">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          {!splitVisual ? (
            <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-800/70 text-cyan-400/90 ring-1 ring-slate-700/80">
              <BrandIcon
                iconKey={primaryChannel.iconKey}
                className="size-5"
              />
            </div>
          ) : (
            <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/25">
              <Columns2 className="size-5" strokeWidth={2} />
            </div>
          )}
          <div className="min-w-0 flex-1 pt-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-base font-semibold tracking-tight text-slate-50 sm:text-[17px]">
                {splitVisual ? 'Split-Ansicht' : primaryChannel.name}
              </h1>
              {splitVisual ? (
                <span className="rounded-md bg-slate-800/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Zwei Panels
                </span>
              ) : null}
            </div>
            {!splitVisual ? (
              <>
                <p
                  className="mt-1 truncate font-mono text-xs text-slate-500"
                  title={primaryChannel.url}
                >
                  {primaryChannel.url}
                </p>
                {primaryStats ? (
                  <ChannelStatsStrip
                    row={primaryStats}
                    totalTrackedSeconds={totalTrackedSeconds}
                    density="relaxed"
                    className="mt-2"
                  />
                ) : null}
              </>
            ) : (
              <p className="mt-1 text-xs text-slate-500">
                Zwei eingebettete Sessions — unabhängige Anmeldungen pro Kanal.
              </p>
            )}
          </div>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
          {splitVisual && (
            <>
              <label className="flex min-w-0 flex-1 items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-slate-500 sm:min-w-0 sm:flex-initial">
                <span className="hidden sm:inline">Links</span>
                <select
                  value={activeId}
                  onChange={(e) => onActiveIdChange(e.target.value)}
                  className={selectClass}
                >
                  {channels.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex min-w-0 flex-1 items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-slate-500 sm:min-w-0 sm:flex-initial">
                <span className="hidden sm:inline">Rechts</span>
                <select
                  value={
                    secondaryOptions.some((c) => c.id === secondaryId)
                      ? secondaryId
                      : (secondaryOptions[0]?.id ?? '')
                  }
                  onChange={(e) => onSecondaryIdChange(e.target.value)}
                  disabled={secondaryOptions.length === 0}
                  className={selectClass}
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
                  : 'Split-Ansicht'
                : 'Mindestens zwei Kanäle für Split nötig'
            }
            className={
              splitVisual
                ? 'inline-flex h-9 items-center gap-2 rounded-lg bg-cyan-500/15 px-3.5 text-sm font-semibold text-cyan-200 ring-1 ring-cyan-500/35 transition hover:bg-cyan-500/20'
                : 'inline-flex h-9 items-center gap-2 rounded-lg border border-slate-700/90 bg-slate-900/80 px-3.5 text-sm font-semibold text-slate-200 shadow-sm transition hover:border-slate-600 hover:bg-slate-800/80 disabled:cursor-not-allowed disabled:opacity-35'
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
        <div className="grid min-h-0 min-w-0 flex-1 grid-cols-1 gap-px bg-slate-800/60 p-px md:grid-cols-2">
          <section className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-none bg-slate-950 md:rounded-l-lg md:rounded-r-none">
            <ChannelWebView
              channel={primaryChannel}
              toolbarVariant="full"
              statsRow={primaryStats}
              totalTrackedSeconds={totalTrackedSeconds}
            />
          </section>
          <section className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-none bg-slate-950 md:rounded-l-none md:rounded-r-lg">
            {effectiveSecondary ? (
              <ChannelWebView
                channel={effectiveSecondary}
                toolbarVariant="full"
                statsRow={secondaryStats}
                totalTrackedSeconds={totalTrackedSeconds}
              />
            ) : (
              <div className="flex h-full min-h-[12rem] flex-col items-center justify-center bg-slate-950 px-6 text-center">
                <p className="text-sm font-medium text-slate-400">
                  Zweites Panel
                </p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
                  Wähle rechts einen anderen Kanal oder füge einen weiteren hinzu.
                </p>
              </div>
            )}
          </section>
        </div>
      ) : (
        <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
          <ChannelWebView
            channel={primaryChannel}
            toolbarVariant="compact"
            statsRow={primaryStats}
            totalTrackedSeconds={totalTrackedSeconds}
          />
        </div>
      )}
    </div>
  )
}
