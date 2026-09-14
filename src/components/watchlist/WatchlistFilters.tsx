import { Search } from 'lucide-react'
import type { WatchlistStatus } from '../../data/watchlist'

export type StatusFilter = 'All' | WatchlistStatus

const tabs: StatusFilter[] = ['All', 'Open', 'Closing Soon', 'Closed']

interface WatchlistFiltersProps {
  activeTab: StatusFilter
  onTabChange: (value: StatusFilter) => void
  search: string
  onSearchChange: (value: string) => void
  resultCount: number
  totalCount: number
}

export function WatchlistFilters({
  activeTab,
  onTabChange,
  search,
  onSearchChange,
  resultCount,
  totalCount,
}: WatchlistFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-vestra-sidebar text-white'
                : 'text-vestra-textDarkMuted hover:text-vestra-textDark'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-vestra-textDarkMuted" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search watchlist..."
            className="w-64 rounded-full border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-vestra-textDark placeholder:text-vestra-textDarkMuted focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
          />
        </div>
        <span className="shrink-0 text-sm text-vestra-textDarkMuted">
          {resultCount} of {totalCount}
        </span>
      </div>
    </div>
  )
}
