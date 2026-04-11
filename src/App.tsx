import { useCallback, useMemo, useState } from 'react'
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

function firstChannelIdBesides(
  list: SocialChannel[],
  excludeId: string,
): string | undefined {
  return list.find((c) => c.id !== excludeId)?.id
}

function App() {
  const [channels, setChannels] = useState<SocialChannel[]>(initialChannels)
  const [activeId, setActiveId] = useState<string>(initialChannels[0]?.id ?? '')
  const [secondaryId, setSecondaryId] = useState<string>(() => {
    const first = initialChannels[0]?.id ?? ''
    return firstChannelIdBesides(initialChannels, first) ?? first
  })
  const [splitMode, setSplitMode] = useState(false)

  const activeChannel = useMemo(
    () => channels.find((c) => c.id === activeId),
    [channels, activeId],
  )

  const secondaryChannel = useMemo(
    () => channels.find((c) => c.id === secondaryId),
    [channels, secondaryId],
  )

  const canSplit = channels.length >= 2
  const splitVisual = splitMode && canSplit

  const toggleSplitMode = useCallback(() => {
    if (splitMode) {
      setSplitMode(false)
      return
    }
    if (!canSplit) return
    setSplitMode(true)
    setSecondaryId((sec) => {
      const valid = sec !== activeId && channels.some((c) => c.id === sec)
      if (valid) return sec
      return (
        firstChannelIdBesides(channels, activeId) ??
        channels[0]?.id ??
        sec
      )
    })
  }, [splitMode, canSplit, channels, activeId])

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
      <MainContent
        channels={channels}
        primaryChannel={activeChannel}
        secondaryChannel={secondaryChannel}
        secondaryId={secondaryId}
        onSecondaryIdChange={setSecondaryId}
        activeId={activeId}
        onActiveIdChange={setActiveId}
        splitVisual={splitVisual}
        canSplit={canSplit}
        onToggleSplitMode={toggleSplitMode}
      />
    </div>
  )
}

export default App
