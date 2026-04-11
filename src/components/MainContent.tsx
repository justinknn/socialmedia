import { ChannelWebView } from './ChannelWebView'
import type { SocialChannel } from '../types/channel'

type MainContentProps = {
  channel: SocialChannel | undefined
}

export function MainContent({ channel }: MainContentProps) {
  if (!channel) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center bg-zinc-950 p-6 text-zinc-500">
        Wähle einen Kanal in der Sidebar.
      </div>
    )
  }

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-zinc-950">
      <header className="shrink-0 border-b border-zinc-800 px-4 py-3">
        <h2 className="text-base font-semibold tracking-tight text-zinc-100">
          {channel.name}
        </h2>
        <p className="mt-0.5 truncate text-sm text-zinc-500">{channel.url}</p>
      </header>
      <div className="relative min-h-0 flex-1">
        <ChannelWebView channel={channel} />
      </div>
    </div>
  )
}
