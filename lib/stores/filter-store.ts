import { create } from 'zustand'
import { startOfMonth, endOfMonth } from 'date-fns'

interface FilterState {
  // Date range
  startDate: Date
  endDate: Date

  // Platform filter
  platform: 'all' | 'meta' | 'tiktok'

  // Account selection
  selectedAccountId: string | null

  // Actions
  setDateRange: (start: Date, end: Date) => void
  setPlatform: (platform: 'all' | 'meta' | 'tiktok') => void
  setSelectedAccount: (accountId: string | null) => void
  resetFilters: () => void
}

const getDefaultDates = () => {
  const now = new Date()
  return {
    startDate: startOfMonth(now),
    endDate: endOfMonth(now),
  }
}

export const useFilterStore = create<FilterState>((set) => ({
  ...getDefaultDates(),
  platform: 'all',
  selectedAccountId: null,

  setDateRange: (startDate, endDate) => set({ startDate, endDate }),
  setPlatform: (platform) => set({ platform }),
  setSelectedAccount: (selectedAccountId) => set({ selectedAccountId }),
  resetFilters: () => set({
    ...getDefaultDates(),
    platform: 'all',
    selectedAccountId: null,
  }),
}))
