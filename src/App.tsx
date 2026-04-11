function App() {
  return (
    <div className="flex h-full min-h-0 flex-col bg-zinc-950 text-zinc-100">
      <header className="shrink-0 border-b border-zinc-800 px-4 py-3">
        <h1 className="text-lg font-semibold tracking-tight">Social Media Hub</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Schritt 1: Electron + React (Vite) + Tailwind — UI folgt in Schritt 2.
        </p>
      </header>
      <main className="min-h-0 flex-1 p-4">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 text-sm text-zinc-300">
          Renderer läuft; WebViews und Sidebar kommen in den nächsten Schritten.
        </div>
      </main>
    </div>
  )
}

export default App
