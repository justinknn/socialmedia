import { type FormEvent, useEffect, useId, useState } from 'react'
import { X } from 'lucide-react'

type AddChannelModalProps = {
  open: boolean
  onClose: () => void
  onAdd: (payload: { name: string; url: string }) => void
}

function hostnameFromUrl(raw: string): string {
  try {
    const host = new URL(raw).hostname.replace(/^www\./, '')
    return host || 'Neuer Kanal'
  } catch {
    return 'Neuer Kanal'
  }
}

export function AddChannelModal({ open, onClose, onAdd }: AddChannelModalProps) {
  const titleId = useId()
  const [url, setUrl] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  function handleUrlBlur() {
    const t = url.trim()
    if (!name.trim() && t) {
      try {
        setName(hostnameFromUrl(t))
      } catch {
        /* ignore */
      }
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    const trimmedUrl = url.trim()
    if (!trimmedUrl) {
      setError('Bitte eine URL eingeben.')
      return
    }
    let href: string
    try {
      href = new URL(trimmedUrl).href
    } catch {
      setError('Ungültige URL. Bitte mit https:// beginnen.')
      return
    }
    const label = name.trim() || hostnameFromUrl(href)
    onAdd({ name: label, url: href })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-md rounded-2xl border border-zinc-700 bg-zinc-900 p-6 shadow-xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2
            id={titleId}
            className="text-lg font-semibold tracking-tight text-zinc-100"
          >
            Kanal hinzufügen
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            aria-label="Schließen"
          >
            <X className="size-5" strokeWidth={2} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="add-channel-url"
              className="mb-1.5 block text-sm font-medium text-zinc-300"
            >
              URL
            </label>
            <input
              id="add-channel-url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onBlur={handleUrlBlur}
              placeholder="https://…"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
              autoComplete="url"
              autoFocus
            />
          </div>
          <div>
            <label
              htmlFor="add-channel-name"
              className="mb-1.5 block text-sm font-medium text-zinc-300"
            >
              Anzeigename{' '}
              <span className="font-normal text-zinc-500">(optional)</span>
            </label>
            <input
              id="add-channel-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="z. B. Hacker News"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
            />
          </div>
          {error ? (
            <p className="text-sm text-red-400" role="alert">
              {error}
            </p>
          ) : null}
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 hover:bg-zinc-800"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
            >
              Hinzufügen
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
