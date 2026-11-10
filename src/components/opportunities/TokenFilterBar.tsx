export type TokenSortOption = "yield" | "maturity" | "minimum";

const sortLabels: Record<TokenSortOption, string> = {
  yield: "Highest Yield",
  maturity: "Nearest Maturity",
  minimum: "Lowest Minimum",
};

interface TokenFilterBarProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (value: string) => void;
  sort: TokenSortOption;
  onSortChange: (value: TokenSortOption) => void;
}

export function TokenFilterBar({
  categories,
  activeCategory,
  onCategoryChange,
  sort,
  onSortChange,
}: TokenFilterBarProps) {
  return (
    <>
      {/* Mobile & tablet: stacked rows so category pills and sort
          each read as one tidy group instead of wrapping raggedly together. */}
      <div className="space-y-3 lg:hidden">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              aria-pressed={activeCategory === category}
              className={`min-h-10 shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-vestra-accent ${
                activeCategory === category
                  ? "bg-vestra-sidebar text-white"
                  : "border border-slate-200 bg-white text-vestra-textDark hover:bg-slate-50"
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
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              aria-pressed={activeCategory === category}
              className={`min-h-10 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-vestra-accent ${
                activeCategory === category
                  ? "bg-vestra-sidebar text-white"
                  : "border border-slate-200 bg-white text-vestra-textDark hover:bg-slate-50"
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
  );
}
