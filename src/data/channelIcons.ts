export type ChannelIconKey =
  | 'x'
  | 'instagram'
  | 'linkedin'
  | 'facebook'
  | 'reddit'
  | 'globe'

/** Alte Lucide-Keys aus localStorage → echte Marken-Keys */
export const LEGACY_ICON_KEY_MAP: Record<string, ChannelIconKey> = {
  atSign: 'x',
  briefcase: 'linkedin',
  camera: 'instagram',
  share2: 'facebook',
  messageCircle: 'reddit',
  globe: 'globe',
}

export function normalizeIconKey(raw: string): ChannelIconKey {
  const known: ChannelIconKey[] = [
    'x',
    'instagram',
    'linkedin',
    'facebook',
    'reddit',
    'globe',
  ]
  if (known.includes(raw as ChannelIconKey)) {
    return raw as ChannelIconKey
  }
  return LEGACY_ICON_KEY_MAP[raw] ?? 'globe'
}

export const DEFAULT_ICON_KEY: ChannelIconKey = 'globe'
