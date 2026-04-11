import type { LucideIcon } from 'lucide-react'
import type { ChannelIconKey } from '../data/channelIcons'

export type StoredChannel = {
  id: string
  name: string
  url: string
  iconKey: ChannelIconKey
}

export type SocialChannel = StoredChannel & {
  Icon: LucideIcon
}
