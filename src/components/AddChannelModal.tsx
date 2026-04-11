import { type FormEvent, useEffect, useId, useState } from 'react'
import { Link2, X } from 'lucide-react'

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

  const inputClass =
    'w-full rounded-lg border border-slate-700/90 bg-slate-950/80 px-3 py-2.5 text-sm text-slate-100 shadow-inner placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/15'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-[2px]"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.55)] ring-1 ring-white/5"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="border-b border-slate-800/80 px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20">
                <Link2 className="size-5" strokeWidth={2} />
              </div>
              <div>
                <h2
                  id={titleId}
                  className="text-lg font-semibold tracking-tight text-slate-50"
                >
                  Kanal hinzufügen
                </h2>
                <p className="mt-1 text-sm leading-snug text-slate-500">
                  Verknüpfe eine beliebige Web-App — Login bleibt in Relay
                  gespeichert.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-800 hover:text-slate-200"
              aria-label="Schließen"
            >
              <X className="size-5" strokeWidth={2} />
            </button>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <div>
            <label
              htmlFor="add-channel-url"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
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
              className={inputClass}
              autoComplete="url"
              autoFocus
            />
          </div>
          <div>
            <label
              htmlFor="add-channel-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Anzeigename{' '}
              <span className="font-normal normal-case tracking-normal text-slate-600">
                optional
              </span>
            </label>
            <input
              id="add-channel-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="z. B. Hacker News"
              className={inputClass}
            />
          </div>
          {error ? (
            <p className="text-sm text-rose-400" role="alert">
              {error}
            </p>
          ) : null}
          <div className="flex justify-end gap-2 border-t border-slate-800/80 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-cyan-400 active:scale-[0.98]"
            >
              Hinzufügen
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
