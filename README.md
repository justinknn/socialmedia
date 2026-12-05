# Relay

**All your social networks in one desktop window.**

Relay is a small Electron app that puts X, Instagram, LinkedIn, Facebook, Reddit and TikTok
side by side in one window, each in its own sandboxed web view. Open two channels next to each
other in split view, add any website as a channel, and see how much time you actually spend
where, tracked locally on your machine.

## Features

- **One sidebar, all channels**: six networks ready to go, plus any URL as a custom channel
- **Split view**: two channels side by side, e.g. LinkedIn next to X
- **Stays logged in**: each channel has its own persistent session (`persist:social-<id>`), so
  accounts don't mix and logins survive restarts
- **Usage dashboard**: time on screen and visits per channel, share of total time, last activity.
  Only counted while the window is visible, stored in `localStorage`, never sent anywhere
- **Browser controls**: back, forward, reload and "open in system browser" for every channel
- **Safe defaults**: context isolation, sandboxed renderer and guests, no Node in web content,
  pop-ups go to the system browser instead of new Electron windows

## Stack

Electron · React 19 · TypeScript · Vite · Tailwind CSS 4 · simple-icons · lucide-react

## Getting started

Requires Node.js 20.19 or newer.

```bash
npm install
npm run dev       # Vite dev server + Electron with hot reload
```

Production build:

```bash
npm run build     # type-check and build the renderer into dist/
npm start         # launch Electron with the built app
```

## How it works

```
electron/
  main.js          window setup, sandboxing, external-link handling
  preload.cjs      exposes a single openExternal() bridge to the renderer
src/
  App.tsx          state wiring and the focus-time ticker (every 30 s)
  appState.ts      reducer: channels, split view, stats
  components/      Sidebar, ChannelWebView, WebViewToolbar, StatsDashboard, …
  lib/             localStorage persistence and stats helpers
```

Every channel is an Electron `<webview>` with its own partition. The renderer never touches the
pages it embeds; it only drives navigation through the web view API. Channels, layout and usage
stats live in `localStorage` under `social-hub:*` keys.

## Notes

- Relay embeds the regular websites of each network. It doesn't use their APIs and doesn't read
  your feeds or messages.
- Not packaged as an installer yet: run it from source as shown above.

## License

MIT
