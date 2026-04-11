import type { SocialChannel, StoredChannel } from '../types/channel'

/** Feste Standard-Kanäle inkl. TikTok; IDs stabil für Persistenz & Statistik */
export const initialChannelsStored: StoredChannel[] = [
  {
    id: 'x',
    name: 'X (Twitter)',
    url: 'https://x.com',
    iconKey: 'x',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com',
    iconKey: 'instagram',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com',
    iconKey: 'linkedin',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com',
    iconKey: 'facebook',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    url: 'https://www.reddit.com',
    iconKey: 'reddit',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com',
    iconKey: 'tiktok',
  },
]

export function hydrateChannel(s: StoredChannel): SocialChannel {
  return { ...s }
}

export const initialChannels: SocialChannel[] =
  initialChannelsStored.map(hydrateChannel)

export { DEFAULT_ICON_KEY } from './channelIcons'
