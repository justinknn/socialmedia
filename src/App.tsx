import { useMemo, useState } from 'react'
import { MainContent } from './components/MainContent'
import { Sidebar } from './components/Sidebar'
import { defaultChannelIcon, initialChannels } from './data/initialChannels'
import type { SocialChannel } from './types/channel'

function hostnameLabel(raw: string): string {
  try {
    const host = new URL(raw).hostname.replace(/^www\./, '')
    return host || 'Neuer Kanal'
  } catch {
    return 'Neuer Kanal'
  }
}

function App() {
  const [channels, setChannels] = useState<SocialChannel[]>(initialChannels)
  const [activeId, setActiveId] = useState<string>(initialChannels[0]?.id ?? '')

  const activeChannel = useMemo(
    () => channels.find((c) => c.id === activeId),
    [channels, activeId],
  )

  function addChannelFromUrl() {
    const input = window.prompt(
      'URL der Plattform (z. B. https://news.ycombinator.com)',
    )
    if (input == null || input.trim() === '') return

    let href: string
    try {
      const u = new URL(input.trim())
      href = u.href
    } catch {
      window.alert('Ungültige URL. Bitte mit https:// eingeben.')
      return
    }

    const id = crypto.randomUUID()
    const name = hostnameLabel(href)

    setChannels((prev) => [
      ...prev,
      { id, name, url: href, Icon: defaultChannelIcon },
    ])
    setActiveId(id)
  }

  return (
    <div className="flex h-full min-h-0 bg-zinc-950 text-zinc-100">
      <Sidebar
        channels={channels}
        activeId={activeId}
        onSelect={setActiveId}
        onAddChannel={addChannelFromUrl}
      />
      <MainContent channel={activeChannel} />
    </div>
  )
}

export default App
