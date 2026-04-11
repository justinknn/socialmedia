import type { SocialChannel } from '../types/channel'

const WEB_PREFS =
  'contextIsolation=yes,nodeIntegration=no,sandbox=yes'

type ChannelWebViewProps = {
  channel: SocialChannel
}

export function ChannelWebView({ channel }: ChannelWebViewProps) {
  const partition = `persist:social-${channel.id}`

  return (
    <webview
      key={channel.id}
      src={channel.url}
      partition={partition}
      allowpopups
      webpreferences={WEB_PREFS}
      className="block h-full w-full border-0 bg-zinc-950"
    />
  )
}
