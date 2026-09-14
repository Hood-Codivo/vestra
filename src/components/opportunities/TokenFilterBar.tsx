import { Landmark, Search } from 'lucide-react'

export type TokenSortOption = 'yield' | 'maturity' | 'minimum'

const sortLabels: Record<TokenSortOption, string> = {
  yield: 'Highest Yield',
  maturity: 'Nearest Maturity',
  minimum: 'Lowest Minimum',
}

interface TokenFilterBarProps {
  search: string
  onSearchChange: (value: string) => void
  categories: string[]
  activeCategory: string
  onCategoryChange: (value: string) => void
  sort: TokenSortOption
  onSortChange: (value: TokenSortOption) => void
}

function GovtBackedChip({ small }: { small?: boolean }) {
  return (
    <div
      className={`flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-slate-200 bg-white font-medium text-vestra-textDark ${
        small ? 'px-2.5 py-1.5 text-xs' : 'px-2.5 py-1 text-xs'
      }`}
    >
      <Landmark className="h-3 w-3" />
      Gov&apos;t Backed Only
    </div>
  )
}

export function TokenFilterBar({
  search,
  onSearchChange,
  categories,
  activeCategory,
  onCategoryChange,
  sort,
  onSortChange,
}: TokenFilterBarProps) {
  return (
    <>
      {/* Mobile & tablet: stacked rows so search, category pills and sort
          each read as one tidy group instead of wrapping raggedly together. */}
      <div className="space-y-3 lg:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-vestra-textDarkMuted" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search investments..."
            className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-vestra-textDark placeholder:text-vestra-textDarkMuted focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <GovtBackedChip small />
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-vestra-sidebar text-white'
                  : 'border border-slate-200 bg-white text-vestra-textDark hover:bg-slate-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-sm text-vestra-textDarkMuted">
          Sort:
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as TokenSortOption)}
            className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-vestra-textDark focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
          >
            {(Object.keys(sortLabels) as TokenSortOption[]).map((option) => (
              <option key={option} value={option}>
                {sortLabels[option]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Desktop: single row (lg and up, where everything fits comfortably) */}
      <div className="hidden lg:flex lg:items-center lg:justify-between lg:gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <GovtBackedChip />

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-vestra-textDarkMuted" />
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search investments..."
              className="w-56 rounded-full border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-vestra-textDark placeholder:text-vestra-textDarkMuted focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
            />
          </div>

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-vestra-sidebar text-white'
                  : 'border border-slate-200 bg-white text-vestra-textDark hover:bg-slate-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-sm text-vestra-textDarkMuted">
          Sort:
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as TokenSortOption)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-vestra-textDark focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
          >
            {(Object.keys(sortLabels) as TokenSortOption[]).map((option) => (
              <option key={option} value={option}>
                {sortLabels[option]}
              </option>
            ))}
          </select>
        </label>
      </div>
    </>
  )
}
