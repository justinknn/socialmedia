import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  RefreshCw,
} from 'lucide-react'
import { BrandIcon } from './BrandIcon'
import { ChannelStatsStrip } from './ChannelStatsStrip'
import type { ElectronWebViewElement } from '../types/electron-webview'
import type { ChannelStatsRow } from '../lib/channelStats'
import type { SocialChannel } from '../types/channel'

const iconBtn =
  'flex size-8 shrink-0 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-800/90 hover:text-slate-100 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-25'

type WebViewToolbarProps = {
  channel: SocialChannel
  webview: ElectronWebViewElement | null
  /** compact = nur Steuerung (Einzelansicht mit globalem Header); full = Kontextzeile dazu */
  variant?: 'full' | 'compact'
  statsRow?: ChannelStatsRow
  totalTrackedSeconds?: number
}

export function WebViewToolbar({
  channel,
  webview,
  variant = 'full',
  statsRow,
  totalTrackedSeconds = 0,
}: WebViewToolbarProps) {
  const [canBack, setCanBack] = useState(false)
  const [canForward, setCanForward] = useState(false)

  useEffect(() => {
    if (!webview) return

    const sync = () => {
      try {
        setCanBack(webview.canGoBack())
        setCanForward(webview.canGoForward())
      } catch {
        setCanBack(false)
        setCanForward(false)
      }
    }

    webview.addEventListener('did-navigate', sync)
    webview.addEventListener('did-navigate-in-page', sync)
    webview.addEventListener('dom-ready', sync)
    sync()

    return () => {
      webview.removeEventListener('did-navigate', sync)
      webview.removeEventListener('did-navigate-in-page', sync)
      webview.removeEventListener('dom-ready', sync)
    }
  }, [webview, channel.id])

  const navReady = Boolean(webview)

  const openCurrentInBrowser = () => {
    let url = channel.url
    try {
      if (webview?.getURL) {
        const u = webview.getURL()
        if (u && u !== 'about:blank') url = u
      }
    } catch {
      /* keep channel.url */
    }
    if (window.electronAPI?.openExternal) {
      void window.electronAPI.openExternal(url)
    }
  }

  let currentUrl = channel.url
  try {
    if (webview?.getURL) {
      const u = webview.getURL()
      if (u && u !== 'about:blank') currentUrl = u
    }
  } catch {
    /* keep channel.url */
  }

  return (
    <div className="flex shrink-0 flex-col border-b border-slate-800/80 bg-slate-900/50">
      {variant === 'full' ? (
        <div className="flex min-h-10 items-center gap-2.5 border-b border-slate-800/50 px-3 py-2 sm:px-4">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-800/80 text-cyan-400/90">
            <BrandIcon iconKey={channel.iconKey} className="size-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p
              className="truncate text-sm font-semibold tracking-tight text-slate-100"
              title={channel.name}
            >
              {channel.name}
            </p>
            <p
              className="truncate font-mono text-[11px] leading-tight text-slate-500"
              title={currentUrl}
            >
              {currentUrl}
            </p>
            {statsRow ? (
              <ChannelStatsStrip
                row={statsRow}
                totalTrackedSeconds={totalTrackedSeconds}
                density="compact"
                className="mt-1.5"
              />
            ) : null}
          </div>
        </div>
      ) : null}
      {statsRow && variant === 'compact' ? (
        <div className="border-b border-slate-800/50 px-2 py-1.5 sm:px-3">
          <ChannelStatsStrip
            row={statsRow}
            totalTrackedSeconds={totalTrackedSeconds}
            density="compact"
          />
        </div>
      ) : null}
      <div className="flex items-center justify-end gap-0.5 px-2 py-1.5 sm:px-3">
        <button
          type="button"
          onClick={() => webview?.goBack()}
          disabled={!navReady || !canBack}
          title="Zurück"
          className={iconBtn}
        >
          <ArrowLeft className="size-4" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={() => webview?.goForward()}
          disabled={!navReady || !canForward}
          title="Vor"
          className={iconBtn}
        >
          <ArrowRight className="size-4" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={() => webview?.reload()}
          disabled={!navReady}
          title="Neu laden"
          className={iconBtn}
        >
          <RefreshCw className="size-4" strokeWidth={2} />
        </button>
        <span className="mx-1 h-5 w-px shrink-0 bg-slate-700/80" />
        <button
          type="button"
          onClick={openCurrentInBrowser}
          title="Im Systembrowser öffnen"
          className={iconBtn}
        >
          <ExternalLink className="size-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  )
}
