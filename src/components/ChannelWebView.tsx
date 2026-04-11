import { useCallback, useState } from 'react'
import { WebViewToolbar } from './WebViewToolbar'
import type { ElectronWebViewElement } from '../types/electron-webview'
import type { SocialChannel } from '../types/channel'

const WEB_PREFS =
  'contextIsolation=yes,nodeIntegration=no,sandbox=yes'

type ChannelWebViewProps = {
  channel: SocialChannel
  showToolbar?: boolean
}

export function ChannelWebView({
  channel,
  showToolbar = true,
}: ChannelWebViewProps) {
  const [guest, setGuest] = useState<ElectronWebViewElement | null>(null)

  const setWebviewRef = useCallback((node: ElectronWebViewElement | null) => {
    setGuest(node)
  }, [])

  const partition = `persist:social-${channel.id}`

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
      {showToolbar ? (
        <WebViewToolbar channel={channel} webview={guest} />
      ) : null}
      <webview
        ref={setWebviewRef}
        key={channel.id}
        src={channel.url}
        partition={partition}
        allowpopups
        webpreferences={WEB_PREFS}
        className="min-h-0 w-full flex-1 border-0 bg-zinc-950"
      />
    </div>
  )
}
