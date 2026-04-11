import {
  DEFAULT_ICON_KEY,
  hydrateChannel,
  initialChannels,
} from './data/initialChannels'
import { DASHBOARD_CHANNEL_ID } from './constants'
import {
  emptyStatsRow,
  ensureStatsForChannels,
  loadChannelStats,
  saveChannelStats,
  stripStatsForRemovedChannel,
  type ChannelStatsMap,
} from './lib/channelStats'
import {
  defaultSecondaryIdFor,
  loadPersistedState,
  persistActiveId,
  persistChannels,
  persistSecondaryId,
  persistSkipDefaultTiktok,
  persistSplitMode,
} from './lib/storage'
import type { SocialChannel } from './types/channel'

export type AppState = {
  channels: SocialChannel[]
  activeId: string
  secondaryId: string
  splitMode: boolean
  addModalOpen: boolean
  addModalGeneration: number
  statsMap: ChannelStatsMap
}

export type AppAction =
  | { type: 'SELECT_PRIMARY'; id: string; fromSidebar?: boolean }
  | { type: 'SELECT_SECONDARY'; id: string }
  | { type: 'TOGGLE_SPLIT' }
  | { type: 'OPEN_ADD_MODAL' }
  | { type: 'CLOSE_ADD_MODAL' }
  | { type: 'ADD_CHANNEL'; payload: { name: string; url: string } }
  | { type: 'REMOVE_CHANNEL'; id: string }
  | { type: 'TICK_FOCUS_STATS'; payload: { deltaSeconds: number; channelIds: string[] } }

function initialStatsForChannels(channels: SocialChannel[]): ChannelStatsMap {
  return ensureStatsForChannels(channels, loadChannelStats())
}

export function getInitialAppState(): AppState {
  try {
    const loaded = loadPersistedState()
    if (loaded) {
      const statsMap = initialStatsForChannels(loaded.channels)
      return {
        channels: loaded.channels,
        activeId: loaded.activeId,
        secondaryId: loaded.secondaryId,
        splitMode: loaded.splitMode,
        addModalOpen: false,
        addModalGeneration: 0,
        statsMap,
      }
    }
  } catch {
    /* localStorage */
  }
  const first = initialChannels[0]?.id ?? ''
  return {
    channels: initialChannels,
    activeId: first,
    secondaryId: defaultSecondaryIdFor(initialChannels, first),
    splitMode: false,
    addModalOpen: false,
    addModalGeneration: 0,
    statsMap: initialStatsForChannels(initialChannels),
  }
}

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SELECT_PRIMARY': {
      const id = action.id
      let secondaryId = state.secondaryId
      let splitMode = state.splitMode
      if (id === DASHBOARD_CHANNEL_ID) {
        splitMode = false
      } else if (secondaryId === id) {
        secondaryId =
          state.channels.find((c) => c.id !== id)?.id ?? secondaryId
      }

      let statsMap = state.statsMap
      if (
        action.fromSidebar &&
        id !== DASHBOARD_CHANNEL_ID &&
        id !== state.activeId
      ) {
        statsMap = { ...state.statsMap }
        const row = statsMap[id] ?? emptyStatsRow(id)
        statsMap[id] = {
          ...row,
          visitCount: row.visitCount + 1,
          lastActiveAt: new Date().toISOString(),
        }
      }

      return { ...state, activeId: id, secondaryId, splitMode, statsMap }
    }
    case 'SELECT_SECONDARY':
      return { ...state, secondaryId: action.id }
    case 'TOGGLE_SPLIT': {
      if (state.activeId === DASHBOARD_CHANNEL_ID) {
        return { ...state, splitMode: false }
      }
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
      const statsMap = ensureStatsForChannels(
        [...state.channels, channel],
        state.statsMap,
      )
      return {
        ...state,
        channels: [...state.channels, channel],
        activeId: id,
        addModalOpen: false,
        statsMap,
      }
    }
    case 'REMOVE_CHANNEL': {
      if (action.id === DASHBOARD_CHANNEL_ID) return state
      if (action.id === 'tiktok') {
        persistSkipDefaultTiktok()
      }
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
      const splitMode =
        activeId === DASHBOARD_CHANNEL_ID
          ? false
          : canSplit
            ? state.splitMode
            : false
      const statsMap = stripStatsForRemovedChannel(state.statsMap, action.id)
      return {
        ...state,
        channels: newChannels,
        activeId,
        secondaryId,
        splitMode,
        statsMap,
      }
    }
    case 'TICK_FOCUS_STATS': {
      const { deltaSeconds, channelIds } = action.payload
      if (channelIds.length === 0 || deltaSeconds <= 0) return state
      const next = { ...state.statsMap }
      for (const cid of channelIds) {
        if (cid === DASHBOARD_CHANNEL_ID) continue
        const row = next[cid] ?? emptyStatsRow(cid)
        next[cid] = {
          ...row,
          channelId: cid,
          totalFocusSeconds: row.totalFocusSeconds + deltaSeconds,
        }
      }
      return { ...state, statsMap: next }
    }
    default:
      return state
  }
}

export function persistAppState(state: AppState) {
  persistChannels(state.channels)
  if (state.activeId !== DASHBOARD_CHANNEL_ID) {
    persistActiveId(state.activeId)
  }
  persistSecondaryId(state.secondaryId)
  persistSplitMode(state.splitMode)
  saveChannelStats(state.statsMap)
}
