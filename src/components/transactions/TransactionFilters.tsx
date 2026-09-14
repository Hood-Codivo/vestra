import { Calendar, ChevronDown, Search } from 'lucide-react'

export type TypeFilter = 'all' | 'DEPOSIT' | 'PURCHASE' | 'SALE' | 'INVESTMENT' | 'WITHDRAWAL'
export type DateFilter = 'all' | '7d' | '30d' | '90d' | 'year'

const typeFilters: { id: TypeFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'PURCHASE', label: 'Investment' },
  { id: 'INVESTMENT', label: 'Fund & Invest' },
  { id: 'SALE', label: 'Sale' },
  { id: 'DEPOSIT', label: 'Deposit' },
  { id: 'WITHDRAWAL', label: 'Withdrawal' },
]

const dateFilters: { id: DateFilter; label: string }[] = [
  { id: 'all', label: 'All time' },
  { id: '7d', label: 'Last 7 days' },
  { id: '30d', label: 'Last 30 days' },
  { id: '90d', label: 'Last 90 days' },
  { id: 'year', label: 'This year' },
]

interface TransactionFiltersProps {
  activeType: TypeFilter
  onTypeChange: (value: TypeFilter) => void
  dateFilter: DateFilter
  onDateFilterChange: (value: DateFilter) => void
  search: string
  onSearchChange: (value: string) => void
  resultCount: number
}

export function TransactionFilters({
  activeType,
  onTypeChange,
  dateFilter,
  onDateFilterChange,
  search,
  onSearchChange,
  resultCount,
}: TransactionFiltersProps) {
  return (
    <div className="space-y-3 font-inter">
      {/* Mobile & tablet: stacked dropdowns + search (below xl, where the pill bar has room) */}
      <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-3 xl:hidden">
        <div className="grid grid-cols-2 gap-2">
          <label className="relative">
            <select
              value={activeType}
              onChange={(e) => onTypeChange(e.target.value as TypeFilter)}
              className="w-full appearance-none rounded-lg border border-slate-200 py-2 pl-3 pr-8 text-sm font-medium text-vestra-textDark focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
            >
              {typeFilters.map((filter) => (
                <option key={filter.id} value={filter.id}>
                  {filter.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-vestra-textDarkMuted" />
          </label>

          <label className="relative">
            <select
              value={dateFilter}
              onChange={(e) => onDateFilterChange(e.target.value as DateFilter)}
              className="w-full appearance-none rounded-lg border border-slate-200 py-2 pl-3 pr-8 text-sm font-medium text-vestra-textDark focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
            >
              {dateFilters.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-vestra-textDarkMuted" />
          </label>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-vestra-textDarkMuted" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search transactions..."
            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm text-vestra-textDark placeholder:text-vestra-textDarkMuted focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
          />
        </div>

        <p className="text-sm text-vestra-textDarkMuted">
          {resultCount} transaction{resultCount === 1 ? '' : 's'}
        </p>
      </div>

      {/* Desktop: single pill bar (xl and up, where it comfortably fits on one line) */}
      <div className="hidden items-center gap-1 overflow-x-auto rounded-full border border-slate-200 bg-white py-1 pl-1 pr-4 xl:flex">
        <div className="flex shrink-0 items-center gap-1">
          {typeFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => onTypeChange(filter.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm transition-colors ${
                activeType === filter.id
                  ? 'bg-vestra-sidebar font-medium text-white'
                  : 'font-normal text-vestra-textDarkMuted hover:bg-slate-50 hover:text-vestra-textDark'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <span className="h-5 w-px shrink-0 bg-slate-200" />

        <label className="relative shrink-0">
          <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-vestra-textDarkMuted" />
          <select
            value={dateFilter}
            onChange={(e) => onDateFilterChange(e.target.value as DateFilter)}
            className="appearance-none bg-transparent py-1.5 pl-9 pr-7 text-sm font-normal text-vestra-textDark focus:outline-none"
          >
            {dateFilters.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-1 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-vestra-textDarkMuted" />
        </label>

        <span className="h-5 w-px shrink-0 bg-slate-200" />

        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-vestra-textDarkMuted" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search transactions..."
            className="w-full min-w-[140px] bg-transparent py-1.5 pl-9 pr-3 text-sm font-normal text-vestra-textDark placeholder:text-vestra-textDarkMuted focus:outline-none"
          />
        </div>

        <span className="shrink-0 whitespace-nowrap pl-3 text-sm text-vestra-textDarkMuted">
          {resultCount} transaction{resultCount === 1 ? '' : 's'}
        </span>
      </div>
    </div>
  )
}
