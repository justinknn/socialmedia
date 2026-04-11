import { useCallback, useState } from 'react'
import { WebViewToolbar } from './WebViewToolbar'
import type { ElectronWebViewElement } from '../types/electron-webview'
import type { ChannelStatsRow } from '../lib/channelStats'
import type { SocialChannel } from '../types/channel'

const WEB_PREFS =
  'contextIsolation=yes,nodeIntegration=no,sandbox=yes'

type ChannelWebViewProps = {
  channel: SocialChannel
  showToolbar?: boolean
  toolbarVariant?: 'full' | 'compact'
  statsRow?: ChannelStatsRow
  totalTrackedSeconds?: number
}

export function ChannelWebView({
  channel,
  showToolbar = true,
  toolbarVariant = 'full',
  statsRow,
  totalTrackedSeconds = 0,
}: ChannelWebViewProps) {
  const [guest, setGuest] = useState<ElectronWebViewElement | null>(null)

  const setWebviewRef = useCallback((node: ElectronWebViewElement | null) => {
    setGuest(node)
  }, [])

  const partition = `persist:social-${channel.id}`

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
      {showToolbar ? (
        <WebViewToolbar
          channel={channel}
          webview={guest}
          variant={toolbarVariant}
          statsRow={statsRow}
          totalTrackedSeconds={totalTrackedSeconds}
        />
      ) : null}
      <webview
        ref={setWebviewRef}
        key={channel.id}
        src={channel.url}
        partition={partition}
        allowpopups
        webpreferences={WEB_PREFS}
        className="min-h-0 w-full flex-1 border-0 bg-slate-950"
      />
    </div>
  )
}
