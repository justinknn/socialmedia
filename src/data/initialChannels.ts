import { DEFAULT_ICON_KEY, iconForKey } from './channelIcons'
import type { SocialChannel, StoredChannel } from '../types/channel'

export const initialChannelsStored: StoredChannel[] = [
  {
    id: 'x',
    name: 'X (Twitter)',
    url: 'https://x.com',
    iconKey: 'atSign',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com',
    iconKey: 'camera',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com',
    iconKey: 'briefcase',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com',
    iconKey: 'share2',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    url: 'https://www.reddit.com',
    iconKey: 'messageCircle',
  },
]

export function hydrateChannel(s: StoredChannel): SocialChannel {
  return { ...s, Icon: iconForKey(s.iconKey) }
}

export const initialChannels: SocialChannel[] =
  initialChannelsStored.map(hydrateChannel)

export { DEFAULT_ICON_KEY }
