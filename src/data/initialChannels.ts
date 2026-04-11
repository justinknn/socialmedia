import type { SocialChannel, StoredChannel } from '../types/channel'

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
]

export function hydrateChannel(s: StoredChannel): SocialChannel {
  return { ...s }
}

export const initialChannels: SocialChannel[] =
  initialChannelsStored.map(hydrateChannel)

export { DEFAULT_ICON_KEY } from './channelIcons'
