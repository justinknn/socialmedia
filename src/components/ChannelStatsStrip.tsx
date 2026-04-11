import { Clock, MousePointerClick, PieChart } from 'lucide-react'
import {
  formatDurationSeconds,
  formatRelativeTime,
  sharePercent,
  type ChannelStatsRow,
} from '../lib/channelStats'

type ChannelStatsStripProps = {
  row: ChannelStatsRow
  totalTrackedSeconds: number
  /** compact = eine Zeile für Toolbar; relaxed = mit „Zuletzt“ */
  density?: 'compact' | 'relaxed'
  className?: string
}

export function ChannelStatsStrip({
  row,
  totalTrackedSeconds,
  density = 'compact',
  className = '',
}: ChannelStatsStripProps) {
  const pct = sharePercent(row.totalFocusSeconds, totalTrackedSeconds)
  const time = formatDurationSeconds(row.totalFocusSeconds)
  const last = formatRelativeTime(row.lastActiveAt)

  if (density === 'compact') {
    return (
      <div
        className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 ${className}`}
      >
        <span className="inline-flex items-center gap-1 tabular-nums text-slate-400">
          <Clock className="size-3 shrink-0 opacity-80" strokeWidth={2} />
          {time}
        </span>
        <span className="text-slate-600" aria-hidden>
          ·
        </span>
        <span className="inline-flex items-center gap-1 tabular-nums">
          <MousePointerClick className="size-3 shrink-0 opacity-80" strokeWidth={2} />
          {row.visitCount}×
        </span>
        <span className="text-slate-600" aria-hidden>
          ·
        </span>
        <span className="inline-flex items-center gap-1 tabular-nums">
          <PieChart className="size-3 shrink-0 opacity-80" strokeWidth={2} />
          {pct}%
        </span>
      </div>
    )
  }

  return (
    <div className={`text-[11px] leading-relaxed text-slate-500 ${className}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="inline-flex items-center gap-1.5 font-medium tabular-nums text-slate-300">
          <Clock className="size-3.5 shrink-0 text-cyan-500/80" strokeWidth={2} />
          {time} sichtbar
        </span>
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <MousePointerClick className="size-3.5 shrink-0 opacity-70" strokeWidth={2} />
          {row.visitCount} Sidebar-Aufrufe
        </span>
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <PieChart className="size-3.5 shrink-0 opacity-70" strokeWidth={2} />
          {pct}% aller erfassten Minuten
        </span>
      </div>
      <p className="mt-1 text-slate-600">Zuletzt aktiv: {last}</p>
    </div>
  )
}
