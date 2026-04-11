import { hydrateChannel } from '../data/initialChannels'
import type { ChannelIconKey } from '../data/channelIcons'
import type { SocialChannel, StoredChannel } from '../types/channel'

const LS_CHANNELS = 'social-hub:channels-v1'
const LS_ACTIVE = 'social-hub:active-id-v1'
const LS_SECONDARY = 'social-hub:secondary-id-v1'
const LS_SPLIT = 'social-hub:split-mode-v1'

const KNOWN_ICON_KEYS = new Set<ChannelIconKey>([
  'atSign',
  'briefcase',
  'camera',
  'globe',
  'messageCircle',
  'share2',
])

function isStoredChannel(x: unknown): x is StoredChannel {
  if (x === null || typeof x !== 'object') return false
  const o = x as Record<string, unknown>
  return (
    typeof o.id === 'string' &&
    typeof o.name === 'string' &&
    typeof o.url === 'string' &&
    typeof o.iconKey === 'string' &&
    KNOWN_ICON_KEYS.has(o.iconKey as ChannelIconKey)
  )
}

function parseChannels(raw: string | null): StoredChannel[] | null {
  if (raw == null) return null
  try {
    const data = JSON.parse(raw) as unknown
    if (!Array.isArray(data) || data.length === 0) return null
    const list = data.filter(isStoredChannel)
    return list.length > 0 ? list : null
  } catch {
    return null
  }
}

export type PersistedUiState = {
  channels: SocialChannel[]
  activeId: string
  secondaryId: string
  splitMode: boolean
}

export function loadPersistedState(): PersistedUiState | null {
  const stored = parseChannels(localStorage.getItem(LS_CHANNELS))
  if (!stored) return null

  const channels = stored.map(hydrateChannel)
  const ids = new Set(channels.map((c) => c.id))

  let activeId = localStorage.getItem(LS_ACTIVE) ?? ''
  if (!ids.has(activeId)) activeId = channels[0]!.id

  let secondaryId = localStorage.getItem(LS_SECONDARY) ?? ''
  if (!ids.has(secondaryId) || secondaryId === activeId) {
    secondaryId =
      channels.find((c) => c.id !== activeId)?.id ?? channels[0]!.id
  }

  const splitRaw = localStorage.getItem(LS_SPLIT)
  const splitMode = splitRaw === '1'

  return { channels, activeId, secondaryId, splitMode }
}

export function persistChannels(channels: SocialChannel[]) {
  const stored: StoredChannel[] = channels.map(
    ({ id, name, url, iconKey }) => ({ id, name, url, iconKey }),
  )
  localStorage.setItem(LS_CHANNELS, JSON.stringify(stored))
}

export function persistActiveId(id: string) {
  localStorage.setItem(LS_ACTIVE, id)
}

export function persistSecondaryId(id: string) {
  localStorage.setItem(LS_SECONDARY, id)
}

export function persistSplitMode(on: boolean) {
  localStorage.setItem(LS_SPLIT, on ? '1' : '0')
}

export function resetPersistedState() {
  localStorage.removeItem(LS_CHANNELS)
  localStorage.removeItem(LS_ACTIVE)
  localStorage.removeItem(LS_SECONDARY)
  localStorage.removeItem(LS_SPLIT)
}

export function defaultSecondaryIdFor(
  channels: SocialChannel[],
  activeId: string,
): string {
  return (
    channels.find((c) => c.id !== activeId)?.id ?? channels[0]?.id ?? ''
  )
}

