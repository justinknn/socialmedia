import {
  AtSign,
  Briefcase,
  Camera,
  Globe,
  MessageCircle,
  Share2,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type ChannelIconKey =
  | 'atSign'
  | 'briefcase'
  | 'camera'
  | 'globe'
  | 'messageCircle'
  | 'share2'

const ICON_MAP: Record<ChannelIconKey, LucideIcon> = {
  atSign: AtSign,
  briefcase: Briefcase,
  camera: Camera,
  globe: Globe,
  messageCircle: MessageCircle,
  share2: Share2,
}

export function iconForKey(key: ChannelIconKey): LucideIcon {
  return ICON_MAP[key]
}

export const DEFAULT_ICON_KEY: ChannelIconKey = 'globe'
