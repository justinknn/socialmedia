import {
  DEFAULT_ICON_KEY,
  hydrateChannel,
  initialChannels,
} from './data/initialChannels'
import {
  defaultSecondaryIdFor,
  loadPersistedState,
  persistActiveId,
  persistChannels,
  persistSecondaryId,
  persistSplitMode,
} from './lib/storage'
import type { SocialChannel } from './types/channel'

export type AppState = {
  channels: SocialChannel[]
  activeId: string
  secondaryId: string
  splitMode: boolean
  addModalOpen: boolean
  /** Erhöht sich bei jedem Öffnen des Modals — leert Formularfelder per Remount. */
  addModalGeneration: number
}

export type AppAction =
  | { type: 'SELECT_PRIMARY'; id: string }
  | { type: 'SELECT_SECONDARY'; id: string }
  | { type: 'TOGGLE_SPLIT' }
  | { type: 'OPEN_ADD_MODAL' }
  | { type: 'CLOSE_ADD_MODAL' }
  | { type: 'ADD_CHANNEL'; payload: { name: string; url: string } }
  | { type: 'REMOVE_CHANNEL'; id: string }

export function getInitialAppState(): AppState {
  try {
    const loaded = loadPersistedState()
    if (loaded) {
      return {
        channels: loaded.channels,
        activeId: loaded.activeId,
        secondaryId: loaded.secondaryId,
        splitMode: loaded.splitMode,
        addModalOpen: false,
        addModalGeneration: 0,
      }
    }
  } catch {
    /* localStorage u. Ä. */
  }
  const first = initialChannels[0]?.id ?? ''
  return {
    channels: initialChannels,
    activeId: first,
    secondaryId: defaultSecondaryIdFor(initialChannels, first),
    splitMode: false,
    addModalOpen: false,
    addModalGeneration: 0,
  }
}

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SELECT_PRIMARY': {
      const id = action.id
      let secondaryId = state.secondaryId
      if (secondaryId === id) {
        secondaryId =
          state.channels.find((c) => c.id !== id)?.id ?? secondaryId
      }
      return { ...state, activeId: id, secondaryId }
    }
    case 'SELECT_SECONDARY':
      return { ...state, secondaryId: action.id }
    case 'TOGGLE_SPLIT': {
      const canSplit = state.channels.length >= 2
      if (state.splitMode) {
        return { ...state, splitMode: false }
      }
      if (!canSplit) return state
      let secondaryId = state.secondaryId
      const valid =
        secondaryId !== state.activeId &&
        state.channels.some((c) => c.id === secondaryId)
      if (!valid) {
        secondaryId =
          state.channels.find((c) => c.id !== state.activeId)?.id ??
          secondaryId
      }
      return { ...state, splitMode: true, secondaryId }
    }
    case 'OPEN_ADD_MODAL':
      return {
        ...state,
        addModalOpen: true,
        addModalGeneration: state.addModalGeneration + 1,
      }
    case 'CLOSE_ADD_MODAL':
      return { ...state, addModalOpen: false }
    case 'ADD_CHANNEL': {
      const { name, url } = action.payload
      const id = crypto.randomUUID()
      const channel = hydrateChannel({
        id,
        name,
        url,
        iconKey: DEFAULT_ICON_KEY,
      })
      return {
        ...state,
        channels: [...state.channels, channel],
        activeId: id,
        addModalOpen: false,
      }
    }
    case 'REMOVE_CHANNEL': {
      const newChannels = state.channels.filter((c) => c.id !== action.id)
      if (newChannels.length === 0) return state
      let activeId = state.activeId
      if (!newChannels.some((c) => c.id === activeId)) {
        activeId = newChannels[0]!.id
      }
      let secondaryId = state.secondaryId
      if (
        !newChannels.some((c) => c.id === secondaryId) ||
        secondaryId === activeId
      ) {
        secondaryId =
          newChannels.find((c) => c.id !== activeId)?.id ?? newChannels[0]!.id
      }
      const canSplit = newChannels.length >= 2
      const splitMode = canSplit ? state.splitMode : false
      return {
        ...state,
        channels: newChannels,
        activeId,
        secondaryId,
        splitMode,
      }
    }
    default:
      return state
  }
}

export function persistAppState(state: AppState) {
  persistChannels(state.channels)
  persistActiveId(state.activeId)
  persistSecondaryId(state.secondaryId)
  persistSplitMode(state.splitMode)
}
