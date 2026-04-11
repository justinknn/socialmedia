import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, RefreshCw } from 'lucide-react'
import type { ElectronWebViewElement } from '../types/electron-webview'
import type { SocialChannel } from '../types/channel'

type WebViewToolbarProps = {
  channel: SocialChannel
  webview: ElectronWebViewElement | null
}

export function WebViewToolbar({ channel, webview }: WebViewToolbarProps) {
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

  return (
    <div className="flex shrink-0 items-center gap-2 border-b border-zinc-800/90 bg-zinc-900/60 px-2 py-1">
      <span
        className="min-w-0 flex-1 truncate pl-1 text-xs font-medium text-zinc-500"
        title={channel.name}
      >
        {channel.name}
      </span>
      <div className="flex shrink-0 items-center gap-0.5">
        <button
          type="button"
          onClick={() => webview?.goBack()}
          disabled={!navReady || !canBack}
          title="Zurück"
          className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ArrowLeft className="size-4" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={() => webview?.goForward()}
          disabled={!navReady || !canForward}
          title="Vor"
          className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ArrowRight className="size-4" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={() => webview?.reload()}
          disabled={!navReady}
          title="Neu laden"
          className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <RefreshCw className="size-4" strokeWidth={2} />
        </button>
        <div className="mx-1 h-4 w-px shrink-0 bg-zinc-700" />
        <button
          type="button"
          onClick={openCurrentInBrowser}
          title="Im Systembrowser öffnen"
          className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
        >
          <ExternalLink className="size-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  )
}
