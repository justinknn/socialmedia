import { useEffect, useMemo, useReducer, useRef } from 'react'
import { AddChannelModal } from './components/AddChannelModal'
import { MainContent } from './components/MainContent'
import { Sidebar } from './components/Sidebar'
import { DASHBOARD_CHANNEL_ID } from './constants'
import {
  appReducer,
  getInitialAppState,
  persistAppState,
} from './appState'

function App() {
  const [state, dispatch] = useReducer(appReducer, undefined, getInitialAppState)
  const focusTickRef = useRef(0)

  useEffect(() => {
    focusTickRef.current = Date.now()
  }, [])

  useEffect(() => {
    persistAppState(state)
  }, [state])

  const activeChannel = useMemo(
    () => state.channels.find((c) => c.id === state.activeId),
    [state.channels, state.activeId],
  )

  const secondaryChannel = useMemo(
    () => state.channels.find((c) => c.id === state.secondaryId),
    [state.channels, state.secondaryId],
  )

  const canSplit = state.channels.length >= 2
  const splitVisual =
    state.activeId !== DASHBOARD_CHANNEL_ID &&
    state.splitMode &&
    canSplit

  const canRemoveChannel = state.channels.length > 1

  const isDashboardView = state.activeId === DASHBOARD_CHANNEL_ID

  useEffect(() => {
    focusTickRef.current = Date.now()
  }, [state.activeId, state.secondaryId, splitVisual])

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === 'visible') {
        focusTickRef.current = Date.now()
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'visible') {
        focusTickRef.current = Date.now()
        return
      }
      if (state.activeId === DASHBOARD_CHANNEL_ID) {
        focusTickRef.current = Date.now()
        return
      }
      const now = Date.now()
      const prev = focusTickRef.current
      const elapsedSec = Math.round((now - prev) / 1000)
      focusTickRef.current = now
      const delta = Math.min(45, Math.max(0, elapsedSec))
      if (delta <= 0) return

      const channelIds: string[] =
        splitVisual &&
        state.secondaryId &&
        state.secondaryId !== state.activeId
          ? [state.activeId, state.secondaryId]
          : [state.activeId]

      dispatch({
        type: 'TICK_FOCUS_STATS',
        payload: { deltaSeconds: delta, channelIds },
      })
    }, 30_000)

    return () => window.clearInterval(id)
  }, [state.activeId, state.secondaryId, splitVisual])

  return (
    <div className="flex h-full min-h-0 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900/80 text-slate-100">
      <Sidebar
        channels={state.channels}
        activeId={state.activeId}
        onSelectChannel={(id) =>
          dispatch({ type: 'SELECT_PRIMARY', id, fromSidebar: true })
        }
        onOpenDashboard={() =>
          dispatch({ type: 'SELECT_PRIMARY', id: DASHBOARD_CHANNEL_ID })
        }
        onOpenAddModal={() => dispatch({ type: 'OPEN_ADD_MODAL' })}
        onRemoveChannel={(id) => dispatch({ type: 'REMOVE_CHANNEL', id })}
        canRemoveChannel={canRemoveChannel}
      />
      <MainContent
        channels={state.channels}
        isDashboardView={isDashboardView}
        statsMap={state.statsMap}
        primaryChannel={activeChannel}
        secondaryChannel={secondaryChannel}
        secondaryId={state.secondaryId}
        onSecondaryIdChange={(id) =>
          dispatch({ type: 'SELECT_SECONDARY', id })
        }
        activeId={state.activeId}
        onActiveIdChange={(id) =>
          dispatch({ type: 'SELECT_PRIMARY', id, fromSidebar: false })
        }
        splitVisual={splitVisual}
        canSplit={canSplit}
        onToggleSplitMode={() => dispatch({ type: 'TOGGLE_SPLIT' })}
      />
      <AddChannelModal
        key={state.addModalGeneration}
        open={state.addModalOpen}
        onClose={() => dispatch({ type: 'CLOSE_ADD_MODAL' })}
        onAdd={(payload) => dispatch({ type: 'ADD_CHANNEL', payload })}
      />
    </div>
  )
}

export default App
