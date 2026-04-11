import { BarChart3, Clock, MousePointerClick } from 'lucide-react'
import { BrandIcon } from './BrandIcon'
import {
  formatDurationSeconds,
  formatRelativeTime,
  type ChannelStatsMap,
} from '../lib/channelStats'
import type { SocialChannel } from '../types/channel'

type StatsDashboardProps = {
  channels: SocialChannel[]
  statsMap: ChannelStatsMap
}

export function StatsDashboard({ channels, statsMap }: StatsDashboardProps) {
  const rows = channels.map((c) => {
    const s = statsMap[c.id]
    return {
      channel: c,
      seconds: s?.totalFocusSeconds ?? 0,
      visits: s?.visitCount ?? 0,
      lastAt: s?.lastActiveAt ?? null,
    }
  })

  const sorted = [...rows].sort((a, b) => b.seconds - a.seconds)
  const totalSeconds = rows.reduce((acc, r) => acc + r.seconds, 0)
  const totalVisits = rows.reduce((acc, r) => acc + r.visits, 0)
  const maxSeconds = Math.max(1, ...rows.map((r) => r.seconds))

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-auto bg-slate-950">
      <div className="border-b border-slate-800/90 bg-slate-950/90 px-5 py-6 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/25">
            <BarChart3 className="size-6" strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-slate-50">
              Nutzung
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              Lokale Statistik: sichtbare Zeit pro Kanal und Aufrufe aus der Sidebar.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800/90 bg-slate-900/40 px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Clock className="size-3.5" strokeWidth={2} />
              Gesamt sichtbar
            </div>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-100">
              {formatDurationSeconds(totalSeconds)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/90 bg-slate-900/40 px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <MousePointerClick className="size-3.5" strokeWidth={2} />
              Sidebar-Klicks
            </div>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-100">
              {totalVisits}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-2 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Pro Kanal
        </p>
        <ul className="space-y-2">
          {sorted.map(({ channel, seconds, visits, lastAt }) => {
            const pct = (seconds / maxSeconds) * 100
            return (
              <li
                key={channel.id}
                className="overflow-hidden rounded-xl border border-slate-800/80 bg-slate-900/35"
              >
                <div className="flex items-center gap-3 px-3 py-3 sm:px-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-slate-800/80 text-cyan-400/90">
                    <BrandIcon iconKey={channel.iconKey} className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="truncate font-medium text-slate-100">
                        {channel.name}
                      </span>
                      <span className="shrink-0 font-mono text-sm tabular-nums text-slate-300">
                        {formatDurationSeconds(seconds)}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-600/90 to-cyan-400/70"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span>{visits} Aufrufe</span>
                      <span>Zuletzt {formatRelativeTime(lastAt)}</span>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
