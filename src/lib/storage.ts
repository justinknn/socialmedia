import { normalizeIconKey } from '../data/channelIcons'
import {
  hydrateChannel,
  initialChannelsStored,
} from '../data/initialChannels'
import type { SocialChannel, StoredChannel } from '../types/channel'

const LS_CHANNELS = 'social-hub:channels-v1'
const LS_ACTIVE = 'social-hub:active-id-v1'
const LS_SECONDARY = 'social-hub:secondary-id-v1'
const LS_SPLIT = 'social-hub:split-mode-v1'
/** Wenn gesetzt: Standard-TikTok-Kanal nicht erneut einfügen (Nutzer hat entfernt) */
export const LS_SKIP_DEFAULT_TIKTOK = 'social-hub:skip-default-tiktok-v1'

function parseStoredRow(x: unknown): StoredChannel | null {
  if (x === null || typeof x !== 'object') return null
  const o = x as Record<string, unknown>
  if (
    typeof o.id !== 'string' ||
    typeof o.name !== 'string' ||
    typeof o.url !== 'string' ||
    typeof o.iconKey !== 'string'
  ) {
    return null
  }
  return {
    id: o.id,
    name: o.name,
    url: o.url,
    iconKey: normalizeIconKey(o.iconKey),
  }
}

function parseChannels(raw: string | null): StoredChannel[] | null {
  if (raw == null) return null
  try {
    const data = JSON.parse(raw) as unknown
    if (!Array.isArray(data) || data.length === 0) return null
    const list = data
      .map(parseStoredRow)
      .filter((c): c is StoredChannel => c !== null)
    return list.length > 0 ? list : null
  } catch {
    return null
  }
}

function mergeDefaultChannels(stored: StoredChannel[]): SocialChannel[] {
  const normalized = stored.map((c) =>
    hydrateChannel({ ...c, iconKey: normalizeIconKey(c.iconKey) }),
  )
  const ids = new Set(normalized.map((c) => c.id))
  const merged = [...normalized]
  const skipTiktok = localStorage.getItem(LS_SKIP_DEFAULT_TIKTOK) === '1'
  const tiktokDef = initialChannelsStored.find((c) => c.id === 'tiktok')
  if (tiktokDef && !ids.has('tiktok') && !skipTiktok) {
    merged.push(hydrateChannel(tiktokDef))
  }
  return merged
}

export function persistSkipDefaultTiktok() {
  localStorage.setItem(LS_SKIP_DEFAULT_TIKTOK, '1')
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

  const channels = mergeDefaultChannels(stored)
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
