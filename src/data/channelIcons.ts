export type ChannelIconKey =
  | 'x'
  | 'instagram'
  | 'linkedin'
  | 'facebook'
  | 'reddit'
  | 'tiktok'
  | 'globe'

/** Alte Lucide-Keys aus früheren Versionen / localStorage */
export const LEGACY_ICON_KEY_MAP: Record<string, ChannelIconKey> = {
  atSign: 'x',
  briefcase: 'linkedin',
  camera: 'instagram',
  share2: 'facebook',
  messageCircle: 'reddit',
  globe: 'globe',
}

const KNOWN: ChannelIconKey[] = [
  'x',
  'instagram',
  'linkedin',
  'facebook',
  'reddit',
  'tiktok',
  'globe',
]

export function normalizeIconKey(raw: string): ChannelIconKey {
  if (KNOWN.includes(raw as ChannelIconKey)) {
    return raw as ChannelIconKey
  }
  return LEGACY_ICON_KEY_MAP[raw] ?? 'globe'
}

export const DEFAULT_ICON_KEY: ChannelIconKey = 'globe'
