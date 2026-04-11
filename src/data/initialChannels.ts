import {
  AtSign,
  Briefcase,
  Camera,
  Globe,
  MessageCircle,
  Share2,
} from 'lucide-react'
import type { SocialChannel } from '../types/channel'

export const initialChannels: SocialChannel[] = [
  {
    id: 'x',
    name: 'X (Twitter)',
    url: 'https://x.com',
    Icon: AtSign,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com',
    Icon: Camera,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com',
    Icon: Briefcase,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com',
    Icon: Share2,
  },
  {
    id: 'reddit',
    name: 'Reddit',
    url: 'https://www.reddit.com',
    Icon: MessageCircle,
  },
]

export const defaultChannelIcon = Globe
