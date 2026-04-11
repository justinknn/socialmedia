import type { DetailedHTMLProps, HTMLAttributes } from 'react'

/** Guest page webview element (Electron). */
export type ElectronWebViewElement = HTMLElement & {
  src: string
  goBack: () => void
  goForward: () => void
  reload: () => void
  getURL: () => string
  canGoBack: () => boolean
  canGoForward: () => boolean
}

type WebViewAttributes = Omit<
  HTMLAttributes<HTMLElement>,
  'allowpopups'
> & {
  src?: string
  partition?: string
  allowpopups?: boolean
  webpreferences?: string
  httpreferrer?: string
  useragent?: string
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      webview: DetailedHTMLProps<WebViewAttributes, HTMLElement>
    }
  }
}

declare global {
  interface Window {
    electronAPI?: {
      openExternal: (url: string) => Promise<{ ok: boolean }>
    }
  }
}

export {}
