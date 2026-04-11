import type { SocialChannel } from '../types/channel'

const LS_STATS = 'social-hub:channel-stats-v1'

export type ChannelStatsRow = {
  channelId: string
  /** Kumulierte Sekunden mit sichtbarem Kanal (Einzel: primär; Split: primär + sekundär parallel) */
  totalFocusSeconds: number
  /** Wie oft der Kanal per Klick in der Sidebar aktiv gewählt wurde */
  visitCount: number
  lastActiveAt: string | null
}

export type ChannelStatsMap = Record<string, ChannelStatsRow>

export function emptyStatsRow(channelId: string): ChannelStatsRow {
  return {
    channelId,
    totalFocusSeconds: 0,
    visitCount: 0,
    lastActiveAt: null,
  }
}

export function loadChannelStats(): ChannelStatsMap {
  try {
    const raw = localStorage.getItem(LS_STATS)
    if (!raw) return {}
    const data = JSON.parse(raw) as unknown
    if (data === null || typeof data !== 'object') return {}
    return data as ChannelStatsMap
  } catch {
    return {}
  }
}

export function saveChannelStats(map: ChannelStatsMap) {
  localStorage.setItem(LS_STATS, JSON.stringify(map))
}

export function ensureStatsForChannels(
  channels: SocialChannel[],
  map: ChannelStatsMap,
): ChannelStatsMap {
  const next = { ...map }
  for (const c of channels) {
    if (!next[c.id]) next[c.id] = emptyStatsRow(c.id)
  }
  return next
}

export function stripStatsForRemovedChannel(
  map: ChannelStatsMap,
  removedId: string,
): ChannelStatsMap {
  const next = { ...map }
  delete next[removedId]
  return next
}

export function sumTrackedSeconds(map: ChannelStatsMap): number {
  let s = 0
  for (const row of Object.values(map)) {
    s += row.totalFocusSeconds
  }
  return s
}

/** Anteil dieses Kanals an der Summe aller erfassten Zeiten (0–100) */
export function sharePercent(partSeconds: number, totalSeconds: number): number {
  if (totalSeconds <= 0 || partSeconds <= 0) return 0
  return Math.min(100, Math.round((partSeconds / totalSeconds) * 100))
}

export function formatDurationSeconds(total: number): string {
  if (total < 60) return `${Math.round(total)}s`
  const m = Math.floor(total / 60)
  if (m < 60) return `${m} Min`
  const h = Math.floor(m / 60)
  const rm = m % 60
  return rm > 0 ? `${h}h ${rm}m` : `${h}h`
}

export function formatRelativeTime(iso: string | null): string {
  if (!iso) return '—'
  const t = new Date(iso).getTime()
  if (Number.isNaN(t)) return '—'
  const diff = Date.now() - t
  if (diff < 60_000) return 'gerade eben'
  if (diff < 3_600_000) return `vor ${Math.floor(diff / 60_000)} Min`
  if (diff < 86_400_000) return `vor ${Math.floor(diff / 3_600_000)} Std`
  return new Date(iso).toLocaleDateString('de-DE', {
    day: 'numeric',
    month: 'short',
  })
}
