import { useEffect, useMemo, useReducer } from 'react'
import { AddChannelModal } from './components/AddChannelModal'
import { MainContent } from './components/MainContent'
import { Sidebar } from './components/Sidebar'
import {
  appReducer,
  getInitialAppState,
  persistAppState,
} from './appState'

function App() {
  const [state, dispatch] = useReducer(appReducer, undefined, getInitialAppState)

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
  const splitVisual = state.splitMode && canSplit

  const canRemoveChannel = state.channels.length > 1

  return (
    <div className="flex h-full min-h-0 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900/80 text-slate-100">
      <Sidebar
        channels={state.channels}
        activeId={state.activeId}
        onSelect={(id) => dispatch({ type: 'SELECT_PRIMARY', id })}
        onOpenAddModal={() => dispatch({ type: 'OPEN_ADD_MODAL' })}
        onRemoveChannel={(id) => dispatch({ type: 'REMOVE_CHANNEL', id })}
        canRemoveChannel={canRemoveChannel}
      />
      <MainContent
        channels={state.channels}
        primaryChannel={activeChannel}
        secondaryChannel={secondaryChannel}
        secondaryId={state.secondaryId}
        onSecondaryIdChange={(id) =>
          dispatch({ type: 'SELECT_SECONDARY', id })
        }
        activeId={state.activeId}
        onActiveIdChange={(id) => dispatch({ type: 'SELECT_PRIMARY', id })}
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
