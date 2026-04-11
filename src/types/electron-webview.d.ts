import type { DetailedHTMLProps, HTMLAttributes } from 'react'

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

export {}
